import { NextResponse } from 'next/server';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { google } from 'googleapis';

const LINE_CHANNEL_SECRET = process.env.LINE_CHANNEL_SECRET || '';
const LINE_CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN || '';

// メーラーのセットアップ
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER, 
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

async function addToGoogleCalendar(name: string, datetime: string, isoTime?: string) {
  try {
    const credentialsEnv = process.env.GOOGLE_SERVICE_ACCOUNT_CREDENTIALS;
    if (!credentialsEnv) {
      console.warn("GOOGLE_SERVICE_ACCOUNT_CREDENTIALS が設定されていないため、カレンダー登録をスキップします。");
      return;
    }
    
    let credentialsStr = credentialsEnv.trim();
    const firstBrace = credentialsStr.indexOf('{');
    const lastBrace = credentialsStr.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      credentialsStr = credentialsStr.substring(firstBrace, lastBrace + 1);
    }
    const credentials = JSON.parse(credentialsStr);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/calendar.events'],
    });

    const calendar = google.calendar({ version: 'v3', auth });
    
    // isoTime があればそれを使用（フロントエンドで厳密に作成されたUTC時間）
    // なければレガシーな文字列パースにフォールバック（タイムゾーンずれのリスクあり）
    const startDate = isoTime ? new Date(isoTime) : new Date(datetime);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 仮で1時間の予約枠とする

    // カレンダーIDの中に "%40" (URLエンコードされた@) が混ざっていた場合の対策
    const rawCalendarId = process.env.GOOGLE_CALENDAR_ID || 'primary';
    const calendarId = decodeURIComponent(rawCalendarId);

    await calendar.events.insert({
      calendarId: calendarId,
      requestBody: {
        summary: `予約: ${name}様`,
        start: {
          dateTime: startDate.toISOString(),
        },
        end: {
          dateTime: endDate.toISOString(),
        },
        visibility: 'public',
      },
    });
    console.log("Google Calendar への登録に成功しました。");
  } catch (e) {
    console.error("Google Calendar への登録に失敗しました:", e);
  }
}

export async function POST(req: Request) {
  try {
    const textBody = await req.text();
    const signature = req.headers.get('x-line-signature') || '';

    // 署名検証 (Webhookをセキュアにするために必要)
    if (LINE_CHANNEL_SECRET) {
      const hash = crypto
        .createHmac('SHA256', LINE_CHANNEL_SECRET)
        .update(textBody)
        .digest('base64');
      if (hash !== signature) {
        console.error('Invalid signature');
        return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
      }
    }

    const body = JSON.parse(textBody);

    for (const event of body.events) {
      if (event.type === 'postback') {
        const data = new URLSearchParams(event.postback.data);
        const action = data.get('a');
        const email = data.get('e');
        const datetime = data.get('d');
        const isoTime = data.get('i') || undefined; // 追加
        const name = data.get('n');
        const replyToken = event.replyToken;

        if (action === 'approve') {
          // 1. Googleカレンダーに登録
          if (name && datetime) {
            await addToGoogleCalendar(name, datetime, isoTime);
          }
          
          // 2. お客様に予約完了メール送信
          if (email && process.env.GMAIL_USER) {
            try {
              await transporter.sendMail({
                from: process.env.GMAIL_USER,
                to: email,
                subject: '【自家焙煎珈琲舎 Nest】ご予約完了のお知らせ',
                text: `${name} 様\n\nこの度はご予約ありがとうございます。\n以下の内容でご予約を承りました。\n\n日時: ${datetime}\n\nご来店を心よりお待ちしております。\n\n自家焙煎珈琲舎 Nest`
              });
            } catch (err) {
              console.error("メール送信エラー:", err);
            }
          }

          // 3. 店長に「承認しました」とリプライ
          await replyToLine(replyToken, `✅ ${name}様の予約（${datetime}）を承認し、カレンダー登録と完了メールの送信を行いました。`);

        } else if (action === 'reject') {
          // 1. お客様に謝罪メール送信
          if (email && process.env.GMAIL_USER) {
            try {
              await transporter.sendMail({
                from: process.env.GMAIL_USER,
                to: email,
                subject: '【自家焙煎珈琲舎 Nest】ご予約に関するお知らせ',
                text: `${name} 様\n\nこの度はご予約のお申し込みをいただき、誠にありがとうございます。\n大変申し訳ございませんが、ご希望の日時は既に満席となっており、ご予約を承ることができませんでした。\n\nまたのご利用を心よりお待ちしております。\n\n自家焙煎珈琲舎 Nest`
              });
            } catch (err) {
              console.error("メール送信エラー:", err);
            }
          }

          // 2. 店長に「拒否しました」とリプライ
          await replyToLine(replyToken, `❌ ${name}様の予約（${datetime}）を拒否し、お断りのメールを送信しました。`);
        }
      } else if (event.type === 'message') {
        // ▼▼▼ 今回追加した「スタンプ・メッセージでIDを取得する」処理 ▼▼▼
        const userId = event.source.userId;
        console.log('⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐');
        console.log('🚨 店長のLINE IDを取得しました！ =>', userId);
        console.log('⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐');
      }
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

async function replyToLine(replyToken: string, text: string) {
  if (!LINE_CHANNEL_ACCESS_TOKEN) return;
  try {
    await fetch('https://api.line.me/v2/bot/message/reply', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        replyToken: replyToken,
        messages: [{ type: 'text', text }]
      })
    });
  } catch (err) {
    console.error('Failed to reply to LINE:', err);
  }
}

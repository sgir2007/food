import { NextResponse } from 'next/server';
import { google } from 'googleapis';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const credentialsEnv = process.env.GOOGLE_SERVICE_ACCOUNT_CREDENTIALS;
    if (!credentialsEnv) {
      console.error("Calendar API Error: GOOGLE_SERVICE_ACCOUNT_CREDENTIALS is not set.");
      return NextResponse.json({ error: "No credentials" }, { status: 500 });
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
      // 閲覧権限だけでなく、予約追加時と同じスコープに統一してエラーを防ぐ
      scopes: ['https://www.googleapis.com/auth/calendar.events'],
    });

    const calendar = google.calendar({ version: 'v3', auth });
    const rawCalendarId = process.env.GOOGLE_CALENDAR_ID || 'primary';
    const calendarId = decodeURIComponent(rawCalendarId);

    const timeMin = new Date().toISOString();
    // 向こう1ヶ月分の予定を取得
    const timeMax = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

    console.log(`Fetching events for calendar: ${calendarId}`);

    const res = await calendar.events.list({
      calendarId: calendarId,
      timeMin: timeMin,
      timeMax: timeMax,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const events = res.data.items || [];
    console.log(`Found ${events.length} events in the next 30 days.`);
    
    // お客様の個人情報を隠すため、開始時刻と終了時刻だけを抽出して返す
    const busySlots = events.map(event => {
      const summary = event.summary || '';
      let reason = undefined;
      // "予約"が含まれない予定（店長が手動で入れた「臨時休業」や「貸切」など）は理由として表示する
      if (summary && !summary.includes('予約')) {
        reason = summary;
      }
      return {
        start: event.start?.dateTime || event.start?.date,
        end: event.end?.dateTime || event.end?.date,
        reason: reason
      };
    });

    return NextResponse.json({ busySlots });
  } catch (error: any) {
    console.error("Calendar API Error Detailed:", error);
    return NextResponse.json({ error: "Internal Server Error", details: error?.message || String(error) }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { after } from "next/server";

export const maxDuration = 60;

// バックグラウンドで実行される非同期処理
async function processBackgroundReservation(data: any) {
  const { name, email, datetime, people, requests } = data;

  // LINE Messaging APIへの通知処理
  const LINE_CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  const LINE_USER_ID = process.env.LINE_USER_ID;

  if (!LINE_CHANNEL_ACCESS_TOKEN || !LINE_USER_ID) {
    console.warn("LINE Messaging APIの環境変数が設定されていません。通知はスキップされます。");
    return;
  }

  // Postbackアクション用のデータ (最大300文字制限)
  const safeName = name.slice(0, 20); // 長すぎる場合はカット
  const isoTime = data.isoDatetime || ''; // 追加
  const approveData = new URLSearchParams({ a: 'approve', e: email, d: datetime, i: isoTime, n: safeName }).toString();
  const rejectData = new URLSearchParams({ a: 'reject', e: email, d: datetime, n: safeName }).toString();

  const flexMessage = {
    type: "flex",
    altText: "新しい予約リクエストが届きました",
    contents: {
      type: "bubble",
      body: {
        type: "box",
        layout: "vertical",
        contents: [
          { type: "text", text: "新規予約リクエスト", weight: "bold", size: "xl" },
          { type: "box", layout: "vertical", margin: "lg", spacing: "sm", contents: [
            { type: "box", layout: "baseline", spacing: "sm", contents: [
              { type: "text", text: "名前", color: "#aaaaaa", size: "sm", flex: 1 },
              { type: "text", text: name || "不明", wrap: true, color: "#666666", size: "sm", flex: 3 }
            ]},
            { type: "box", layout: "baseline", spacing: "sm", contents: [
              { type: "text", text: "日時", color: "#aaaaaa", size: "sm", flex: 1 },
              { type: "text", text: datetime || "不明", wrap: true, color: "#666666", size: "sm", flex: 3 }
            ]},
            { type: "box", layout: "baseline", spacing: "sm", contents: [
              { type: "text", text: "人数", color: "#aaaaaa", size: "sm", flex: 1 },
              { type: "text", text: `${people || 1}名`, wrap: true, color: "#666666", size: "sm", flex: 3 }
            ]}
          ]}
        ]
      },
      footer: {
        type: "box",
        layout: "horizontal",
        spacing: "sm",
        contents: [
          {
            type: "button",
            style: "primary",
            color: "#00B900",
            action: {
              type: "postback",
              label: "承認",
              data: approveData,
              displayText: "承認してカレンダーに登録"
            }
          },
          {
            type: "button",
            style: "secondary",
            action: {
              type: "postback",
              label: "拒否",
              data: rejectData,
              displayText: "予約を拒否"
            }
          }
        ]
      }
    }
  };

  try {
    const response = await fetch("https://api.line.me/v2/bot/message/push", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        to: LINE_USER_ID,
        messages: [flexMessage],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("LINE API Error:", errorData);
    }
  } catch (lineError) {
    console.error("LINE API fetch failed:", lineError);
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // 最低限のバリデーション（必須項目のチェック）
    if (!data.name || !data.datetime || !data.email) {
      return NextResponse.json(
        { success: false, error: "必須項目が不足しています" },
        { status: 400 }
      );
    }

    // Vercelなどのサーバーレス環境でもバックグラウンド処理を継続できるように、
    // Next.jsの `after()` を使用して、レスポンスを返した後に非同期で実行します。
    // Promiseを必ずawaitして、Vercelに処理の完了を待たせる必要があります。
    after(async () => {
      await processBackgroundReservation(data).catch(console.error);
    });

    // 成功レスポンスを返却
    return NextResponse.json({ success: true, message: "予約を受け付けました" });
  } catch (error) {
    console.error("Reservation API Error:", error);
    return NextResponse.json(
      { success: false, error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}

import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const MAIL_TYPES: Record<string, string> = {
  request:  "依頼・お願いのメール",
  thanks:   "お礼・感謝のメール",
  apology:  "お詫び・謝罪のメール",
  proposal: "提案・ご案内のメール",
  confirm:  "確認・問い合わせのメール",
  followup: "フォローアップ・リマインドのメール",
  greeting: "ご挨拶・初めてのご連絡メール",
  decline:  "お断り・辞退のメール",
};

export async function POST(req: NextRequest) {
  const { mailType, recipient, situation, senderName } = await req.json();

  if (!mailType || !recipient || !situation) {
    return NextResponse.json({ error: "入力が不足しています" }, { status: 400 });
  }

  const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite-preview" });

  const prompt = `
あなたはビジネスメールのプロフェッショナルです。
以下の情報をもとに、${MAIL_TYPES[mailType]}を3パターン作成してください。

相手: ${recipient}
状況・内容: ${situation}
差出人名: ${senderName || "（名前なし）"}

【厳守ルール】
- 前置き・解説は一切不要
- メール本文のみを3パターン出力する
- 各パターンの冒頭に「【パターン1 丁寧・フォーマル】」「【パターン2 簡潔・スマート】」「【パターン3 親しみやすい】」と書く
- 件名（Subject:）も各パターンの先頭に含める
- 各パターンは必ず「---」だけの行で区切る
- 宛名から署名まで完全なメール文として書く
- 日本語ビジネスメールの慣習に従う

出力形式:
【パターン1 丁寧・フォーマル】
件名: （件名）

（本文）
---
【パターン2 簡潔・スマート】
件名: （件名）

（本文）
---
【パターン3 親しみやすい】
件名: （件名）

（本文）
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const patterns = text
    .split("---")
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .slice(0, 3);

  return NextResponse.json({ patterns });
}

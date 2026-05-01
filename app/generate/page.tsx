"use client";

import { useState } from "react";

const MAIL_TYPES = [
  { value: "request",  label: "📨 依頼・お願い" },
  { value: "thanks",   label: "🙏 お礼・感謝" },
  { value: "apology",  label: "🙇 お詫び・謝罪" },
  { value: "proposal", label: "💡 提案・ご案内" },
  { value: "confirm",  label: "❓ 確認・問い合わせ" },
  { value: "followup", label: "🔔 フォローアップ" },
  { value: "greeting", label: "👋 初めてのご挨拶" },
  { value: "decline",  label: "🚫 お断り・辞退" },
];

export default function GeneratePage() {
  const [mailType, setMailType] = useState("request");
  const [recipient, setRecipient] = useState("");
  const [situation, setSituation] = useState("");
  const [senderName, setSenderName] = useState("");
  const [patterns, setPatterns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!recipient || !situation) {
      setError("相手と状況・内容は必須です");
      return;
    }
    setError("");
    setLoading(true);
    setPatterns([]);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mailType, recipient, situation, senderName }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setPatterns(data.patterns);
    } catch {
      setError("生成に失敗しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="text-xl font-bold text-green-700">✉️ ヘンシン</span>
          <a href="/" className="text-sm text-gray-500 hover:text-gray-700">トップに戻る</a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">メール文を生成する</h1>
          <p className="text-gray-500 text-sm mb-8">
            メールの種類・相手・状況を入力するだけで、AIがすぐに使えるメール文を3パターン作成します
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">メールの種類</label>
              <div className="grid grid-cols-2 gap-2">
                {MAIL_TYPES.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setMailType(t.value)}
                    className={`py-3 px-4 rounded-xl border text-sm font-semibold transition text-left ${
                      mailType === t.value
                        ? "bg-green-600 text-white border-green-600"
                        : "bg-white text-gray-600 border-gray-200 hover:border-green-300"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                相手 <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="例：取引先の田中部長、採用担当者、お客様"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                状況・内容 <span className="text-red-400">*</span>
              </label>
              <textarea
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                rows={3}
                placeholder="例：先日の打ち合わせのお礼と、次回の日程調整をお願いしたい"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">差出人名（任意）</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="例：山田太郎 / タスカル株式会社"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white font-bold py-4 rounded-xl transition text-lg"
            >
              {loading ? "✨ AIがメール文を作成中..." : "✨ メール文を生成する"}
            </button>
          </div>
        </div>

        {patterns.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-700">生成されたメール文</h2>
            {patterns.map((pattern, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <pre className="whitespace-pre-wrap text-gray-800 text-sm leading-relaxed font-sans">{pattern}</pre>
                <button
                  onClick={() => handleCopy(pattern, i)}
                  className="mt-4 text-sm px-4 py-2 rounded-lg border border-green-200 text-green-600 hover:bg-green-50 transition"
                >
                  {copied === i ? "✅ コピーしました" : "📋 コピーする"}
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

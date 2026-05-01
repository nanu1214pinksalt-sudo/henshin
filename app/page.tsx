import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <header className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto">
        <div>
          <span className="text-2xl font-bold text-green-700">✉️ ヘンシン</span>
          <span className="ml-3 text-xs text-gray-400 font-medium">by タスカル</span>
        </div>
        <Link href="/generate" className="bg-green-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition">
          無料で試す
        </Link>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="text-green-600 font-semibold text-sm mb-4 tracking-widest uppercase">AI × ビジネスメール自動生成</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          メール、もう<br />悩まなくていい。
        </h1>
        <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
          依頼・お礼・お詫び・提案など8種類のビジネスメールを、
          AIが件名から署名まで丸ごと3パターン生成。コピペですぐ送れます。
        </p>
        <Link href="/generate" className="inline-block bg-green-600 text-white px-10 py-4 rounded-2xl text-lg font-bold hover:bg-green-700 transition shadow-lg shadow-green-200">
          ✨ 無料でメール文を作る
        </Link>
        <p className="text-gray-400 text-sm mt-4">クレジットカード不要 · 月5回まで永久無料</p>
      </section>

      <section className="bg-green-50 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-14">対応メールの種類</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "📨", label: "依頼・お願い" },
              { icon: "🙏", label: "お礼・感謝" },
              { icon: "🙇", label: "お詫び・謝罪" },
              { icon: "💡", label: "提案・ご案内" },
              { icon: "❓", label: "確認・問い合わせ" },
              { icon: "🔔", label: "フォローアップ" },
              { icon: "👋", label: "初めてのご挨拶" },
              { icon: "🚫", label: "お断り・辞退" },
            ].map((t) => (
              <div key={t.label} className="bg-white rounded-2xl p-5 text-center shadow-sm border border-green-100">
                <div className="text-3xl mb-2">{t.icon}</div>
                <div className="text-sm font-semibold text-gray-700">{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-14">シンプルな料金プラン</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: "無料", price: "¥0", period: "永久無料", features: ["月5回まで生成", "8種類のメール対応", "3パターン生成"], cta: "無料で始める", highlight: false },
              { name: "スタンダード", price: "¥980", period: "/ 月", features: ["無制限生成", "8種類のメール対応", "3パターン生成", "差出人名カスタマイズ"], cta: "今すぐ申し込む", highlight: true },
            ].map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-8 border-2 ${plan.highlight ? "border-green-500 bg-green-600 text-white" : "border-gray-200 bg-white"}`}>
                <div className={`text-sm font-semibold mb-2 ${plan.highlight ? "text-green-200" : "text-gray-400"}`}>{plan.name}</div>
                <div className={`text-4xl font-extrabold mb-1 ${plan.highlight ? "text-white" : "text-gray-900"}`}>{plan.price}</div>
                <div className={`text-sm mb-6 ${plan.highlight ? "text-green-200" : "text-gray-400"}`}>{plan.period}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`text-sm flex items-center gap-2 ${plan.highlight ? "text-green-100" : "text-gray-600"}`}>
                      <span>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/generate" className={`block text-center py-3 rounded-xl font-bold text-sm transition ${plan.highlight ? "bg-white text-green-600 hover:bg-green-50" : "bg-green-600 text-white hover:bg-green-700"}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 text-center text-gray-400 text-sm">
        © 2026 ヘンシン | <span className="font-semibold">タスカル</span>
      </footer>
    </div>
  );
}

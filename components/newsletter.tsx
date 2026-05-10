"use client";

export function Newsletter() {
  return (
    <section className="bg-gradient-to-br from-primary to-purple-700 rounded-xl p-12 text-center text-white mb-16">
      <h2 className="text-2xl font-extrabold mb-2">📬 不错过任何一篇教程</h2>
      <p className="opacity-85 mb-6">每周一篇 AI 硬核教程，直达你的邮箱。无广告，可随时退订。</p>
      <div className="flex gap-2 max-w-md mx-auto">
        <input
          type="email"
          placeholder="your@email.com"
          className="flex-1 px-5 py-3 rounded-lg border-none text-[0.95rem] outline-none text-gray-900"
        />
        <button
          type="button"
          className="bg-white text-primary font-bold px-6 py-3 rounded-lg hover:bg-purple-50 transition-colors whitespace-nowrap"
        >
          立即订阅
        </button>
      </div>
    </section>
  );
}

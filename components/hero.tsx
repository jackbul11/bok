import { SearchBox } from "./search-box";

interface HeroProps {
  postCount: number;
}

export function Hero({ postCount }: HeroProps) {
  return (
    <section className="py-20 md:py-24 text-center">
      <div className="inline-flex items-center gap-1.5 bg-primary-light text-primary text-sm font-semibold px-4 py-1 rounded-full mb-5">
        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
        持续更新中 · 已发布 {postCount} 篇教程
      </div>

      <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.15] tracking-[-0.02em] mb-4">
        用 <span className="text-primary">AI</span> 拆解 AI
        <br />
        人人都能看懂的深度学习教程
      </h1>

      <p className="text-lg text-text-muted max-w-xl mx-auto mb-8 leading-relaxed">
        从 Transformer 到 RAG，从零实现到生产部署。每周一篇硬核教程，让复杂概念一图胜千言。
      </p>

      <SearchBox />
    </section>
  );
}

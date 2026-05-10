import Link from "next/link";

const footerLinks = {
  内容: ["全部教程", "系列专题", "分类索引"],
  关于: ["关于作者", "友情链接", "RSS"],
  联系: ["GitHub", "Twitter", "邮件"],
};

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-wrap justify-between gap-8 mb-8">
          <div className="max-w-xs">
            <h3 className="flex items-center gap-2 font-bold text-text">
              <span className="w-2.5 h-2.5 bg-primary rounded-full" />
              AI 前沿笔记
            </h3>
            <p className="text-sm text-text-muted mt-1">人人都能看懂的 AI 教程 · 每周更新</p>
          </div>

          <div className="flex gap-14">
            {Object.entries(footerLinks).map(([title, items]) => (
              <div key={title}>
                <h4 className="text-sm font-semibold text-text mb-3">{title}</h4>
                {items.map((item) => (
                  <Link
                    key={item}
                    href="#"
                    className="block text-sm text-text-muted hover:text-text transition-colors mb-1.5"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-wrap justify-between items-center gap-3 text-sm text-text-light">
          <span>&copy; 2026 AI 前沿笔记 · 署名-非商业性使用 4.0</span>
          <span>由 Claude Code 构建</span>
        </div>
      </div>
    </footer>
  );
}

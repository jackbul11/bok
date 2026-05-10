"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { SearchDialog } from "./search-dialog";

const links = [
  { href: "/", label: "首页" },
  { href: "/posts", label: "教程" },
  { href: "/categories", label: "分类" },
  { href: "/about", label: "关于" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-lg text-text hover:no-underline">
          <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
          AI 前沿笔记
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                pathname === href ? "text-text" : "text-text-muted hover:text-text"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SearchDialog />
          <ThemeToggle />
          <a
            href="/subscribe"
            className="hidden sm:inline-flex items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:brightness-110 transition-all"
          >
            订阅更新
          </a>
        </div>
      </div>
    </header>
  );
}

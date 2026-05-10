"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface SearchItem {
  slug: string;
  title: string;
  tags: string[];
  excerpt: string;
}

let cachedData: SearchItem[] | null = null;

function useSearchData() {
  const [data, setData] = useState<SearchItem[]>(cachedData ?? []);

  useEffect(() => {
    if (cachedData) {
      setData(cachedData);
      return;
    }
    fetch("/search.json")
      .then((r) => r.json())
      .then((json) => {
        cachedData = json;
        setData(json);
      })
      .catch(() => {});
  }, []);

  return data;
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const data = useSearchData();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const results =
    query.length > 0
      ? data
          .filter(
            (item) =>
              item.title.toLowerCase().includes(query.toLowerCase()) ||
              item.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
              item.excerpt.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 8)
      : [];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-sm text-text-light hover:text-text hover:border-primary transition-colors min-w-[200px]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        搜索教程...
        <kbd className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-bg-alt border border-border font-sans">
          Ctrl+K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <div
            className="relative z-10 w-full max-w-lg mx-4 bg-bg-card border border-border rounded-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center border-b border-border px-4">
              <svg
                className="text-text-light shrink-0"
                width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索教程标题、标签、关键词..."
                className="flex-1 px-3 py-4 border-none outline-none bg-transparent text-text placeholder:text-text-light text-[0.95rem]"
              />
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-bg-alt border border-border text-text-light font-sans">
                ESC
              </kbd>
            </div>

            <div className="max-h-[400px] overflow-y-auto p-2">
              {results.length === 0 && query.length > 0 && (
                <p className="text-sm text-text-muted text-center py-8">未找到相关教程</p>
              )}
              {query.length === 0 && (
                <p className="text-sm text-text-muted text-center py-8">输入关键词开始搜索</p>
              )}
              {results.map((item) => (
                <Link
                  key={item.slug}
                  href={`/posts/${item.slug}`}
                  onClick={() => setOpen(false)}
                  className="block p-3 rounded-lg hover:bg-bg-alt transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-primary bg-primary-light px-2 py-0.5 rounded">
                      {item.tags[0]}
                    </span>
                    <span className="font-semibold text-text text-sm">{item.title}</span>
                  </div>
                  <p className="text-xs text-text-muted line-clamp-1">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

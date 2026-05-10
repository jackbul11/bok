"use client";

export function SearchBox() {
  return (
    <div className="flex items-center max-w-md mx-auto bg-bg-card border border-border rounded-xl overflow-hidden shadow-sm focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary-light transition-all">
      <input
        type="text"
        placeholder="搜索教程，如「Attention 机制」「LoRA 微调」..."
        className="flex-1 border-none outline-none px-5 py-3.5 text-[0.95rem] bg-transparent text-text placeholder:text-text-light"
      />
      <button className="bg-transparent border-none px-5 py-3.5 text-text-muted hover:text-primary cursor-pointer text-lg">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>
    </div>
  );
}

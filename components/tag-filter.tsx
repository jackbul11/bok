"use client";

import { useRouter, useSearchParams } from "next/navigation";

const allTags = [
  "全部",
  "大语言模型",
  "Stable Diffusion",
  "RAG",
  "Agent",
  "PyTorch",
  "部署与推理",
  "论文精读",
];

export function TagFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("tag") ?? "全部";

  const handleClick = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tag === "全部") {
      params.delete("tag");
    } else {
      params.set("tag", tag);
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : "/");
  };

  return (
    <div className="flex flex-wrap justify-center gap-2 mb-12">
      {allTags.map((tag) => (
        <button
          key={tag}
          onClick={() => handleClick(tag)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all cursor-pointer ${
            current === tag
              ? "border-primary text-primary bg-primary-light"
              : "border-border text-text-muted bg-transparent hover:border-primary hover:text-primary"
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

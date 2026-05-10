import Link from "next/link";

interface PaginationProps {
  current: number;
  total: number;
  baseHref: string;
}

export function Pagination({ current, total, baseHref }: PaginationProps) {
  const pages: (number | "...")[] = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - 1 && i <= current + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <div className="flex justify-center gap-1.5 mt-8">
      {current > 1 ? (
        <Link
          href={`${baseHref}?page=${current - 1}`}
          className="w-10 h-10 inline-flex items-center justify-center rounded-lg hover:bg-bg-alt text-text-muted transition-colors"
        >
          ←
        </Link>
      ) : (
        <span className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-text-light opacity-40">
          ←
        </span>
      )}

      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`dots-${i}`} className="w-10 h-10 inline-flex items-center justify-center text-text-light">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={`${baseHref}?page=${p}`}
            className={`w-10 h-10 inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
              p === current
                ? "bg-primary text-white"
                : "hover:bg-bg-alt text-text-muted"
            }`}
          >
            {p}
          </Link>
        )
      )}

      {current < total ? (
        <Link
          href={`${baseHref}?page=${current + 1}`}
          className="w-10 h-10 inline-flex items-center justify-center rounded-lg hover:bg-bg-alt text-text-muted transition-colors"
        >
          →
        </Link>
      ) : (
        <span className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-text-light opacity-40">
          →
        </span>
      )}
    </div>
  );
}

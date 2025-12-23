"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { useProductsQuery } from "@/hooks/useProductsQuery";

const LIMIT = 12;

type Snow = {
  left: string;
  fontSize: string;
  duration: string;
  delay: string;
};

export default function ShopPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pageParam = Math.max(parseInt(searchParams.get("page") || "1", 10), 1);
  const qParam = searchParams.get("q") || "";

  const [qInput, setQInput] = useState(qParam);
  const [snows, setSnows] = useState<Snow[]>([]);

  useEffect(() => setQInput(qParam), [qParam]);

  // ❄ random ONLY on client
  useEffect(() => {
    const data = Array.from({ length: 30 }).map(() => ({
      left: Math.random() * 100 + "vw",
      fontSize: 12 + Math.random() * 14 + "px",
      duration: 8 + Math.random() * 10 + "s",
      delay: Math.random() * 5 + "s",
    }));
    setSnows(data);
  }, []);

  const queryArgs = useMemo(
    () => ({ page: pageParam, limit: LIMIT, q: qParam || undefined }),
    [pageParam, qParam]
  );

  const { data, isLoading, isError, error } = useProductsQuery(queryArgs);

  function setUrl(next: { page?: number; q?: string | null }) {
    const sp = new URLSearchParams(searchParams.toString());
    if (typeof next.page === "number") sp.set("page", String(next.page));
    if (next.q !== undefined) {
      if (next.q && next.q.trim()) {
        sp.set("q", next.q.trim());
        sp.set("page", "1");
      } else {
        sp.delete("q");
        sp.set("page", "1");
      }
    }
    router.push(`${pathname}?${sp.toString()}`);
  }

  return (
    <>
      {/* ❄❄❄ SNOW EFFECT */}
      <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
        {snows.map((s, i) => (
          <span
            key={i}
            className="absolute top-[-10%] text-white opacity-80 animate-snow"
            style={{
              left: s.left,
              fontSize: s.fontSize,
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* 🎄 PAGE */}
      <main className="relative py-8 min-h-screen bg-gradient-to-b from-red-50 via-white to-green-50">
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          🎄 Shop Noel
        </h1>

        {/* Search */}
        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setUrl({ q: qInput });
          }}
        >
          <input
            value={qInput}
            onChange={(e) => setQInput(e.target.value)}
            placeholder="🎁 Tìm quà Noel..."
            className="h-10 px-3 rounded-md border text-sm w-full md:w-80"
          />
          <button className="h-10 px-4 rounded-md border bg-red-600 text-white hover:bg-red-700">
            Tìm
          </button>
        </form>

        {/* States */}
        {isLoading && (
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-pulse">
            {Array.from({ length: LIMIT }).map((_, i) => (
              <div
                key={i}
                className="h-60 bg-white rounded-xl border shadow-sm"
              />
            ))}
          </div>
        )}

        {isError && (
          <p className="mt-6 text-red-600">
            Lỗi tải dữ liệu: {(error as Error)?.message}
          </p>
        )}

        {data && data.data.length === 0 && (
          <p className="mt-6 text-gray-600">
            🎅 Không tìm thấy sản phẩm phù hợp.
          </p>
        )}

        {data && data.data.length > 0 && (
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {data.data.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {data && (
          <div className="mt-8 flex items-center gap-3">
            <button
              className="h-9 px-3 rounded-md border disabled:opacity-40"
              onClick={() => setUrl({ page: Math.max(pageParam - 1, 1) })}
              disabled={pageParam <= 1}
            >
              ← Prev
            </button>
            <span className="text-sm text-gray-600">
              Trang {data.page}
            </span>
            <button
              className="h-9 px-3 rounded-md border disabled:opacity-40"
              onClick={() => setUrl({ page: data.page + 1 })}
              disabled={!data.hasNext}
            >
              Next →
            </button>
          </div>
        )}
      </main>

      {/* ❄ CSS */}
      <style jsx global>{`
        @keyframes snow-fall {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
          }
        }
        .animate-snow {
          animation-name: snow-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </>
  );
}

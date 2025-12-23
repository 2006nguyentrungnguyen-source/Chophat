"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/app/lib/cn";
import CartIndicator from "@/components/CartIndicator";

export default function SiteHeader() {
  const pathname = usePathname();
  const [q, setQ] = useState("");
  // Thêm state này để kiểm tra đã mount chưa
  const [mounted, setMounted] = useState(false);
  const [snows, setSnows] = useState<
    {
      left: string;
      fontSize: string;
      duration: string;
      delay: string;
    }[]
  >([]);

  useEffect(() => {
    // Chỉ tạo tuyết khi đã chạy trên trình duyệt
    const data = Array.from({ length: 25 }).map(() => ({
      left: Math.random() * 100 + "vw",
      fontSize: 12 + Math.random() * 14 + "px",
      duration: 8 + Math.random() * 10 + "s",
      delay: Math.random() * 5 + "s",
    }));
    setSnows(data);
    setMounted(true); // Đánh dấu đã mount thành công
  }, []);

  const Nav = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
      href={href}
      className={cn(
        "px-3 py-2 rounded-lg hover:underline relative z-20",
        pathname === href && "font-semibold underline"
      )}
    >
      {children}
    </Link>
  );

  return (
    <>
      {/* ❄ SNOW - Chỉ render khi mounted là true */}
      {mounted && (
        <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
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
      )}

      {/* 🎄 HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b relative pointer-events-auto">
        <div className="container mx-auto max-w-6xl px-4 h-14 flex items-center gap-3">
          <Link href="/" className="font-bold flex items-center gap-1 relative z-20">
            🎅 Shoply
          </Link>

          <nav className="flex gap-2 ml-auto relative z-20 pointer-events-auto">
            <Nav href="/shop">🎁 Shop</Nav>
            <CartIndicator />
            <Nav href="/admin">🎄 Admin</Nav>
            <Nav href="/login">Login</Nav>
            <Nav href="/register">Register</Nav>
          </nav>

          <div className="hidden md:flex items-center gap-2 relative z-20">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="🎄 Tìm sản phẩm Noel..."
              className="h-9 px-3 rounded-md border text-sm"
            />
          </div>
        </div>
      </header>

      {/* ❄ CSS */}
      <style jsx global>{`
        @keyframes snow-fall {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(110vh) rotate(360deg); }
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
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/auth";
import { setToken } from "@/lib/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Vui lòng nhập email và mật khẩu.");
      return;
    }
    setSubmitting(true);
    try {
      const j = await login({ email: email.trim(), password });
      if (!j?.token) throw new Error("Không nhận được token.");
      setToken(j.token);

      if (j.user?.role === "admin") {
        router.replace("/admin/products");
      } else {
        router.replace("/");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Đăng nhập thất bại.";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-red-100 via-white to-green-100 overflow-hidden">
      {/* ❄ TUYẾT RƠI */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="absolute top-[-10%] text-white opacity-80 animate-snow"
            style={{
              left: Math.random() * 100 + "vw",
              fontSize: 12 + Math.random() * 16 + "px",
              animationDuration: 8 + Math.random() * 10 + "s",
              animationDelay: Math.random() * 5 + "s",
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* 🎄 LOGIN BOX */}
      <section className="relative z-10 w-full max-w-md bg-white/85 backdrop-blur-xl border rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-extrabold text-center text-red-600 animate-glow">
          🎅 Đăng nhập Quản trị
        </h1>
        <p className="text-center text-sm text-gray-600 mt-1">
          Chỉ dành cho Admin hệ thống
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm mb-1">📧 Email</label>
            <input
              className="w-full border rounded-md p-2 h-10
                         focus:ring-2 focus:ring-red-400 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">🔒 Mật khẩu</label>
            <input
              type="password"
              className="w-full border rounded-md p-2 h-10
                         focus:ring-2 focus:ring-green-400 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-11 rounded-xl
                       bg-gradient-to-r from-red-600 to-green-600
                       text-white font-semibold shadow-lg
                       hover:scale-[1.03] transition-all
                       disabled:opacity-60"
          >
            {submitting ? "🎄 Đang đăng nhập..." : "🎁 Đăng nhập Admin"}
          </button>
        </form>
      </section>

      {/* ✨ ANIMATION CSS */}
      <style jsx global>{`
        @keyframes glow {
          0%,
          100% {
            text-shadow: 0 0 6px rgba(255, 0, 0, 0.6);
          }
          50% {
            text-shadow: 0 0 14px rgba(34, 197, 94, 0.9);
          }
        }
        .animate-glow {
          animation: glow 2.5s infinite;
        }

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
    </main>
  );
}

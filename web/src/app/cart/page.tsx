"use client";

import { useCart } from "@/features/cart/cart-context";
import { formatVND } from "@/lib/format";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { state, dispatch, subtotal, hydrated } = useCart();
  const router = useRouter();

  if (!hydrated) return null;

  const items = state.items;
  const shipping = items.length ? 15000 : 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    const queryParams = items
      .map((item) => `${item.slug}:${item.quantity}`)
      .join(",");
    router.push(`/checkout?items=${queryParams}`);
  };

  return (
    <>
      {/* 🎄 ĐÈN NOEL */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center gap-3 py-2 bg-transparent pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <span
            key={i}
            className="w-3 h-3 rounded-full animate-blink"
            style={{
              backgroundColor: ["#ff3b3b", "#ffd93d", "#4ade80"][
                i % 3
              ],
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* ❄ TUYẾT RƠI */}
      <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
        {[...Array(60)].map((_, i) => (
          <span
            key={i}
            className="absolute top-[-10%] text-white opacity-80 animate-snow"
            style={{
              left: Math.random() * 100 + "vw",
              fontSize: 10 + Math.random() * 18 + "px",
              animationDuration: 6 + Math.random() * 10 + "s",
              animationDelay: Math.random() * 5 + "s",
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* 🎅 BACKGROUND */}
      <main className="relative py-10 min-h-screen bg-gradient-to-b from-red-100 via-white to-green-100">
        <h1 className="text-3xl font-bold flex items-center gap-2 drop-shadow">
          🎄 Giỏ hàng Giáng Sinh
        </h1>

        {items.length === 0 ? (
          <div className="mt-8 text-gray-700 text-lg">
            🎅 Giỏ hàng trống.{" "}
            <Link
              className="underline text-red-600 font-semibold"
              href="/shop"
            >
              Mua sắm Noel ngay →
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ITEMS */}
            <div className="lg:col-span-2 space-y-5">
              {items.map((it) => (
                <div
                  key={it.productId}
                  className="flex gap-4 rounded-2xl p-4 bg-white/90 backdrop-blur shadow-lg hover:shadow-red-300 hover:scale-[1.01] transition-all"
                >
                  <Image
                    src={it.image || "/placeholder.png"}
                    alt={it.title}
                    width={96}
                    height={96}
                    className="rounded-xl border object-cover"
                  />
                  <div className="flex-1">
                    <Link
                      href={`/shop/${it.slug}`}
                      className="font-semibold text-lg hover:underline"
                    >
                      🎁 {it.title}
                    </Link>
                    <div className="text-sm text-gray-600 mt-1">
                      {formatVND(it.price)}
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <label className="text-sm">SL:</label>
                      <input
                        type="number"
                        min={1}
                        value={it.quantity}
                        onChange={(e) =>
                          dispatch({
                            type: "SET_QTY",
                            payload: {
                              productId: it.productId,
                              quantity: Number(e.target.value) || 1,
                            },
                          })
                        }
                        className="w-20 h-9 px-2 border rounded-md"
                      />
                      <button
                        onClick={() =>
                          dispatch({
                            type: "REMOVE",
                            payload: { productId: it.productId },
                          })
                        }
                        className="ml-auto h-9 px-4 rounded-md border hover:bg-red-100 hover:text-red-600 transition"
                      >
                        ❌ Xoá
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* SUMMARY */}
            <aside className="rounded-2xl p-5 bg-white/90 backdrop-blur shadow-xl">
              <h2 className="text-xl font-bold flex items-center gap-2">
                🎄 Tóm tắt
              </h2>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Tạm tính</span>
                  <span>{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Vận chuyển</span>
                  <span>{formatVND(shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-red-600 glow border-t pt-2 mt-2">
                  <span>Tổng</span>
                  <span>{formatVND(total)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="mt-5 w-full h-11 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-green-600 text-white font-bold shadow-xl animate-pulse hover:scale-[1.02] transition"
              >
                🎅 Thanh toán ngay
              </button>

              <button
                className="mt-3 w-full h-10 rounded-xl border bg-white hover:bg-gray-100 transition"
                onClick={() => dispatch({ type: "CLEAR" })}
              >
                ❄ Xoá toàn bộ
              </button>
            </aside>
          </div>
        )}
      </main>

      {/* ✨ CSS */}
      <style jsx global>{`
        @keyframes snow-fall {
          to {
            transform: translateY(110vh) rotate(360deg);
          }
        }
        .animate-snow {
          animation: snow-fall linear infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .animate-blink {
          animation: blink 1.5s infinite;
        }

        .glow {
          text-shadow: 0 0 10px rgba(255, 0, 0, 0.6);
        }
      `}</style>
    </>
  );
}

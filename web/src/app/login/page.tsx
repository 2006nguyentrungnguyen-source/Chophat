"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginValues } from "@/features/auth/schemas";
import { useState } from "react";

export default function LoginPage() {
  const [serverMsg, setServerMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  async function onSubmit(values: LoginValues) {
    setServerMsg(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!res.ok) {
      const data = await res.json();
      setServerMsg(data?.message ?? "Đăng nhập thất bại");
      return;
    }

    setServerMsg("Đăng nhập thành công");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white border rounded-xl shadow-md px-6 py-8">
        <h1 className="text-2xl font-semibold text-center">Đăng nhập</h1>
        <p className="text-center text-sm text-gray-600 mt-1">
          Đăng nhập vào tài khoản của bạn
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              className="mt-1 w-full border rounded-md h-10 px-3 focus:outline-none focus:ring-2 focus:ring-black"
              {...register("email")}
              disabled={isSubmitting}
              placeholder="ban@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">Mật khẩu</label>
            <input
              type="password"
              className="mt-1 w-full border rounded-md h-10 px-3 focus:outline-none focus:ring-2 focus:ring-black"
              {...register("password")}
              disabled={isSubmitting}
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !isValid}
            className="w-full h-10 rounded-md bg-black text-white font-medium
                       hover:bg-gray-800 transition
                       disabled:opacity-50"
          >
            {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>

          {serverMsg && (
            <p className="text-sm mt-2 text-center text-gray-700">
              {serverMsg}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

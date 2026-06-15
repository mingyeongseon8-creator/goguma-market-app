'use client'

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import GogumaCharacter from "@/components/GogumaCharacter";
import { signIn } from "../actions";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const fd = new FormData(e.currentTarget);
    const email = fd.get("email") as string;
    const password = fd.get("password") as string;

    const result = await signIn({ email, password });

    if (result?.error) {
      setError(
        result.error.includes("Invalid login credentials")
          ? "이메일 또는 비밀번호가 올바르지 않아요"
          : result.error
      );
      setLoading(false);
      return;
    }

    router.push("/home");
    router.refresh();
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: "linear-gradient(160deg, #FFF8F0 0%, #FFE8D0 50%, #F5E6FF 100%)" }}
    >
      <div className="goguma-card p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="goguma-float inline-block mb-3">
            <GogumaCharacter size={80} mood="wink" />
          </div>
          <h1 className="text-2xl font-black" style={{ color: "#A85520" }}>로그인</h1>
          <p className="text-sm mt-1" style={{ color: "#B8875A" }}>오늘도 훈훈한 거래 해요 🍠</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#7A4A1E" }}>이메일</label>
            <input name="email" type="email" placeholder="goguma@market.com" required className="goguma-input" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#7A4A1E" }}>비밀번호</label>
            <input name="password" type="password" placeholder="비밀번호를 입력해주세요" required className="goguma-input" />
          </div>

          {error && (
            <div className="text-sm text-center py-2 px-3 rounded-xl" style={{ background: "#FFF0F0", color: "#C0392B" }}>
              ⚠️ {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="goguma-btn mt-2" style={{ opacity: loading ? 0.7 : 1 }}>
            {loading ? "로그인 중... 🍠" : "🍠 로그인"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <span className="text-sm" style={{ color: "#B8875A" }}>아직 계정이 없으신가요? </span>
          <Link href="/signup" className="text-sm font-bold" style={{ color: "#D4752A" }}>회원가입</Link>
        </div>
        <div className="mt-2 text-center">
          <Link href="/" className="text-xs" style={{ color: "#C4A882" }}>← 홈으로 돌아가기</Link>
        </div>
      </div>
    </div>
  );
}

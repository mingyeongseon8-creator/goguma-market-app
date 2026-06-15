'use client'

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import GogumaCharacter from "@/components/GogumaCharacter";
import { signUp } from "../actions";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);

    const fd = new FormData(e.currentTarget);
    const nickname = fd.get("nickname") as string;
    const email = fd.get("email") as string;
    const password = fd.get("password") as string;
    const confirm = fd.get("confirm") as string;

    if (password !== confirm) {
      setError("비밀번호가 일치하지 않아요 🍠");
      setLoading(false);
      return;
    }

    const result = await signUp({ email, password, nickname });

    if (result?.error) {
      setError(
        result.error.includes("already registered")
          ? "이미 사용 중인 이메일이에요"
          : result.error
      );
      setLoading(false);
      return;
    }

    if (result?.needsConfirmation) {
      setInfo("가입 완료! 이메일로 확인 링크를 보냈어요 📧\n확인 후 로그인해주세요.");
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
          <div className="goguma-wiggle inline-block mb-3">
            <GogumaCharacter size={80} mood="happy" />
          </div>
          <h1 className="text-2xl font-black" style={{ color: "#A85520" }}>회원가입</h1>
          <p className="text-sm mt-1" style={{ color: "#B8875A" }}>고구마마켓과 함께해요 🍠</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#7A4A1E" }}>닉네임</label>
            <input name="nickname" type="text" placeholder="고구마러버" required maxLength={12} className="goguma-input" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#7A4A1E" }}>이메일</label>
            <input name="email" type="email" placeholder="goguma@market.com" required className="goguma-input" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#7A4A1E" }}>비밀번호</label>
            <input name="password" type="password" placeholder="6자 이상 입력해주세요" required minLength={6} className="goguma-input" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#7A4A1E" }}>비밀번호 확인</label>
            <input name="confirm" type="password" placeholder="비밀번호를 다시 입력해주세요" required minLength={6} className="goguma-input" />
          </div>

          {error && (
            <div className="text-sm text-center py-2 px-3 rounded-xl" style={{ background: "#FFF0F0", color: "#C0392B" }}>
              ⚠️ {error}
            </div>
          )}
          {info && (
            <div className="text-sm text-center py-3 px-3 rounded-xl whitespace-pre-line" style={{ background: "#E8F5E9", color: "#2E7D32" }}>
              ✅ {info}
            </div>
          )}

          <button type="submit" disabled={loading} className="goguma-btn mt-2" style={{ opacity: loading ? 0.7 : 1 }}>
            {loading ? "가입 중... 🍠" : "🍠 가입하기"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <span className="text-sm" style={{ color: "#B8875A" }}>이미 계정이 있으신가요? </span>
          <Link href="/login" className="text-sm font-bold" style={{ color: "#D4752A" }}>로그인</Link>
        </div>
      </div>
    </div>
  );
}

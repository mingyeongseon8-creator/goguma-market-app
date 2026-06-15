import Link from "next/link";
import GogumaCharacter from "@/components/GogumaCharacter";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) redirect("/home");

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #FFF8F0 0%, #FFE8D0 50%, #F5E6FF 100%)" }}
    >
      {/* 배경 장식 */}
      <div className="absolute top-10 left-10 opacity-10 text-8xl select-none">🍠</div>
      <div className="absolute bottom-20 right-10 opacity-10 text-8xl select-none">🍠</div>
      <div className="absolute top-1/3 right-20 opacity-8 text-6xl select-none">🍠</div>

      {/* 메인 카드 */}
      <div className="goguma-card p-8 w-full max-w-sm text-center">
        {/* 캐릭터 */}
        <div className="goguma-float inline-block mb-4">
          <GogumaCharacter size={110} mood="happy" />
        </div>

        {/* 타이틀 */}
        <div className="mb-2">
          <span
            className="text-3xl font-black tracking-tight"
            style={{ background: "linear-gradient(135deg, #D4752A, #7B3FA0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            고구마마켓
          </span>
          <span className="ml-1 text-2xl">🍠</span>
        </div>

        <p className="text-sm mb-1" style={{ color: "#A85520" }}>
          <strong>따끈따끈</strong>하게, <strong>훈훈</strong>하게
        </p>
        <p className="text-xs mb-6" style={{ color: "#B8875A" }}>
          우리 동네 중고거래는 고구마마켓에서 🔥
        </p>

        {/* 태그 */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {["#안전거래", "#우리동네", "#착한가격", "#고구마감성"].map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ background: "#FFE8D0", color: "#A85520" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 버튼 */}
        <div className="flex flex-col gap-3">
          <Link href="/signup" className="goguma-btn">
            🍠 고구마마켓 시작하기
          </Link>
          <Link href="/login" className="goguma-btn-outline">
            이미 계정이 있어요
          </Link>
        </div>
      </div>

      {/* 하단 문구 */}
      <p className="mt-6 text-xs" style={{ color: "#C4A882" }}>
        따끈한 고구마처럼 따뜻한 거래 🍠
      </p>
    </div>
  );
}

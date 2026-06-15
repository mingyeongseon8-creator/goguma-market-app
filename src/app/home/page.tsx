import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import ProductCard, { type Product } from "@/components/ProductCard"
import { signOut } from "@/app/(auth)/actions"

const CATEGORIES = ["전체", "디지털/가전", "의류/잡화", "도서/취미", "가구/인테리어", "스포츠", "뷰티", "기타"]

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await supabase
    .from("profiles")
    .select("nickname")
    .eq("id", user.id)
    .single()

  const { category } = await searchParams
  const activeCategory = category ?? "전체"

  let query = supabase
    .from("products")
    .select("id, title, price, image_url, location, status, created_at, view_count")
    .order("created_at", { ascending: false })
    .limit(40)

  if (activeCategory !== "전체") {
    query = query.eq("category", activeCategory)
  }

  const { data: products } = await query

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg,#FFF8F0 0%,#FFE8D0 60%,#F5E6FF 100%)" }}>
      {/* 헤더 */}
      <header
        className="sticky top-0 z-20 px-4 py-3"
        style={{ background: "rgba(255,248,240,0.9)", backdropFilter: "blur(14px)", borderBottom: "1.5px solid rgba(212,117,42,0.12)" }}
      >
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-xl">🍠</span>
            <span className="font-black text-lg" style={{ background: "linear-gradient(135deg,#D4752A,#7B3FA0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              고구마마켓
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold max-w-[90px] truncate" style={{ color: "#A85520" }}>
              {profile?.nickname ?? "고구마"}
            </span>
            <form action={signOut}>
              <button type="submit" className="text-xs px-3 py-1.5 rounded-full font-medium" style={{ background: "#FFE8D0", color: "#A85520" }}>
                로그아웃
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-4 pb-28">
        {/* 카테고리 필터 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={cat === "전체" ? "/home" : `/home?category=${encodeURIComponent(cat)}`}
              className="flex-shrink-0 text-xs font-bold px-3.5 py-2 rounded-full transition-all"
              style={
                activeCategory === cat
                  ? { background: "linear-gradient(135deg,#D4752A,#A85520)", color: "white", boxShadow: "0 2px 8px rgba(212,117,42,0.4)" }
                  : { background: "white", color: "#A85520", border: "1.5px solid #FFD4A8" }
              }
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* 상품 그리드 */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {(products as Product[]).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍠</div>
            <p className="font-bold text-lg" style={{ color: "#A85520" }}>아직 상품이 없어요</p>
            <p className="text-sm mt-1" style={{ color: "#C4A882" }}>
              {activeCategory !== "전체" ? `${activeCategory} 카테고리에 ` : ""}첫 번째로 올려보세요!
            </p>
          </div>
        )}
      </main>

      {/* 팔기 FAB */}
      <Link
        href="/home/sell"
        className="fixed bottom-6 right-4 flex items-center gap-2 px-5 py-3.5 rounded-full font-black text-white shadow-lg z-30"
        style={{ background: "linear-gradient(135deg,#D4752A,#A85520)", boxShadow: "0 4px 20px rgba(212,117,42,0.5)" }}
      >
        <span className="text-lg">+</span>
        <span>팔기</span>
      </Link>
    </div>
  )
}

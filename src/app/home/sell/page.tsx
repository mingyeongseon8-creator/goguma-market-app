'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

const CATEGORIES = ["디지털/가전", "의류/잡화", "도서/취미", "가구/인테리어", "스포츠", "뷰티", "기타"]

export default function SellPage() {
  const router = useRouter()
  const supabase = createClient()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = new FormData(e.currentTarget)
    const title = form.get("title") as string
    const price = parseInt(form.get("price") as string) || 0
    const category = form.get("category") as string
    const description = form.get("description") as string
    const location = form.get("location") as string

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push("/login"); return }

    const { error: insertError } = await supabase.from("products").insert({
      seller_id: user.id,
      title,
      price,
      category,
      description: description || null,
      location: location || null,
      image_url: null,
    })

    if (insertError) {
      setError("등록 실패: " + insertError.message)
      setLoading(false)
      return
    }

    router.push("/home")
    router.refresh()
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg,#FFF8F0 0%,#FFE8D0 60%,#F5E6FF 100%)" }}>
      {/* 헤더 */}
      <header className="sticky top-0 z-20 px-4 py-3 flex items-center gap-3"
        style={{ background: "rgba(255,248,240,0.9)", backdropFilter: "blur(14px)", borderBottom: "1.5px solid rgba(212,117,42,0.12)" }}>
        <button onClick={() => router.back()} className="text-xl p-1">←</button>
        <h1 className="font-black text-lg" style={{ color: "#A85520" }}>판매글 작성</h1>
      </header>

      {/* 폼 — 하단 버튼 높이만큼 여백 확보 */}
      <main className="max-w-lg mx-auto px-4 pt-6 pb-28">
        <form id="sell-form" onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>제목 *</label>
            <input name="title" type="text" required placeholder="상품명을 입력해주세요" className="goguma-input" maxLength={40} />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>카테고리 *</label>
            <select name="category" required className="goguma-input" defaultValue="">
              <option value="" disabled>카테고리 선택</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>가격 *</label>
            <div className="relative">
              <input name="price" type="number" required min={0} placeholder="0" className="goguma-input pr-10" />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold" style={{ color: "#C4A882" }}>원</span>
            </div>
            <p className="text-xs mt-1" style={{ color: "#C4A882" }}>0원이면 나눔으로 등록돼요 🍠</p>
          </div>

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>상품 설명</label>
            <textarea
              name="description"
              rows={5}
              placeholder="상품 상태, 거래 방법 등을 자유롭게 적어주세요"
              className="goguma-input resize-none"
              maxLength={500}
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>거래 위치</label>
            <input name="location" type="text" placeholder="예) 강남구, 마포구" className="goguma-input" maxLength={20} />
          </div>

        </form>
      </main>

      {/* 하단 고정 등록 버튼 */}
      <div
        className="fixed bottom-0 left-0 right-0"
        style={{
          background: "rgba(255,248,240,0.97)",
          backdropFilter: "blur(14px)",
          borderTop: "1.5px solid rgba(212,117,42,0.12)",
          paddingBottom: "max(16px, env(safe-area-inset-bottom))",
        }}
      >
        <div className="max-w-lg mx-auto px-4 pt-3 pb-1">
          {error && (
            <div className="text-sm text-center py-2 px-3 rounded-xl mb-2" style={{ background: "#FFF0F0", color: "#C0392B" }}>
              ⚠️ {error}
            </div>
          )}
          <button
            type="submit"
            form="sell-form"
            disabled={loading}
            className="goguma-btn"
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "등록 중... 🍠" : "🍠 등록하기"}
          </button>
        </div>
      </div>
    </div>
  )
}

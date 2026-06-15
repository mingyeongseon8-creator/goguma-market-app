'use client'

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { updateProduct } from "../actions"

const CATEGORIES = ["디지털/가전", "의류/잡화", "도서/취미", "가구/인테리어", "스포츠", "뷰티", "기타"]

export default function EditPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string
  const supabase = createClient()

  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [location, setLocation] = useState("")

  useEffect(() => {
    async function fetchProduct() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.replace("/login"); return }

      const { data: product } = await supabase
        .from("products")
        .select("*")
        .eq("id", productId)
        .single()

      if (!product) { router.replace("/home"); return }

      // 내 글이 아니면 강제로 돌려보냄
      if (product.seller_id !== user.id) {
        router.replace(`/home/products/${productId}`)
        return
      }

      setTitle(product.title)
      setPrice(String(product.price))
      setCategory(product.category)
      setDescription(product.description ?? "")
      setLocation(product.location ?? "")
      setFetching(false)
    }
    fetchProduct()
  }, [productId])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const result = await updateProduct(productId, {
      title,
      price: parseInt(price) || 0,
      category,
      description: description || null,
      location: location || null,
    })

    if (result?.error) {
      setError("수정 실패: " + result.error)
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#FFF8F0" }}>
        <p className="text-sm" style={{ color: "#C4A882" }}>불러오는 중...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg,#FFF8F0 0%,#FFE8D0 60%,#F5E6FF 100%)" }}>
      <header className="sticky top-0 z-20 px-4 py-3 flex items-center gap-3"
        style={{ background: "rgba(255,248,240,0.9)", backdropFilter: "blur(14px)", borderBottom: "1.5px solid rgba(212,117,42,0.12)" }}>
        <button onClick={() => router.back()} className="text-xl p-1">←</button>
        <h1 className="font-black text-lg" style={{ color: "#A85520" }}>판매글 수정</h1>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-6 pb-28">
        <form id="edit-form" onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>제목 *</label>
            <input
              type="text" required maxLength={40}
              value={title} onChange={e => setTitle(e.target.value)}
              className="goguma-input"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>카테고리 *</label>
            <select
              required
              value={category} onChange={e => setCategory(e.target.value)}
              className="goguma-input"
            >
              <option value="" disabled>카테고리 선택</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>가격 *</label>
            <div className="relative">
              <input
                type="number" required min={0}
                value={price} onChange={e => setPrice(e.target.value)}
                className="goguma-input pr-10"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold" style={{ color: "#C4A882" }}>원</span>
            </div>
            <p className="text-xs mt-1" style={{ color: "#C4A882" }}>0원이면 나눔으로 등록돼요 🍠</p>
          </div>

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>상품 설명</label>
            <textarea
              rows={5} maxLength={500}
              value={description} onChange={e => setDescription(e.target.value)}
              placeholder="상품 상태, 거래 방법 등을 자유롭게 적어주세요"
              className="goguma-input resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1.5" style={{ color: "#7A4A1E" }}>거래 위치</label>
            <input
              type="text" maxLength={20}
              value={location} onChange={e => setLocation(e.target.value)}
              placeholder="예) 강남구, 마포구"
              className="goguma-input"
            />
          </div>

        </form>
      </main>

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
            form="edit-form"
            disabled={loading}
            className="goguma-btn"
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "수정 중... 🍠" : "🍠 수정 완료"}
          </button>
        </div>
      </div>
    </div>
  )
}

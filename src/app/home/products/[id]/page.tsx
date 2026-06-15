import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import OwnerActions from "./OwnerActions"

const STATUS_LABEL: Record<string, { text: string; bg: string; color: string }> = {
  selling:  { text: "판매중",   bg: "#E8F5E9", color: "#6FA44A" },
  reserved: { text: "예약중",   bg: "#FFF3E0", color: "#E8903D" },
  sold:     { text: "판매완료", bg: "#F3F4F6", color: "#9CA3AF" },
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  // 조회수 증가
  await supabase.rpc("increment_view_count", { product_id: id })

  const { data: product } = await supabase
    .from("products")
    .select("*, profiles(nickname, location)")
    .eq("id", id)
    .single()

  if (!product) notFound()

  const { data: { user } } = await supabase.auth.getUser()
  const isOwner = user?.id === product.seller_id
  const status = STATUS_LABEL[product.status] ?? STATUS_LABEL.selling

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime()
    const min = Math.floor(diff / 60000)
    if (min < 1) return "방금 전"
    if (min < 60) return `${min}분 전`
    const h = Math.floor(min / 60)
    if (h < 24) return `${h}시간 전`
    return `${Math.floor(h / 24)}일 전`
  }

  return (
    <div className="min-h-screen" style={{ background: "#FFF8F0" }}>
      {/* 헤더 */}
      <header className="sticky top-0 z-20 px-4 py-3 flex items-center gap-3"
        style={{ background: "rgba(255,248,240,0.9)", backdropFilter: "blur(14px)", borderBottom: "1.5px solid rgba(212,117,42,0.12)" }}>
        <Link href="/home" className="text-xl">←</Link>
        <h1 className="font-black text-lg line-clamp-1 flex-1" style={{ color: "#A85520" }}>상품 상세</h1>
        {isOwner && (
          <span className="text-xs px-2 py-1 rounded-full font-bold" style={{ background: "#FFE8D0", color: "#A85520" }}>
            내 상품
          </span>
        )}
      </header>

      {/* 이미지 */}
      <div className="relative w-full bg-orange-50" style={{ aspectRatio: "4/3" }}>
        {product.image_url ? (
          <Image src={product.image_url} alt={product.title} fill className="object-cover" priority sizes="100vw" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-7xl">🍠</div>
        )}
        <span
          className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full"
          style={{ background: status.bg, color: status.color }}
        >
          {status.text}
        </span>
      </div>

      <div className="max-w-lg mx-auto px-4 py-5 pb-32">
        {/* 판매자 */}
        <div className="flex items-center gap-3 mb-5 pb-4" style={{ borderBottom: "1.5px solid #FFE8D0" }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
            style={{ background: "linear-gradient(135deg,#D4752A,#A85520)" }}>
            🍠
          </div>
          <div>
            <p className="font-bold text-sm" style={{ color: "#3D1F0A" }}>
              {(product.profiles as { nickname: string } | null)?.nickname ?? "고구마"}
            </p>
            <p className="text-xs" style={{ color: "#C4A882" }}>
              {product.location ?? "위치 미설정"}
            </p>
          </div>
          <span className="ml-auto text-xs" style={{ color: "#C4A882" }}>
            {timeAgo(product.created_at)}
          </span>
        </div>

        {/* 카테고리 + 제목 */}
        <span className="text-xs font-bold px-2.5 py-1 rounded-full mb-2 inline-block"
          style={{ background: "#FFE8D0", color: "#A85520" }}>
          {product.category}
        </span>
        <h2 className="text-xl font-black mt-2 mb-1" style={{ color: "#3D1F0A" }}>{product.title}</h2>
        <p className="text-xs mb-4" style={{ color: "#C4A882" }}>
          조회 {product.view_count}회
        </p>

        {/* 설명 */}
        {product.description && (
          <p className="text-sm leading-relaxed mb-6 whitespace-pre-wrap" style={{ color: "#6B4226" }}>
            {product.description}
          </p>
        )}

        {/* 거래 위치 */}
        {product.location && (
          <div className="flex items-center gap-2 text-sm" style={{ color: "#B8875A" }}>
            <span>📍</span>
            <span>{product.location}</span>
          </div>
        )}
      </div>

      {/* 하단 고정 바 */}
      <div
        className="fixed bottom-0 left-0 right-0"
        style={{
          background: "rgba(255,248,240,0.97)",
          backdropFilter: "blur(14px)",
          borderTop: "1.5px solid rgba(212,117,42,0.12)",
          paddingBottom: "max(16px, env(safe-area-inset-bottom))",
        }}
      >
        <div className="max-w-lg mx-auto px-4 pt-3 pb-1 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs" style={{ color: "#C4A882" }}>가격</p>
            <p className="text-xl font-black truncate" style={{ color: "#A85520" }}>
              {product.price === 0 ? "나눔 🍠" : `${product.price.toLocaleString()}원`}
            </p>
          </div>
          {!isOwner && (
            <button
              className="goguma-btn flex-shrink-0"
              style={{ width: "auto", padding: "13px 28px", fontSize: "0.95rem" }}
              disabled={product.status === "sold"}
            >
              {product.status === "sold" ? "판매완료" : "채팅하기 💬"}
            </button>
          )}
          {isOwner && <OwnerActions productId={id} />}
        </div>
      </div>
    </div>
  )
}

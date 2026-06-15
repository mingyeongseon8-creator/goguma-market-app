import Link from "next/link"
import Image from "next/image"

const STATUS_LABEL: Record<string, { text: string; color: string }> = {
  selling:  { text: "판매중",   color: "#6FA44A" },
  reserved: { text: "예약중",   color: "#E8903D" },
  sold:     { text: "판매완료", color: "#9CA3AF" },
}

export type Product = {
  id: string
  title: string
  price: number
  image_url: string | null
  location: string | null
  status: string
  created_at: string
  view_count: number
  profiles?: { nickname: string } | null
}

export default function ProductCard({ product }: { product: Product }) {
  const status = STATUS_LABEL[product.status] ?? STATUS_LABEL.selling

  return (
    <Link href={`/home/products/${product.id}`} className="block group">
      <div className="goguma-card overflow-hidden transition-transform group-hover:scale-[1.02]">
        {/* 이미지 */}
        <div className="relative w-full aspect-square bg-orange-50 overflow-hidden rounded-t-[18px]">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 50vw, 200px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl">
              🍠
            </div>
          )}
          {/* 상태 뱃지 */}
          {product.status !== "selling" && (
            <span
              className="absolute top-2 left-2 text-[11px] font-bold px-2 py-0.5 rounded-full text-white"
              style={{ background: status.color }}
            >
              {status.text}
            </span>
          )}
        </div>

        {/* 정보 */}
        <div className="p-3">
          <p className="text-sm font-semibold line-clamp-2 leading-tight mb-1.5" style={{ color: "#3D1F0A" }}>
            {product.title}
          </p>
          <p className="text-base font-black" style={{ color: "#A85520" }}>
            {product.price === 0 ? "나눔 🍠" : `${product.price.toLocaleString()}원`}
          </p>
          <div className="flex items-center justify-between mt-1.5">
            <span className="text-xs" style={{ color: "#C4A882" }}>
              {product.location ?? "위치 미설정"}
            </span>
            <span className="text-xs" style={{ color: "#C4A882" }}>
              👁 {product.view_count}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

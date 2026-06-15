'use client'

import { useState } from "react"
import Link from "next/link"
import { deleteProduct } from "./actions"

export default function OwnerActions({ productId }: { productId: string }) {
  const [showConfirm, setShowConfirm] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleDelete() {
    setDeleting(true)
    const result = await deleteProduct(productId)
    if (result?.error) {
      setError(result.error)
      setDeleting(false)
      setShowConfirm(false)
    }
  }

  return (
    <>
      <div className="flex gap-2 flex-shrink-0">
        <Link
          href={`/home/products/${productId}/edit`}
          className="goguma-btn-outline"
          style={{ width: "auto", padding: "11px 20px", fontSize: "0.9rem" }}
        >
          수정
        </Link>
        <button
          onClick={() => setShowConfirm(true)}
          className="flex-shrink-0 font-bold text-sm px-5 py-3 rounded-xl"
          style={{ background: "#FFF0F0", color: "#C0392B", border: "1.5px solid #FFCDD2" }}
        >
          삭제
        </button>
      </div>

      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          style={{ background: "rgba(0,0,0,0.45)" }}
          onClick={() => { if (!deleting) setShowConfirm(false) }}
        >
          <div
            className="goguma-card p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-black text-lg mb-1" style={{ color: "#3D1F0A" }}>글을 삭제할까요?</p>
            <p className="text-sm mb-6" style={{ color: "#C4A882" }}>삭제한 글은 복구할 수 없어요</p>
            {error && <p className="text-xs mb-3" style={{ color: "#C0392B" }}>오류: {error}</p>}
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                disabled={deleting}
                className="flex-1 py-3 rounded-xl font-bold text-sm"
                style={{ background: "#F3F4F6", color: "#6B7280" }}
              >
                취소
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 py-3 rounded-xl font-bold text-sm transition-opacity"
                style={{ background: "#EF4444", color: "white", opacity: deleting ? 0.6 : 1 }}
              >
                {deleting ? "삭제 중..." : "삭제하기"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

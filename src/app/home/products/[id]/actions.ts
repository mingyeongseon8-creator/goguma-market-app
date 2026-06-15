'use server'

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function deleteProduct(productId: string) {
  const supabase = await createClient()
  // RLS가 seller_id = auth.uid() 를 검사하므로 다른 사람 글은 삭제 불가
  const { error } = await supabase.from("products").delete().eq("id", productId)
  if (error) return { error: error.message }
  redirect("/home")
}

export async function updateProduct(productId: string, params: {
  title: string
  price: number
  category: string
  description: string | null
  location: string | null
}) {
  const supabase = await createClient()
  // RLS가 seller_id = auth.uid() 를 검사하므로 다른 사람 글은 수정 불가
  const { error } = await supabase
    .from("products")
    .update(params)
    .eq("id", productId)
  if (error) return { error: error.message }
  redirect(`/home/products/${productId}`)
}

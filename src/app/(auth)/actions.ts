'use server'

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function signUp(params: { email: string; password: string; nickname: string }) {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
      email: params.email,
      password: params.password,
      options: { data: { nickname: params.nickname } },
    });

    if (error) return { error: error.message };
    if (!data.session) return { needsConfirmation: true };
    return { success: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : JSON.stringify(e);
    return { error: `서버 오류: ${msg}` };
  }
}

export async function signIn(params: { email: string; password: string }) {
  try {
    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email: params.email,
      password: params.password,
    });

    if (error) return { error: error.message };
    return { success: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : JSON.stringify(e);
    return { error: `서버 오류: ${msg}` };
  }
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

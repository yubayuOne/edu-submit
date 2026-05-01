import { createClient } from "@/lib/supabase/client"

export async function signInWithGoogle() {
  await createClient().auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: "http://localhost:3000/dashboard",
    },
  })
}
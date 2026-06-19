import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Business = {
  id: string
  name: string
  slug: string
  category: string
  neighborhood: string
  instagram_url: string | null
  description: string
  offer: string
  created_at: string
}

export type CreatorSignup = {
  id: string
  business_id: string | null
  business_slug: string
  business_name: string
  creator_name: string
  email: string
  instagram_handle: string
  created_at: string
}

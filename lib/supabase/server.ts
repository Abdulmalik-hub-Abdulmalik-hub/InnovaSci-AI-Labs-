import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-service-key';

export async function createServerClient() {
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
    global: {
      headers: {
        cookie: allCookies.map(c => `${c.name}=${c.value}`).join('; '),
      },
    },
  });
}

export async function createAdminClient() {
  return createClient(supabaseUrl, supabaseServiceKey);
}
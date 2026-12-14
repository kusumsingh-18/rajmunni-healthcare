import { createClient, SupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

let supabaseAdminInstance: SupabaseClient | null = null;

/**
 * Checks if Supabase credentials are configured in environment variables.
 * Note: Uses SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
 * Never exposes the service-role key to client-side code.
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) return false;
  if (url.includes('YOUR_') || serviceKey.includes('YOUR_')) return false;
  if (url.trim() === '' || serviceKey.trim() === '') return false;

  return true;
}

/**
 * Returns the Supabase Admin client with service-role permissions.
 * Throws or returns null if not configured.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }

  if (!supabaseAdminInstance) {
    const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL)!.trim();
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!.trim();

    supabaseAdminInstance = createClient(url, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });
  }

  return supabaseAdminInstance;
}

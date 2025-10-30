/*
  Supabase client wrapper for browser usage.
  Configure public-anon-key and project URL via meta tags or global config loaded before this script.
*/

let supabaseClient = null;

export function initSupabaseClient({ url, anonKey }) {
  if (!window.Supabase) {
    console.warn(
      "Supabase CDN library is not loaded. Include https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm"
    );
    return null;
  }

  if (!url || !anonKey) {
    console.warn("Supabase URL or anon key missing.");
    return null;
  }

  supabaseClient = window.Supabase.createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  });

  return supabaseClient;
}

export function getSupabaseClient() {
  if (!supabaseClient) {
    const metaUrl = document.querySelector(
      'meta[name="supabase-url"]'
    )?.content;
    const metaKey = document.querySelector(
      'meta[name="supabase-anon-key"]'
    )?.content;
    if (metaUrl && metaKey) {
      return initSupabaseClient({ url: metaUrl, anonKey: metaKey });
    }
  }
  return supabaseClient;
}

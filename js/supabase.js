/* Supabase client (Phase 4). Use ONLY the public anon key here — never the service-role key.
   Security comes from Row Level Security policies, not from hiding this key. */
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
// Add <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script> on pages that need it.
window.sb = (window.supabase && !SUPABASE_URL.startsWith('YOUR_')) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

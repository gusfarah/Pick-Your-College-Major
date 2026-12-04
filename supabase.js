File 6 - supabase.js

 // Fill with your Supabase project values
 // Get them from: Supabase Dashboard > Project Settings > API

const SUPABASE_URL = "https://lezyqjghigrvpmvgtfnz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_tNowj3GghlXhWCwB7fk4bw_qwkWFBzv";

const supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

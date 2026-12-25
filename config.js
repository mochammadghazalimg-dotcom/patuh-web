// Pengaturan Koneksi Website PATUH (Cabdin Wil IV)
// Catatan: Kunci anon Supabase memang aman ditaruh di frontend (publik),
// sedangkan password SYNC_TOKEN TIDAK ditaruh di sini (dimasukkan manual saat klik Sinkron).

window.PATUH_CONFIG = {
  SUPABASE_URL: "https://hxvzembcthnyiazhnqom.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4dnplbWJjdGhueWlhemhucW9tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyMTcxMzksImV4cCI6MjExMzc5MzEzOX0.Rl_wNJ7y7_oreGKHoHHgb-oLb6N-C9KZwjwXsKVEiFY",
  GAS_SYNC_URL: "https://script.google.com/a/macros/guru.smk.belajar.id/s/AKfycbwgX2mg7wAmncss0KhPFN1OoeZWraFqXJxhPObNUQzrwOulFAmAHKIiYoOKSZFTCi3NCw/exec",
  // Login admin sementara untuk tombol Sinkronisasi:
  ADMIN_USERS: [
    { username: "admin", pin: "cabdin4" }
  ]
};

// Pengaturan Koneksi Website PATUH (Cabdin Wil IV)
// Catatan: Kunci anon Supabase memang aman ditaruh di frontend (publik),
// sedangkan password SYNC_TOKEN TIDAK ditaruh di sini (dimasukkan manual saat klik Sinkron).

window.PATUH_CONFIG = {
  SUPABASE_URL: "https://hxvzembcthnyiazhnqom.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_8hD6BGOFmnc5RSiqrJYI0g_vZKLTP3Z",
  GAS_SYNC_URL: "https://script.google.com/a/macros/guru.smk.belajar.id/s/AKfycbwgX2mg7wAmncss0KhPFN1OoeZWraFqXJxhPObNUQzrwOulFAmAHKIiYoOKSZFTCi3NCw/exec",
  // Login admin sementara untuk tombol Sinkronisasi:
  ADMIN_USERS: [
    { username: "admin", pin: "cabdin4" }
  ]
};

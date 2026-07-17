export type Workshop = {
  id: number;
  tanggal: string;
  waktu: string;
  nama_workshop: string;
  lokasi: string;
  class: string;
  topic: Array<string>;
};

// Dummy data, ganti sesuai kebutuhan lo
export const workshops: Workshop[] = [
  { id: 1, tanggal: "28 Jul 2026", waktu: "09:00 - 11:00 WIB", nama_workshop: "Pengenalan AI dalam pekerjaan dan kehidupan sehari-hari ", lokasi: "Zoom (Online)", class: "General (Pemula)", topic: ["Prompt Engineering Dasar: Cara Berkomunikasi Efektif dengan AI", "Etika dan Keamanan Penggunaan AI di Lingkungan Kerja", "Membuat Draft Email", "Mendeteksi Penipuan Online", "Merangkum Dokumen Panjang", "Presentasi Impresif dalam Hitungan Menit dengan Canva AI"] },
  { id: 2, tanggal: "28 Jul 2026", waktu: "09:00 - 11:00 WIB", nama_workshop: "Competitive Intelligence Berbasis AI: Otomasi Riset dan Analisis Kompetitor", lokasi: "Zoom (Online)", class: "Explorer (Lanjutan)", topic: ["Riset dan Analisis Kompetitor dengan NotebookLM dan Gemini AI"] },
  { id: 3, tanggal: "28 Jul 2026", waktu: "09:00 - 11:00 WIB", nama_workshop: "Dari Teks ke Visual: Membuat Infografik & Video Profesional dengan NotebookLM", lokasi: "Zoom (Online)", class: "Explorer (Lanjutan)", topic: ["Membuat Infografik dengan NotebookLM", "Membuat Video Profesional dengan NotebookLM"] },
  { id: 4, tanggal: "28 Jul 2026", waktu: "09:00 - 11:00 WIB", nama_workshop: "From Photo to Cinematic: Sulap Foto Jadi Video Profesional dengan Gemini AI", lokasi: "Zoom (Online)", class: "Explorer (Lanjutan)", topic: ["From Photo to Cinematic: Sulap Foto Jadi Video Profesional dengan Gemini AI"] },
  { id: 5, tanggal: "28 Jul 2026", waktu: "09:00 - 11:00 WIB", nama_workshop: "Membuat Chat Bot Sendiri menggunakan OpenClaw AI", lokasi: "Zoom (Online)", class: "Master (Expert)", topic: ["Membuat Chat Bot dengan OpenClaw AI"] },
];

export function getWorkshopById(id: number): Workshop | undefined {
  return workshops.find((w) => w.id === id);
}

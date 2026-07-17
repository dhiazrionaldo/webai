import { NextResponse } from "next/server";
import { createSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json();
  const { nama, nik, email, lokasi_kerja, judul_training, tanggal_training } = body as {
    nama?: string;
    nik?: string;
    email?: string;
    lokasi_kerja?: string;
    judul_training?: string;
    tanggal_training?: string;
  };

  if (!nama || !nik || !email || !lokasi_kerja || !judul_training || !tanggal_training) {
    return NextResponse.json(
      { error: "Nama, NIK, Email, Lokasi Kerja, Judul Training, dan Tanggal Training wajib diisi." },
      { status: 400 }
    );
  }

  const supabase = createSupabaseClient();
  const { data, error } = await supabase.from("registration_form").insert([
    {
      nama: nama.trim(),
      nik: nik.trim(),
      email: email.trim(),
      lokasi_kerja: lokasi_kerja,
      judul_training: judul_training,
      tanggal_training: tanggal_training,
      created_at: new Date().toISOString(),
    },
  ]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}

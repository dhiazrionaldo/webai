"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getWorkshopById } from "@/lib/workshops";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";

const lokasiOptions = [
  { value: "AM", label: "AM" },
  { value: "DPG", label: "DPG" },
  { value: "MI", label: "MI" },
  { value: "MGS", label: "MGS" },
  { value: "MGF", label: "MGF" },
  { value: "MKR", label: "MKR" },
  { value: "MGC", label: "MGC" },
];

export default function Page() {
  const router = useRouter();
  const params = useParams<{ id?: string }>();
  const workshopId = Number(params.id);
  const workshop = getWorkshopById(workshopId);

  const [name, setName] = useState("");
  const [nik, setNik] = useState("");
  const [email, setEmail] = useState("");
  const [lokasiKerja, setLokasiKerja] = useState(lokasiOptions[0].value);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"success" | "error" | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);
    setStatusType(null);

    if (!name.trim() || !nik.trim()) {
      setStatusType("error");
      setStatusMessage("Nama dan NIK wajib diisi.");
      return;
    }

    if (!workshop) {
      setStatusType("error");
      setStatusMessage("Workshop tidak ditemukan.");
      return;
    }

    setIsSaving(true);

    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama: name.trim(),
        nik: nik.trim(),
        email: email.trim(),
        lokasi_kerja: lokasiKerja,
        judul_training: workshop.nama_workshop,
        tanggal_training: workshop.tanggal+" "+workshop.waktu,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setStatusType("error");
      setStatusMessage(result?.error || "Terjadi kesalahan saat menyimpan pendaftaran.");
      setIsSaving(false);
      return;
    }

    setStatusType("success");
    setStatusMessage("Pendaftaran berhasil disimpan.");
    setIsSaving(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Image
        src="/Background_Jadwal.png"
        alt="Background"
        fill
        priority
        className="object-cover -z-10"
      />

      <div className="absolute inset-0 bg-black/40 -z-10" />

      <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-3xl rounded-xl bg-white/90 backdrop-blur-sm p-6 shadow-lg">
          <div className="mb-6 flex items-center justify-between gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/workshop")}
              className="w-fit gap-2 rounded rounded-2xl bg-primary text-white hover:bg-primary-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali
            </Button>
            <h1 className="text-lg font-semibold text-gray-800">Pendaftaran Workshop</h1>
            <div />
          </div>

          {workshop ? (
            <div className="grid gap-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 text-center">
                <Badge variant="default" className="bg-primary-foreground text-white rounded rounded-2xl">
                    {workshop.tanggal}
                </Badge>
                <span className="text-left text-md font-bold text-gray-900">{workshop.nama_workshop}</span>
              </div>
                    <Separator className="my-4" />
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-4">
                  <Field>
                    <FieldLabel htmlFor="name" className="text-sm font-medium text-gray-600">
                      Name
                    </FieldLabel>
                    <Input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      type="text"
                      placeholder="Nama Lengkap Anda"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="nik" className="text-sm font-medium text-gray-600">
                      NIK
                    </FieldLabel>
                    <Input
                      value={nik}
                      onChange={(event) => setNik(event.target.value)}
                      type="text"
                      placeholder="NIK Anda"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="email" className="text-sm font-medium text-gray-600">
                      Email
                    </FieldLabel>
                    <Input
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      type="text"
                      placeholder="Email Anda"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                      required
                    />
                  </Field>
                </div>

                <fieldset className="space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <legend className="px-1 text-sm font-medium text-gray-600">Lokasi Kerja</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {lokasiOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`cursor-pointer rounded-2xl border p-4 text-sm font-medium transition ${
                          lokasiKerja === option.value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-gray-200 bg-white text-gray-700 hover:border-primary/70"
                        }`}
                      >
                        <input
                          type="radio"
                          name="lokasiKerja"
                          value={option.value}
                          checked={lokasiKerja === option.value}
                          onChange={() => setLokasiKerja(option.value)}
                          className="sr-only"
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {statusMessage ? (
                  <div className={`rounded-xl border px-4 py-3 text-sm ${statusType === "success" ? "border-green-200 bg-green-50 text-green-700" : "border-red-200 bg-red-50 text-red-700"}`}>
                    {statusMessage}
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="submit" className="bg-primary hover:bg-primary-600 text-white font-semibold py-1 px-3 rounded rounded-2xl w-full " disabled={isSaving}>
                    {isSaving ? "Menyimpan..." : "Daftar Training"}
                  </Button>
                </div>
              </form>
            </div>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
              <p className="text-lg text-gray-700">Workshop dengan ID {params.id} tidak ditemukan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

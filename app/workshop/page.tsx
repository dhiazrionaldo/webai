"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { workshops } from "@/lib/workshops";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Page() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/Background_Jadwal.png"
        alt="Background"
        fill
        priority
        className="object-cover -z-10"
      />

      {/* Overlay biar table lebih kebaca (opsional) */}
      <div className="absolute inset-0 bg-black/40 -z-10" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-9xl rounded-xl bg-white/90 backdrop-blur-sm p-6 shadow-lg">
          {/* Header: back button + title */}
          <div className="mb-4 grid grid-cols-3 items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.back()}
              className="w-fit justify-self-start gap-2 rounded rounded-2xl bg-primary text-white hover:bg-primary-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali
            </Button>
            <h1 className="justify-self-center text-lg font-semibold text-gray-800">
              Jadwal AI Training
            </h1>
            <div />
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableCaption>Daftar AI training.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-center">Tanggal</TableHead>
                  <TableHead className="text-center">Waktu</TableHead>
                  <TableHead className="text-center">Kelas</TableHead>
                  <TableHead className="text-center ">Judul Training</TableHead>
                  <TableHead className="text-center"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workshops.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="text-center">
                      <Badge variant="default" className="bg-primary-foreground text-white rounded rounded-2xl">
                        {item.tanggal}
                      </Badge>
                    </TableCell>
                    
                    <TableCell className="text-center">
                      <Badge variant="default" className="bg-primary-foreground text-white rounded rounded-2xl">
                        {item.waktu}
                      </Badge>
                    </TableCell>
                    {/* <TableCell className="text-right">{item.lokasi}</TableCell> */}
                    <TableCell className="text-center">
                      <span
                        className={
                          item.class === "General (Pemula)" ? "text-blue-600" : item.class === "Explorer (Lanjutan)" ? "text-purple-600" : "text-yellow-600"
                        }
                      >
                        {item.class}
                      </span>
                    </TableCell>
                    
                    <TableCell>
                      <Accordion defaultValue={[item.id]} type="single" className="w-full">
                        <AccordionItem
                          value={`workshop-${item.id}`}
                        >
                          <AccordionTrigger className="w-full text-left font-medium">
                            {item.nama_workshop}
                          </AccordionTrigger>
                          <AccordionContent>
                            <p className="text-xs text-gray-600">
                              {item.topic.map((topic, index) => (
                                <p key={index}>- {topic}</p>
                              ))}
                            </p>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        onClick={() => router.push(`/register/${item.id}`)}
                        className={
                          item.class === "General (Pemula)" ? "bg-blue-600 hover:bg-blue-700 text-white rounded rounded-2xl" : item.class === "Explorer (Lanjutan)" ? "bg-purple-600 hover:bg-purple-700 text-white rounded rounded-2xl" : "bg-yellow-600 hover:bg-yellow-700 text-white rounded rounded-2xl"
                        }
                      >
                        Daftar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
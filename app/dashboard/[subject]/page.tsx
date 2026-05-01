"use client"

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { useParams } from "next/navigation";
import {
  Upload,
  FileText,
  X,
  CheckCircle2,
  Plus,
  Calendar,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const subjectData: Record<string, { name: string; color: string }> = {
  mtk: { name: "Matematika", color: "from-blue-500 to-indigo-600" },
  indo: { name: "Bahasa Indonesia", color: "from-rose-500 to-orange-500" },
  inggris: { name: "Bahasa Inggris", color: "from-emerald-500 to-teal-600" },
};

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const getFileIcon = (name: string) => {
  const ext = name.split(".").pop()?.toLowerCase();
  if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext || "")) return "🖼️";
  if (ext === "pdf") return "📄";
  if (["doc", "docx"].includes(ext || "")) return "📝";
  if (["xls", "xlsx"].includes(ext || "")) return "📊";
  return "📎";
};

const UploadTugas = () => {
  // ✅ FIX: pakai next/navigation
  const params = useParams();
  const subject = (params.subject as string) || "mtk";

  const info =
    subjectData[subject] ?? {
      name: subject,
      teacher: "Guru",
      color: "from-blue-500 to-indigo-600",
    };

  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return;
    setFiles((prev) => [...prev, ...Array.from(incoming)]);
    setSubmitted(false);
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleSubmit = () => {
    if (files.length === 0) {
      toast.error("Tambahkan file dulu sebelum menyerahkan");
      return;
    }
    setSubmitted(true);
    toast.success("Tugas berhasil diserahkan!");
  };

  const handleUnsubmit = () => {
    setSubmitted(false);
    toast("Penyerahan dibatalkan, kamu bisa edit lagi");
  };

  return (
    <main className="bg-background">
      {/* Banner */}
      <section className={cn("bg-linear-to-r px-4 py-10 md:px-10 md:py-14", info.color)}>
        <div className="mx-auto max-w-6xl text-white">
          <p className="text-sm/6 opacity-80">Tugas</p>
          <h1 className="mt-1 text-3xl font-semibold md:text-4xl">
            Pengumpulan Tugas {info.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm opacity-90">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> Tenggat: 23.59 WIB
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-3 md:px-10">
        {/* Left */}
        <article className="space-y-4 md:col-span-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-semibold">Instruksi</h2>
              <span className="text-sm text-muted-foreground">100 poin</span>
            </div>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Kerjakan soal latihan yang telah dibagikan. Tulis jawaban beserta
              langkah-langkah pengerjaan secara rapi. Lampirkan file dalam format
              PDF, DOCX, atau foto yang jelas. Pastikan nama dan kelas tercantum
              di halaman pertama.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-base font-semibold">Materi terlampir</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {["Soal-Latihan.pdf", "Contoh-Pengerjaan.docx"].map((name) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2.5 transition-colors hover:bg-muted/40"
                >
                  <span className="text-xl">{getFileIcon(name)}</span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{name}</p>
                    <p className="text-xs text-muted-foreground">Lampiran guru</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Right */}
        <aside className="md:col-span-1">
          <div className="sticky top-20 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">Tugasmu</h3>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-xs font-medium",
                  submitted
                    ? "bg-success/15 text-success"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {submitted ? "Diserahkan" : "Ditugaskan"}
              </span>
            </div>

            {files.length > 0 && (
              <ul className="mt-4 space-y-2">
                {files.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2.5"
                  >
                    <span className="text-xl">{getFileIcon(f.name)}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{f.name}</p>
                      <p className="text-xs text-muted-foreground">{formatBytes(f.size)}</p>
                    </div>
                    {submitted ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : (
                      <button
                        onClick={() => removeFile(i)}
                        className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {!submitted && (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                onClick={() => inputRef.current?.click()}
                className={cn(
                  "mt-4 flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors",
                  isDragging
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/60 hover:bg-muted/40"
                )}
              >
                <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Plus className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium">Tambah atau buat</p>
                <p className="text-xs text-muted-foreground">
                  Tarik file ke sini atau klik untuk memilih
                </p>
                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e: ChangeEvent<HTMLInputElement>) => handleFiles(e.target.files)}
                />
              </div>
            )}

            <div className="mt-4">
              {!submitted ? (
                <Button
                  onClick={handleSubmit}
                  size="lg"
                  className="w-full gap-2 bg-primary text-primary-foreground hover:brightness-110"
                >
                  <Upload className="h-4 w-4" />
                  Serahkan
                </Button>
              ) : (
                <Button
                  onClick={handleUnsubmit}
                  variant="outline"
                  size="lg"
                  className="w-full"
                >
                  Batalkan penyerahan
                </Button>
              )}
              <p className="mt-2 text-center text-xs text-muted-foreground">
                {submitted
                  ? "Tugas tercatat sudah diserahkan."
                  : "Pribadi · Hanya guru kamu yang dapat melihat."}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h3 className="text-sm font-semibold">Komentar pribadi</h3>
            <div className="mt-3 flex items-center min-w-0">
              <input
                placeholder="Tambahkan komentar"
                className="flex-1 min-w-0 rounded-full border border-border bg-background px-4 py-2 text-sm outline-none transition-colors focus:border-primary"
              />
            </div>
          </div>
        </aside>
      </section>


    </main>
  );
};

export default UploadTugas;
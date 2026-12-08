"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import {
  Laptop,
  Mouse,
  Gamepad2,
  Smartphone,
  Fan,
  FolderGit2,
  ExternalLink,
  CheckCircle2,
  Cpu,
} from "lucide-react";

type GearItem = {
  id: number;
  name: string;
  category: "Laptop Utama" | "Periferal" | "Mobile & Cooling";
  shortDesc: string;
  tags: string[];
  icon: React.ElementType;
  specs: string[];
  usageNote: string;
};

const gears: GearItem[] = [
  {
    id: 1,
    name: "ASUS TUF Gaming A15 (FA507NUR)",
    category: "Laptop Utama",
    shortDesc:
      "Laptop utama untuk ngoding web, rendering 3D Blender, dan gaming kompetitif maupun AAA.",
    tags: ["Ryzen 7 7435HS", "RTX 4050 6GB", "16GB DDR5", "144Hz FHD"],
    icon: Laptop,
    specs: [
      "Prosesor: AMD Ryzen 7 7435HS (8 Core / 16 Thread, hingga 4.5 GHz)",
      "GPU: NVIDIA GeForce RTX 4050 Laptop GPU 6GB GDDR6",
      "RAM & Storage: 16GB DDR5-4800 & SSD NVMe PCIe Gen 4",
      "Layar: 15.6 inci FHD (1920x1080) IPS 144Hz Adaptive-Sync",
    ],
    usageNote:
      "Dipakai harian untuk development Next.js, pengolahan citra Python, serta gaming dengan DLSS aktif.",
  },
  {
    id: 2,
    name: "ATK VXE R1 SE+",
    category: "Periferal",
    shortDesc:
      "Mouse gaming wireless ringan yang responsif untuk akurasi flick dan pekerjaan desain.",
    tags: ["Wireless", "0ms Debounce", "Ultralight"],
    icon: Mouse,
    specs: [
      "Konektivitas: Tri-mode / Wireless 2.4GHz low-latency",
      "Konfigurasi Tombol: Key anti-shake delay diatur ke 0 ms",
      "Desain: Bobot ringan ergonomis untuk claw & fingertip grip",
    ],
    usageNote:
      "Dioptimalkan dengan debounce 0 ms untuk respons klik instan saat bermain FPS maupun navigasi cepat.",
  },
  {
    id: 3,
    name: "Vortex Series XP107",
    category: "Periferal",
    shortDesc:
      "Gamepad wireless dengan tombol belakang tambahan untuk game action dan eksplorasi.",
    tags: ["Wireless Gamepad", "Rear Paddles", "Multi-Platform"],
    icon: Gamepad2,
    specs: [
      "Fitur Unggulan: Rear Paddles (tombol makro di bagian belakang)",
      "Konektivitas: Wireless dongle & kabel Type-C",
      "Kompatibilitas: PC Windows, Android, dan konsol",
    ],
    usageNote:
      "Rear paddles di-mapping khusus untuk tombol lompat dan crouch/slide agar ibu jari tetap fokus di analog.",
  },
  {
    id: 4,
    name: "POCO F6 (16 GB RAM)",
    category: "Mobile & Cooling",
    shortDesc:
      "Smartphone performa tinggi sekaligus modem hotspot Wi-Fi 6 berkecepatan stabil.",
    tags: ["16GB RAM", "Wi-Fi 6 Hotspot", "Snapdragon 8s Gen 3"],
    icon: Smartphone,
    specs: [
      "Memori: Varian 16 GB RAM untuk multitasking berat",
      "Jaringan: Mendukung tethering hotspot Wi-Fi 6 (802.11ax)",
      "Layar: AMOLED 120Hz resolusi tinggi",
    ],
    usageNote:
      "Berfungsi ganda sebagai perangkat mobile gaming dan sumber koneksi Wi-Fi 6 minim ping untuk laptop.",
  },
  {
    id: 5,
    name: "External Phone Cooler",
    category: "Mobile & Cooling",
    shortDesc:
      "Pendingin eksternal berbasis semikonduktor untuk menjaga suhu perangkat tetap adem.",
    tags: ["Peltier Cooling", "Low Noise", "Type-C Power"],
    icon: Fan,
    specs: [
      "Sistem Pendingin: Pelat semikonduktor (Peltier) dengan kipas",
      "Daya: Input kabel USB Type-C",
      "Fungsi: Mencegah thermal throttling saat beban grafis tinggi",
    ],
    usageNote:
      "Dipasang saat menjalankan game berat 60 FPS atau saat tethering hotspot jangka panjang.",
  },
];

const categories = ["Semua", "Laptop Utama", "Periferal", "Mobile & Cooling"];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [activeGear, setActiveGear] = useState<GearItem | null>(null);

  const filteredGears =
    selectedCategory === "Semua"
      ? gears
      : gears.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-sky-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="#38bdf8"
      />

      {/* Navbar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <Cpu className="w-5 h-5 text-sky-400" />
            <span>
              TUFSetup<span className="text-sky-400">.catalog</span>
            </span>
          </div>
          <a
            href="https://github.com/IlhamRizkiRisnandi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
            >
              <FolderGit2 className="w-4 h-4 mr-2" />
              GitHub Profil
            </Button>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-16 space-y-16">
        {/* Hero Section */}
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <Badge
            variant="outline"
            className="border-sky-500/40 bg-sky-500/10 text-sky-300 px-3 py-1"
          >
            Modul 9 • Next.js 16 + shadcn/ui + Aceternity Style
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Katalog Gear & Setup ASUS TUF A15 FA507NUR
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Daftar perangkat keras utama, periferal gaming, dan ekosistem
            pendukung harian untuk pengembangan perangkat lunak maupun hiburan.
          </p>

          {/* Filter Kategori */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
                className={
                  selectedCategory === cat
                    ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                    : "border-slate-700 bg-slate-900/60 text-slate-300 hover:bg-slate-800"
                }
              >
                {cat}
              </Button>
            ))}
          </div>
        </section>

        {/* Grid Katalog Gear */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-100">
              Daftar Perangkat ({filteredGears.length})
            </h2>
            <span className="text-xs text-slate-400">
              Klik detail untuk melihat spesifikasi lengkap
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredGears.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.id} delay={idx * 0.08}>
                  <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col justify-between hover:border-sky-500/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-sky-400" />
                        </div>
                        <Badge
                          variant="secondary"
                          className="bg-slate-800 text-slate-300 text-xs"
                        >
                          {item.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <CardDescription className="text-slate-400 text-sm">
                        {item.shortDesc}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="border-slate-700 text-slate-300 text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveGear(item)}
                        className="w-full justify-between text-sky-400 hover:text-sky-300 hover:bg-slate-800/60"
                      >
                        Detail Spesifikasi
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>
      </main>

      {/* Dialog Modal Detail Spesifikasi */}
      <Dialog
        open={!!activeGear}
        onOpenChange={(open) => !open && setActiveGear(null)}
      >
        <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 sm:max-w-lg">
          {activeGear && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl text-sky-400">
                  {activeGear.name}
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  Kategori: {activeGear.category}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-2">
                <div>
                  <h4 className="text-sm font-semibold text-slate-200 mb-2">
                    Spesifikasi Utama:
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {activeGear.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3 text-sm text-slate-300">
                  <span className="font-semibold text-sky-400 block mb-1">
                    Catatan Penggunaan:
                  </span>
                  {activeGear.usageNote}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import Scanner from "@/components/Scanner";
import DrugForm from "@/components/DrugForm";
import DrugCard, { Drug } from "@/components/DrugCard";

const INITIAL_DRUGS: Drug[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    expiryDate: new Date(new Date().setMonth(new Date().getMonth() + 10)).toISOString().split("T")[0], // 10 bulan lagi
    category: "Pereda Nyeri",
    notes: "Diminum 3 kali sehari setelah makan jika demam.",
  },
  {
    id: "2",
    name: "Amoxicillin 500mg",
    expiryDate: new Date(new Date().setMonth(new Date().getMonth() + 2)).toISOString().split("T")[0], // 2 bulan lagi (Perlu Perhatian)
    category: "Antibiotik",
    notes: "Harus dihabiskan untuk mencegah resistensi bakteri.",
  },
  {
    id: "3",
    name: "Promag Tablet",
    expiryDate: new Date(new Date().setMonth(new Date().getMonth() - 2)).toISOString().split("T")[0], // 2 bulan yang lalu (Kedaluwarsa)
    category: "Obat Maag",
    notes: "Kunyah 1-2 tablet sebelum makan.",
  },
  {
    id: "4",
    name: "Sanmol Syrup Anak",
    expiryDate: new Date(new Date().setMonth(new Date().getMonth() + 18)).toISOString().split("T")[0], // 18 bulan lagi
    category: "Pereda Nyeri",
    notes: "Gunakan sendok takar, simpan di tempat sejuk.",
  },
  {
    id: "5",
    name: "Degirol Lozenge",
    expiryDate: new Date(new Date().setMonth(new Date().getMonth() + 4)).toISOString().split("T")[0], // 4 bulan lagi (Perlu Perhatian)
    category: "Obat Batuk & Pilek",
    notes: "Hisap perlahan di dalam mulut.",
  },
];

export default function Home() {
  const [drugs, setDrugs] = useState<Drug[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");
  const [formInput, setFormInput] = useState<Partial<Drug> | null>(null);
  const [editingDrug, setEditingDrug] = useState<Drug | null>(null);
  const [isScannedFill, setIsScannedFill] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load data dari localStorage jika ada, jika tidak pakai mock data
  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("kawalobat_drugs");
    if (saved) {
      try {
        setDrugs(JSON.parse(saved));
      } catch {
        setDrugs(INITIAL_DRUGS);
      }
    } else {
      setDrugs(INITIAL_DRUGS);
      localStorage.setItem("kawalobat_drugs", JSON.stringify(INITIAL_DRUGS));
    }
  }, []);

  // Simpan data setiap ada perubahan pada drugs
  const saveToLocalStorage = (updatedDrugs: Drug[]) => {
    setDrugs(updatedDrugs);
    if (typeof window !== "undefined") {
      localStorage.setItem("kawalobat_drugs", JSON.stringify(updatedDrugs));
    }
  };

  // Hitung jumlah obat per status untuk statistika dashboard
  const getCounts = () => {
    let aman = 0;
    let perhatian = 0;
    let kedaluwarsa = 0;

    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    drugs.forEach((drug) => {
      const expiryDate = new Date(drug.expiryDate);
      expiryDate.setHours(0, 0, 0, 0);

      const timeDiff = expiryDate.getTime() - currentDate.getTime();
      const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

      if (daysDiff <= 0) {
        kedaluwarsa++;
      } else if (daysDiff < 180) {
        perhatian++;
      } else {
        aman++;
      }
    });

    return { total: drugs.length, aman, perhatian, kedaluwarsa };
  };

  const counts = getCounts();

  // Handler Scanner Selesai
  const handleScanComplete = (scannedData: { name: string; expiryDate: string; category: string; notes: string }) => {
    setFormInput(scannedData);
    setIsScannedFill(true);
    setEditingDrug(null); // Batalkan mode edit jika ada

    // Scroll otomatis ke form agar mudah digunakan satu tangan
    setTimeout(() => {
      const formEl = document.getElementById("drug-entry-form");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };

  // Handler Simpan / Tambah dari Form
  const handleFormSubmit = (data: Omit<Drug, "id"> & { id?: string }) => {
    if (data.id) {
      // Edit Mode
      const updated = drugs.map((d) =>
        d.id === data.id
          ? {
              ...d,
              name: data.name,
              expiryDate: data.expiryDate,
              category: data.category,
              notes: data.notes,
            }
          : d
      );
      saveToLocalStorage(updated);
      setEditingDrug(null);
    } else {
      // Add Mode
      const newDrug: Drug = {
        id: Date.now().toString(),
        name: data.name,
        expiryDate: data.expiryDate,
        category: data.category,
        notes: data.notes,
      };
      const updated = [newDrug, ...drugs];
      saveToLocalStorage(updated);
    }

    setFormInput(null);
    setIsScannedFill(false);
  };

  // Handler Batalkan Input/Edit
  const handleFormCancel = () => {
    setFormInput(null);
    setEditingDrug(null);
    setIsScannedFill(false);
  };

  // Handler Edit Obat
  const handleEditDrug = (drug: Drug) => {
    setEditingDrug(drug);
    setFormInput(drug);
    setIsScannedFill(false);

    // Scroll otomatis ke form
    setTimeout(() => {
      const formEl = document.getElementById("drug-entry-form");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };

  // Handler Hapus Obat
  const handleDeleteDrug = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus obat ini dari kotak P3K Anda?")) {
      const updated = drugs.filter((d) => d.id !== id);
      saveToLocalStorage(updated);

      // Jika yang dihapus sedang diedit
      if (editingDrug?.id === id) {
        handleFormCancel();
      }
    }
  };

  // Klasifikasi & Filtering Obat
  const getDrugStatusGroup = (dateStr: string) => {
    const expiryDate = new Date(dateStr);
    const currentDate = new Date();
    expiryDate.setHours(0, 0, 0, 0);
    currentDate.setHours(0, 0, 0, 0);

    const timeDiff = expiryDate.getTime() - currentDate.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    if (daysDiff <= 0) return "Kedaluwarsa";
    if (daysDiff < 180) return "Perhatian";
    return "Aman";
  };

  const filteredDrugs = drugs.filter((drug) => {
    // Cocokkan query pencarian (Nama atau Kategori)
    const matchesSearch =
      drug.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      drug.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // Cocokkan status filter
    if (statusFilter === "Semua") return true;
    const statusGroup = getDrugStatusGroup(drug.expiryDate);
    return statusGroup === statusFilter;
  });

  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 min-h-screen">
        <div className="text-center">
          <div className="h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm font-medium text-gray-500">Memuat KawalObat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50/50 pb-20 font-sans">
      {/* Top Banner Medis */}
      <div className="w-full bg-blue-600 text-white text-center py-2.5 px-4 text-xs font-semibold shadow-sm">
        🛡️ Selalu periksa tanggal kedaluwarsa sebelum mengonsumsi obat-obatan.
      </div>

      {/* Header & Stats Widget */}
      <Header
        total={counts.total}
        amanCount={counts.aman}
        perhatianCount={counts.perhatian}
        kedaluwarsaCount={counts.kedaluwarsa}
      />

      <main className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Scanner dan Form Input (Sticky di Desktop) */}
        <div className="md:col-span-5 md:sticky md:top-6 space-y-6">
          {/* Scanner Area */}
          <Scanner onScanComplete={handleScanComplete} />

          {/* Form Area */}
          <div id="drug-entry-form" className="transition-all duration-300">
            <DrugForm
              initialData={formInput}
              onSubmit={handleFormSubmit}
              onCancel={formInput ? handleFormCancel : undefined}
              isScannedFill={isScannedFill}
            />
          </div>
        </div>

        {/* Kolom Kanan: Filter dan List Obat */}
        <div className="md:col-span-7 space-y-6">
          {/* Filter & Search Bar */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100/80 space-y-4">
            <h3 className="text-sm font-bold text-gray-900">Daftar Obat Tersimpan</h3>

            {/* Input Pencarian */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl pl-11 pr-4 py-3 text-sm text-gray-900 transition-all duration-150 outline-none"
                placeholder="Cari obat atau kategori..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Segmented Filter Control (Ramah satu tangan/mobile) */}
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-gray-100 rounded-xl">
              {["Semua", "Aman", "Perhatian", "Kedaluwarsa"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setStatusFilter(filter)}
                  type="button"
                  className={`text-center py-2 text-xs font-semibold rounded-lg transition-all duration-150 cursor-pointer ${
                    statusFilter === filter
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* List Cards */}
          {filteredDrugs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredDrugs.map((drug) => (
                <DrugCard
                  key={drug.id}
                  drug={drug}
                  onDelete={handleDeleteDrug}
                  onEdit={handleEditDrug}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 border border-gray-100 text-center flex flex-col items-center justify-center">
              <div className="h-16 w-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-4 border border-gray-100">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h4 className="text-sm font-bold text-gray-900 mb-1">Tidak Ada Obat Ditemukan</h4>
              <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                Coba ubah kata kunci pencarian Anda atau bersihkan filter untuk menampilkan obat lainnya.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

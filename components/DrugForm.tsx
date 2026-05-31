"use client";

import React, { useState, useEffect } from "react";
import { Drug } from "./DrugCard";

interface DrugFormProps {
  initialData?: Partial<Drug> | null;
  onSubmit: (data: Omit<Drug, "id"> & { id?: string }) => void;
  onCancel?: () => void;
  isScannedFill?: boolean;
}

const CATEGORIES = [
  "Pereda Nyeri",
  "Antibiotik",
  "Obat Maag",
  "Sakit Kepala",
  "Obat Batuk & Pilek",
  "Vitamin & Suplemen",
  "Obat Luka / P3K",
  "Lainnya",
];

export default function DrugForm({
  initialData,
  onSubmit,
  onCancel,
  isScannedFill = false,
}: DrugFormProps) {
  const [name, setName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [category, setCategory] = useState("Pereda Nyeri");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  // Sinkronisasi data ketika data awal di-autofill oleh scanner atau diedit
  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setExpiryDate(initialData.expiryDate || "");
      setCategory(initialData.category || "Pereda Nyeri");
      setNotes(initialData.notes || "");
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Nama obat wajib diisi!");
      return;
    }
    if (!expiryDate) {
      setError("Tanggal kedaluwarsa wajib dipilih!");
      return;
    }

    onSubmit({
      id: initialData?.id,
      name: name.trim(),
      expiryDate,
      category,
      notes: notes.trim(),
    });

    // Reset form jika bukan mode edit
    if (!initialData?.id) {
      setName("");
      setExpiryDate("");
      setCategory("Pereda Nyeri");
      setNotes("");
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 mb-8">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
        {/* Banner informasi jika autofill scanner */}
        {isScannedFill && (
          <div className="absolute top-0 left-0 right-0 bg-blue-50 text-blue-800 text-xs px-4 py-2 border-b border-blue-100 flex items-center justify-between animate-fade-in">
            <span className="font-semibold flex items-center gap-1">
              <svg className="h-4.5 w-4.5 text-blue-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Hasil Pindai Kemasan Otomatis terisi!
            </span>
            <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold uppercase">OCR</span>
          </div>
        )}

        <h3 className={`text-base font-bold text-gray-900 mb-5 ${isScannedFill ? "mt-4" : ""}`}>
          {initialData?.id ? "Edit Detail Obat" : "Masukkan Detail Obat"}
        </h3>

        {error && (
          <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl mb-4 border border-red-100 flex items-center gap-2">
            <svg className="h-4.5 w-4.5 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nama Obat */}
          <div>
            <label htmlFor="drug-name" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Nama Obat <span className="text-red-500">*</span>
            </label>
            <input
              id="drug-name"
              type="text"
              className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm text-gray-900 transition-all duration-150 outline-none"
              placeholder="Contoh: Paracetamol 500mg"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Grid Dua Kolom untuk Expiry & Kategori */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Tanggal Kedaluwarsa */}
            <div>
              <label htmlFor="expiry-date" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Tanggal Kedaluwarsa <span className="text-red-500">*</span>
              </label>
              <input
                id="expiry-date"
                type="date"
                className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm text-gray-900 transition-all duration-150 outline-none"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
              />
            </div>

            {/* Kategori Obat */}
            <div>
              <label htmlFor="category" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Kategori Obat
              </label>
              <select
                id="category"
                className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm text-gray-900 transition-all duration-150 outline-none appearance-none"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`,
                  backgroundPosition: "right 1rem center",
                  backgroundSize: "1.25rem",
                  backgroundRepeat: "no-repeat",
                }}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dosis / Catatan */}
          <div>
            <label htmlFor="notes" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Aturan Minum / Catatan Tambahan (Opsional)
            </label>
            <textarea
              id="notes"
              className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-2.5 text-sm text-gray-900 transition-all duration-150 outline-none resize-none h-20"
              placeholder="Contoh: 3x sehari setelah makan"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {/* Tombol Simpan & Batal */}
          <div className="flex gap-3 pt-2">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl transition-all duration-150 cursor-pointer text-center text-sm"
              >
                Batal
              </button>
            )}
            <button
              type="submit"
              className="flex-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md shadow-blue-200 transition-all duration-150 cursor-pointer text-center text-sm"
            >
              {initialData?.id ? "Simpan Perubahan" : "Tambahkan ke Kotak Obat"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

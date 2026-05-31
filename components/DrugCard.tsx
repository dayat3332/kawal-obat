"use client";

import React from "react";

export interface Drug {
  id: string;
  name: string;
  expiryDate: string;
  category: string;
  notes: string;
}

interface DrugCardProps {
  drug: Drug;
  onDelete: (id: string) => void;
  onEdit?: (drug: Drug) => void;
}

export default function DrugCard({ drug, onDelete, onEdit }: DrugCardProps) {
  // Hitung selisih bulan/hari untuk menentukan status kedaluwarsa
  const getExpiryStatus = (dateStr: string) => {
    const expiryDate = new Date(dateStr);
    const currentDate = new Date();
    
    // Set hours to 0 to compare dates accurately
    expiryDate.setHours(0, 0, 0, 0);
    currentDate.setHours(0, 0, 0, 0);

    const timeDiff = expiryDate.getTime() - currentDate.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    if (daysDiff <= 0) {
      return {
        label: "Kedaluwarsa / Jangan Digunakan",
        bgClass: "bg-red-100 text-red-700",
        borderClass: "border-l-red-400",
        message: "Segera buang dengan aman!",
      };
    } else if (daysDiff < 180) {
      // Kurang dari 6 bulan (180 hari)
      const months = Math.floor(daysDiff / 30);
      const remainingDays = daysDiff % 30;
      let durationText = "";
      if (months > 0) {
        durationText = `${months} bulan ${remainingDays} hari`;
      } else {
        durationText = `${remainingDays} hari`;
      }
      return {
        label: "Perlu Perhatian (< 6 bulan)",
        bgClass: "bg-yellow-100 text-yellow-700",
        borderClass: "border-l-yellow-400",
        message: `Kedaluwarsa dalam ${durationText}`,
      };
    } else {
      // Masih lama / aman
      const years = Math.floor(daysDiff / 365);
      const remainingMonths = Math.floor((daysDiff % 365) / 30);
      let durationText = "";
      if (years > 0) {
        durationText = `${years} tahun ${remainingMonths} bulan`;
      } else {
        durationText = `${remainingMonths} bulan`;
      }
      return {
        label: "Masih Lama / Aman",
        bgClass: "bg-green-100 text-green-700",
        borderClass: "border-l-green-400",
        message: `Aman digunakan (${durationText} tersisa)`,
      };
    }
  };

  const status = getExpiryStatus(drug.expiryDate);

  // Format tanggal Indonesia (contoh: 24 Agustus 2026)
  const formatIndonesianDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border-y border-r border-gray-100 border-l-4 ${status.borderClass} p-5 flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:scale-[1.01]`}
    >
      <div>
        {/* Category & Action Buttons */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full uppercase">
            {drug.category || "Umum"}
          </span>
          <div className="flex items-center gap-1.5">
            {onEdit && (
              <button
                onClick={() => onEdit(drug)}
                type="button"
                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                title="Edit Obat"
              >
                <svg
                  className="h-4.5 w-4.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
            )}
            <button
              onClick={() => onDelete(drug.id)}
              type="button"
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
              title="Hapus Obat"
            >
              <svg
                className="h-4.5 w-4.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Drug Name (Bold) */}
        <h4 className="text-lg font-bold text-gray-900 leading-snug line-clamp-1 mb-1" title={drug.name}>
          {drug.name}
        </h4>

        {/* Expiry Date */}
        <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-3">
          <svg
            className="h-4 w-4 text-gray-400 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>Kedaluwarsa: <strong className="text-gray-700">{formatIndonesianDate(drug.expiryDate)}</strong></span>
        </div>

        {/* Notes (Instructions) */}
        {drug.notes && (
          <p className="text-xs text-gray-600 bg-gray-50/80 border border-gray-100 p-2 rounded-lg line-clamp-2 leading-relaxed mb-4">
            {drug.notes}
          </p>
        )}
      </div>

      {/* Pastel Status Indicator Badge */}
      <div className="mt-auto">
        <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${status.bgClass} mb-1 shadow-sm`}>
          <span className="h-1.5 w-1.5 rounded-full currentColor opacity-75"></span>
          {status.label}
        </div>
        <p className="text-[11px] font-medium text-gray-400 pl-1">{status.message}</p>
      </div>
    </div>
  );
}

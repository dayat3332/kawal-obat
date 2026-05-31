"use client";

import React from "react";

interface HeaderProps {
  total: number;
  amanCount: number;
  perhatianCount: number;
  kedaluwarsaCount: number;
}

export default function Header({
  total,
  amanCount,
  perhatianCount,
  kedaluwarsaCount,
}: HeaderProps) {
  return (
    <header className="w-full max-w-4xl mx-auto mb-8 px-4">
      {/* Brand Navbar */}
      <div className="flex items-center justify-between py-6 border-b border-gray-200/80">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Kawal<span className="text-blue-600">Obat</span>
            </h1>
            <p className="text-xs font-medium text-gray-500">
              Sistem Manajemen P3K & Pelacak Kedaluwarsa
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
          <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
          <span className="text-xs font-medium text-blue-700">Kotak P3K Aktif</span>
        </div>
      </div>

      {/* Statistics Dashboard Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {/* Total Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between transition-all duration-200 hover:shadow-md">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Obat</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold text-gray-900">{total}</span>
            <span className="text-xs font-medium text-gray-400">item</span>
          </div>
        </div>

        {/* Aman Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 border-l-4 border-l-green-500 flex flex-col justify-between transition-all duration-200 hover:shadow-md">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Aman</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold text-green-600">{amanCount}</span>
            <span className="text-xs font-medium text-green-700 px-2 py-0.5 rounded bg-green-50">
              &gt; 6 bln
            </span>
          </div>
        </div>

        {/* Perlu Perhatian Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 border-l-4 border-l-yellow-500 flex flex-col justify-between transition-all duration-200 hover:shadow-md">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Perhatian</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold text-yellow-600">{perhatianCount}</span>
            <span className="text-xs font-medium text-yellow-700 px-2 py-0.5 rounded bg-yellow-50">
              &lt; 6 bln
            </span>
          </div>
        </div>

        {/* Kedaluwarsa Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 border-l-4 border-l-red-500 flex flex-col justify-between transition-all duration-200 hover:shadow-md">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Kedaluwarsa</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold text-red-600">{kedaluwarsaCount}</span>
            <span className="text-xs font-medium text-red-700 px-2 py-0.5 rounded bg-red-50">
              Expired
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

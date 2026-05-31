import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse, NextRequest } from "next/server"; 

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) { 
  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: "Gambar tidak ditemukan" }, { status: 400 });
    }

    // Bersihkan prefix data URL (misal: data:image/jpeg;base64,...) jika ada
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      generationConfig: {
        temperature: 0.0,
        topK: 1,
        topP: 0.1,
      }
    });

    const currentDateStr = new Date().toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

   const prompt = `Kamu adalah sistem ekstraksi teks (OCR) medis untuk kemasan obat. 
    Analisis gambar kemasan obat ini dengan sangat teliti untuk mengekstrak informasi obat.
    Hari ini adalah tanggal: ${currentDateStr}. Gunakan tanggal hari ini sebagai referensi waktu/tahun jika tanggal kedaluwarsa di kemasan hanya berupa potongan bulan dan tahun (misal: "12-28" berarti Desember 2028, bukan tahun saat ini).

    LANGKAH ANALISIS:
    1. Cari Nama Obat: Cari teks dengan huruf paling besar atau dicetak tebal. Biasanya berupa nama merek (seperti LODECON FORTE, ZULTROP, Panadol, dll.). JANGAN menggunakan nama bahan aktif (seperti Paracetamol) sebagai nama obat utama jika ada nama merek yang jelas.
    2. Cari Tanggal Kedaluwarsa (Expiry Date / ED / EXP): Cari teks atau angka yang mengikuti kata kunci EXP, ED, Kedaluwarsa, Expiry, Best Before, dll. 
       - Tanggal kedaluwarsa biasanya berformat seperti: EXP 12/28, EXP.DATE: 12 2027, ED 15-08-2026, atau di-emboss pada ujung strip/kemasan.
       - Sangat penting: Kamu harus selalu menghasilkan format YYYY-MM-DD. Jika hanya ada Bulan dan Tahun (misal: 12-28, 12/2028), ubah ke tanggal terakhir dari bulan tersebut (misal: 2028-12-31). Jika ada tanggal lengkap (misal 15-08-2026), ubah ke format standar (2026-08-15).
       - Jika benar-benar tidak ada petunjuk tanggal kedaluwarsa sama sekali pada gambar, isi dengan "Tidak Ditemukan".
    3. Tentukan Kategori Obat: Pilih salah satu kategori berikut yang paling sesuai: Pereda Nyeri / Antibiotik / Obat Maag / Sakit Kepala / Obat Batuk & Pilek / Vitamin & Suplemen / Obat Luka / P3K / Lainnya.
    4. Cari Aturan Minum / Catatan: Salin aturan pakai, dosis, atau informasi penting lainnya jika tertera di kemasan. Jika tidak ada, isi dengan "Tidak Ditemukan".

    KEMBALIKAN HANYA FORMAT JSON BERIKUT TANPA TAMBAHAN APAPUN:
    {
      "name": "[Nama Merek Obat]",
      "expiryDate": "[YYYY-MM-DD atau 'Tidak Ditemukan']",
      "category": "[Kategori Obat]",
      "notes": "[Aturan minum atau catatan penting lainnya]"
    }`;

    const imageParts = [
      {
        inlineData: {
          data: base64Data,
          mimeType: "image/jpeg",
        },
      },
    ];

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();
    
    const cleanJson = text.replace(/```json|```/g, "").trim();
    console.log("Gemini Output:", cleanJson);

    return NextResponse.json(JSON.parse(cleanJson));
  } catch (error) {
    console.error("Error Gemini API:", error);
    return NextResponse.json({ error: "Gagal memproses gambar" }, { status: 500 });
  }
}
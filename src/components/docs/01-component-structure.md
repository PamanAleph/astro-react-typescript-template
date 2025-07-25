# Struktur Komponen

Komponen adalah blok bangunan inti dari aplikasi ini. Struktur yang terorganisir dengan baik sangat penting untuk penggunaan kembali, pemeliharaan, dan skalabilitas.

## Klasifikasi Komponen

Komponen dalam proyek ini diklasifikasikan ke dalam tiga kategori utama yang terletak di dalam `src/components`:

1.  **`content/`**: Komponen yang spesifik untuk fitur atau halaman tertentu. Komponen ini biasanya lebih kompleks dan menyusun komponen `shared` untuk membangun bagian-bagian dari UI. Contoh: `UserProfileCard`, `ProductDetailView`.

2.  **`shared/`**: Komponen UI generik dan dapat digunakan kembali di seluruh aplikasi. Komponen ini harus "bodoh" (tidak memiliki logika bisnis) dan dapat ditata gayanya melalui props. Contoh: `Button`, `Input`, `Modal`.

3.  **`layout/` (di `src/layout`)**: Komponen layout tingkat tinggi Astro yang mendefinisikan struktur halaman. Contoh: `MainLayout.astro`.

## Struktur Internal Komponen Bersama (Shared Component)

Setiap komponen di dalam `src/components/shared/` harus mengikuti struktur direktori berikut untuk menjaga konsistensi:

```text
src/components/shared/
└── components/
    └── Input/
        ├── Input.tsx           # Logika dan JSX komponen
        ├── index.ts            # Mengekspor komponen dan tipe terkait
        └── types.ts            # Definisi tipe dan antarmuka untuk komponen
```

-   **`Input.tsx`**: File utama yang berisi implementasi komponen React.
-   **`index.ts`**: Titik masuk untuk komponen, mengekspor komponen utama dan tipe apa pun yang relevan.
-   **`types.ts`**: Berisi semua definisi `interface` dan `type` yang spesifik untuk komponen tersebut.

## Membuat Komponen Baru

Saat membuat komponen `shared` baru, ikuti langkah-langkah berikut:

1.  Buat direktori baru dengan nama `PascalCase` di dalam `src/components/shared/components/`.
2.  Buat file `ComponentName.tsx`, `index.ts`, dan `types.ts` di dalam direktori baru.
3.  Terapkan komponen, pastikan untuk mengikuti standar pengkodean.
4.  Ekspor komponen dan tipenya dari `index.ts`.
5.  (Opsional) Tambahkan file cerita Storybook jika proyek menggunakan Storybook.
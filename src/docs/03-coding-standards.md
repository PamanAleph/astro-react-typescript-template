# Standar Pengkodean

Untuk menjaga konsistensi dan kualitas kode, semua kontributor diharapkan untuk mengikuti standar pengkodean yang diuraikan di bawah ini.

## Konvensi Penamaan

Konvensi penamaan yang jelas sangat penting untuk keterbacaan dan pemeliharaan kode.

-   **Komponen (React & Astro)**: Gunakan `PascalCase`. Nama file harus cocok dengan nama komponen. Contoh: `InputForm.tsx`, `ProductCard.astro`.
-   **File & Direktori**: Gunakan `kebab-case` untuk semua file dan direktori lain (kecuali komponen). Contoh: `api-client.ts`, `auth-hooks`.
-   **Variabel & Fungsi**: Gunakan `camelCase`. Contoh: `const userProfile`, `function getUserData()`.
-   **Tipe & Antarmuka (TypeScript)**: Gunakan `PascalCase`. Contoh: `interface User`, `type ApiResponse`.
-   **Konstanta**: Gunakan `UPPER_SNAKE_CASE`. Contoh: `const API_BASE_URL = '...'`.

## Pemformatan Kode

-   **Formatter**: Proyek ini dikonfigurasi untuk menggunakan [Prettier](https://prettier.io/). Pastikan untuk mengonfigurasi editor Anda untuk memformat saat menyimpan.
-   **Panjang Baris**: Usahakan agar panjang baris tidak melebihi 120 karakter.
-   **Indentasi**: Gunakan 4 spasi untuk indentasi.

## TypeScript

-   **Gunakan Tipe yang Ketat**: Hindari penggunaan `any` sebisa mungkin. Manfaatkan tipe utilitas TypeScript untuk membuat tipe yang lebih deskriptif.
-   **Antarmuka vs. Tipe**: Gunakan `interface` untuk mendefinisikan bentuk objek dan `type` untuk tipe data yang lebih kompleks (union, intersection, dll.).
-   **Tipe Eksplisit**: Selalu tambahkan tipe eksplisit untuk parameter fungsi dan nilai kembalian untuk meningkatkan kejelasan.

## Komponen React

-   **Komponen Fungsional**: Selalu gunakan komponen fungsional dengan Hooks.
-   **Destructuring Props**: Lakukan destructuring pada props untuk kejelasan.
-   **Ekspor Default**: Gunakan ekspor default untuk komponen.

```tsx
// Buruk
import React from 'react';

export const MyComponent = (props) => {
  return <div>{props.message}</div>;
};

// Baik
import type { FC } from 'react';

interface MyComponentProps {
  message: string;
}

const MyComponent: FC<MyComponentProps> = ({ message }) => {
  return <div>{message}</div>;
};

export default MyComponent;
```

## Komentar

-   Tulis komentar hanya jika diperlukan untuk menjelaskan logika yang kompleks atau "mengapa" di balik kode, bukan "apa" yang dilakukan kode.
-   Gunakan JSDoc untuk mendokumentasikan fungsi dan komponen penting.
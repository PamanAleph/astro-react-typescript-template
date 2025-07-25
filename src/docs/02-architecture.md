# Arsitektur Perangkat Lunak

Arsitektur proyek ini dirancang untuk menjadi modular, dapat diskalakan, dan mudah dipelihara. Ini mengadopsi pendekatan yang terinspirasi oleh **Domain-Driven Design (DDD)** dan **arsitektur berbasis fitur**, di mana logika yang terkait dikelompokkan bersama.

## Diagram Arsitektur Tingkat Tinggi

Diagram berikut mengilustrasikan bagaimana berbagai bagian dari aplikasi berinteraksi satu sama lain, dari permintaan pengguna hingga respons.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant AstroServer as Astro Server (SSR)
    participant APIRoutes as API Routes
    participant ReactComponents as React Components
    participant ZodSchemas as Zod Schemas

    User->>Browser: Mengunjungi halaman
    Browser->>AstroServer: GET Request untuk halaman
    AstroServer->>ReactComponents: Merender komponen UI
    ReactComponents-->>AstroServer: HTML siap
    AstroServer-->>Browser: Mengirimkan halaman HTML
    Browser-->>User: Menampilkan halaman

    User->>ReactComponents: Berinteraksi dengan UI (mis. submit form)
    ReactComponents->>APIRoutes: Fetch Request (POST, PUT, DELETE)
    APIRoutes->>ZodSchemas: Memvalidasi data request
    ZodSchemas-->>APIRoutes: Hasil Validasi
    alt Data Valid
        APIRoutes->>APIRoutes: Memproses logika bisnis
        APIRoutes-->>ReactComponents: Mengembalikan respons JSON (Sukses)
    else Data Tidak Valid
        APIRoutes-->>ReactComponents: Mengembalikan respons JSON (Error)
    end
    ReactComponents->>ReactComponents: Memperbarui state UI berdasarkan respons
```

## Komponen Arsitektur

-   **Astro Server**: Bertanggung jawab untuk Server-Side Rendering (SSR) halaman `.astro`. Ini merakit komponen UI dan mengirimkan HTML statis ke browser untuk pemuatan awal yang cepat.
-   **React Components**: Komponen interaktif yang ditulis dalam React. Mereka dapat di-render di server oleh Astro atau di-hidrasi di sisi klien untuk fungsionalitas dinamis.
-   **API Routes**: Endpoint backend yang dibuat menggunakan file-based routing Astro di `src/pages/api`. Mereka menangani logika bisnis, berinteraksi dengan database atau layanan eksternal, dan mengembalikan data dalam format JSON.
-   **Zod Schemas**: Digunakan untuk memvalidasi payload yang masuk di API Routes dan untuk validasi form di sisi klien, memastikan integritas data di seluruh aplikasi.
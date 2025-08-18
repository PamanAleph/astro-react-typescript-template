# Astro Vue TypeScript Starter Template

Selamat datang di starter template komprehensif yang dibangun dengan Astro, Vue 3, TypeScript, Zod, dan Tailwind CSS. Proyek ini dirancang untuk menyediakan fondasi yang kuat, dapat diskalakan, dan mudah dipelihara untuk membangun aplikasi web modern dengan rendering sisi server (SSR).

Template ini menerapkan praktik terbaik seperti arsitektur berbasis fitur, pemisahan concerns, dan validasi skema yang ketat untuk memastikan kualitas kode dan developer experience yang luar biasa.

## 🚀 Fitur Utama

- **Framework Astro**: Memanfaatkan keunggulan Astro untuk performa situs yang cepat.
- **Vue 3 Integration**: Menggunakan Vue 3 dengan Composition API untuk membangun komponen UI yang reaktif dan modern.
- **TypeScript**: Menjamin type safety di seluruh basis kode.
- **Tailwind CSS**: Utilitas CSS untuk styling yang cepat dan konsisten.
- **Zod Validation**: Validasi skema yang andal untuk data API dan form.
- **Server-Side Rendering (SSR)**: Dikonfigurasi untuk SSR (`output: 'server'`) untuk SEO yang lebih baik dan performa rendering yang cepat.
- **API Routes**: Struktur yang jelas untuk membuat endpoint API RESTful.
- **Struktur Proyek Terorganisir**: Desain modular dan dapat diskalakan yang terinspirasi dari Domain-Driven Design (DDD).

## 🛠️ Tumpukan Teknologi

- **Framework**: [Astro](https://astro.build/)
- **UI Library**: [Vue 3](https://vuejs.org/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Validasi Skema**: [Zod](https://zod.dev/)
- **Package Manager**: [npm](https://www.npmjs.com/)

## 🏛️ Arsitektur Proyek

Struktur proyek ini dirancang untuk skalabilitas dan pemeliharaan. Ini memisahkan concerns ke dalam lapisan yang berbeda, membuatnya lebih mudah untuk mengelola dan mengembangkan aplikasi.

```mermaid
graph TD
    A[User] --> B(Browser);
    B --> C{Astro Frontend};
    C --> D[Vue Components];
    C --> E[API Routes];
    E --> F{Zod Schema};
    E --> G[Database/Service];

    subgraph "Client-Side"
        B
    end

    subgraph "Server-Side (Astro)"
        C
        D
        E
        F
        G
    end

    style C fill:#f9f,stroke:#333,stroke-width:2px
    style D fill:#bbf,stroke:#333,stroke-width:2px
    style E fill:#bfb,stroke:#333,stroke-width:2px
```

### Struktur Direktori Utama

```text
/
├── public/                 # Aset statis (favicon, gambar)
├── src/
│   ├── components/         # Komponen UI (Vue & Astro)
│   │   ├── content/        # Komponen spesifik untuk fitur atau halaman
│   │   ├── shared/         # Komponen, composables, tipe yang dapat digunakan kembali
│   │   └── docs/           # Dokumentasi untuk komponen
│   ├── composables/        # Vue composables untuk logika yang dapat digunakan kembali
│   ├── constant/           # Konstanta aplikasi (mis. endpoint API)
│   ├── layout/             # Komponen layout Astro
│   ├── pages/              # Halaman dan API routes
│   │   ├── api/            # Endpoint API
│   │   └── index.astro     # Halaman utama
│   ├── styles/             # Style global
│   ├── utils/              # Fungsi utilitas
│   └── docs/               # Dokumentasi proyek tingkat tinggi
├── astro.config.mjs        # Konfigurasi Astro
├── package.json            # Dependensi dan skrip proyek
└── tsconfig.json           # Konfigurasi TypeScript
```

Untuk detail lebih lanjut tentang arsitektur dan standar pengkodean, silakan merujuk ke direktori `src/docs`.

## 🧞 Perintah

Semua perintah dijalankan dari root proyek di terminal:

| Command           | Aksi                                            |
| :---------------- | :---------------------------------------------- |
| `npm install`     | Menginstal dependensi                           |
| `npm run dev`     | Memulai server pengembangan di `localhost:4321` |
| `npm run build`   | Membangun situs produksi Anda ke `./dist/`      |
| `npm run preview` | Melihat pratinjau build Anda secara lokal       |

## ✅ Memulai

### Cara 1: Menggunakan Initializer (Direkomendasikan)

```sh
# Buat proyek baru dengan nama yang Anda inginkan
npm create @pamanaleph/astro@latest my-awesome-project

# Masuk ke direktori proyek
cd my-awesome-project

# Jalankan server pengembangan
npm run dev
```

### Cara 2: Menggunakan Astro Official CLI

```sh
# Buat proyek baru menggunakan template terbaru
npm create astro@latest my-project -- --template github:PamanAleph/astro-vue-typescript-template

# Masuk ke direktori proyek
cd my-project

# Instal dependensi
npm install

# Jalankan server pengembangan
npm run dev
```

### Cara 3: Clone Manual

1.  **Clone repositori ini:**

    ```sh
    git clone https://github.com/PamanAleph/astro-vue-typescript-template.git
    cd astro-vue-typescript-template
    ```

2.  **Instal dependensi:**

    ```sh
    npm install
    ```

3.  **Jalankan server pengembangan:**

    ```sh
    npm run dev
    ```

Aplikasi Anda sekarang akan berjalan di [http://localhost:4321](http://localhost:4321).

### Opsi Tambahan untuk Initializer

```sh
# Gunakan tag/branch/commit tertentu
npm create @pamanaleph/astro@latest my-project -- --ref v0.1.0

# Skip instalasi dependensi otomatis
npm create @pamanaleph/astro@latest my-project -- --no-install
```

## 🤝 Contributing

Ingin berkontribusi pada template ini? Kami sangat menghargai kontribusi Anda!

### Untuk Contributors

Jika Anda ingin berkontribusi pada pengembangan template ini:

1. **Baca panduan kontribusi**: Lihat [CONTRIBUTING.md](./CONTRIBUTING.md) untuk setup development environment
2. **Fork repository**: Fork repository ini ke akun GitHub Anda
3. **Setup development**: Ikuti instruksi di CONTRIBUTING.md untuk setup tools development
4. **Buat perubahan**: Implementasikan fitur atau perbaikan
5. **Submit PR**: Buat Pull Request dengan deskripsi yang jelas

### Development Tools

Template ini menggunakan berbagai development tools yang tidak disertakan dalam npm package:

- ESLint & Prettier untuk code quality
- Husky untuk pre-commit hooks
- Semantic Release untuk automated versioning
- GitHub Actions untuk CI/CD
- Comprehensive documentation di folder `docs/`

Semua tools ini ter-setup otomatis saat Anda clone repository dan menjalankan `npm install`.

## 📚 Pelajari Lebih Lanjut

- [Dokumentasi Astro](https://docs.astro.build)
- [Dokumentasi Vue 3](https://vuejs.org/guide/)
- [Dokumentasi Tailwind CSS](https://tailwindcss.com/docs)
- [Dokumentasi Zod](https://zod.dev/)

## 📄 License

MIT License - lihat file [LICENSE](./LICENSE) untuk detail.

## 🙏 Acknowledgments

Terima kasih kepada semua contributor dan komunitas open source yang membuat template ini mungkin.

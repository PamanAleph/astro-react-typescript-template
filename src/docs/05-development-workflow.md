# Development Workflow

Panduan ini menjelaskan alur kerja pengembangan yang direkomendasikan untuk proyek ini, termasuk penggunaan ESLint, Prettier, dan praktik terbaik lainnya.

## Setup Awal untuk Developer Baru

### 1. Clone dan Install Dependencies

```bash
git clone <repository-url>
cd astro-react-typescript
npm install
```

### 2. Install VS Code Extensions (Direkomendasikan)

Setelah membuka proyek di VS Code, Anda akan diminta untuk menginstal ekstensi yang direkomendasikan:

- **Astro**: Dukungan syntax highlighting dan IntelliSense untuk file .astro
- **ESLint**: Linting real-time dan auto-fix
- **Prettier**: Code formatting otomatis
- **Tailwind CSS IntelliSense**: Autocomplete untuk class Tailwind

### 3. Konfigurasi Editor

File `.vscode/settings.json` sudah dikonfigurasi untuk:

- Auto-fix ESLint saat save
- Format dengan Prettier saat save
- Validasi ESLint untuk semua file type yang didukung

## Alur Kerja Harian

### 1. Sebelum Mulai Coding

```bash
# Pastikan dependencies up-to-date
npm install

# Jalankan development server
npm run dev

# Di terminal terpisah, cek status kode
npm run code:check
```

### 2. Selama Development

#### Menulis Kode Baru

1. **Ikuti Naming Conventions**:
   - Komponen: `PascalCase` (contoh: `InputForm.tsx`, `UserCard.astro`)
   - File lain: `kebab-case` (contoh: `api-client.ts`, `user-utils.ts`)
   - Variabel/fungsi: `camelCase`
   - Konstanta: `UPPER_SNAKE_CASE`

2. **Gunakan TypeScript dengan Ketat**:

   ```typescript
   // ✅ Baik - Explicit types
   const getUserData = async (id: string): Promise<User> => {
     // implementation
   };

   // ❌ Buruk - Implicit any
   const getUserData = async id => {
     // implementation
   };
   ```

3. **Validasi dengan Zod**:
   ```typescript
   // ✅ Selalu validasi input
   const result = userSchema.safeParse(inputData);
   if (!result.success) {
     return { error: result.error.message };
   }
   ```

#### Auto-fixing Issues

```bash
# Fix ESLint issues otomatis
npm run lint:fix

# Format kode dengan Prettier
npm run format

# Atau gabungan keduanya
npm run lint:fix && npm run format
```

### 3. Sebelum Commit

#### Checklist Pre-commit

```bash
# 1. Pastikan tidak ada ESLint errors
npm run lint:check

# 2. Pastikan formatting konsisten
npm run format:check

# 3. Pastikan build berhasil
npm run build

# 4. Test aplikasi
npm run dev # dan test manual di browser
```

#### Git Commit Best Practices

```bash
# Format commit message
git commit -m "feat: add user authentication component"
git commit -m "fix: resolve TypeScript error in API route"
git commit -m "docs: update component documentation"
git commit -m "refactor: improve error handling in forms"
```

## Mengatasi Issues Umum

### ESLint Errors yang Sering Muncul

#### 1. `@typescript-eslint/no-explicit-any`

```typescript
// ❌ Problem
const data: any = await fetch('/api/data');

// ✅ Solution
interface ApiResponse {
  success: boolean;
  data: User[];
}
const data: ApiResponse = await fetch('/api/data').then(r => r.json());
```

#### 2. `@typescript-eslint/explicit-function-return-type`

```typescript
// ❌ Problem
const MyComponent = ({ title }) => {
  return <h1>{title}</h1>;
}

// ✅ Solution
interface Props {
  title: string;
}
const MyComponent: FC<Props> = ({ title }) => {
  return <h1>{title}</h1>;
}
```

#### 3. `curly` - Missing braces

```typescript
// ❌ Problem
if (condition) return;

// ✅ Solution
if (condition) {
  return;
}
```

### Performance Tips

#### 1. ESLint Performance

```bash
# Jika ESLint lambat, jalankan hanya pada file yang berubah
npx eslint src/components/MyComponent.tsx

# Atau gunakan cache
npx eslint --cache .
```

#### 2. Development Server

```bash
# Jika dev server lambat, restart
Ctrl+C
npm run dev
```

## Struktur Pengembangan Fitur Baru

### 1. Membuat Komponen Baru

```bash
# 1. Buat direktori komponen
mkdir src/components/shared/components/NewComponent

# 2. Buat file-file yang diperlukan
touch src/components/shared/components/NewComponent/NewComponent.tsx
touch src/components/shared/components/NewComponent/index.ts
touch src/components/shared/components/NewComponent/types.ts
```

### 2. Template Komponen

```typescript
// NewComponent.tsx
import type { FC } from 'react';
import type { NewComponentProps } from './types';

const NewComponent: FC<NewComponentProps> = ({
  // destructure props here
}) => {
  return (
    <div className="">
      {/* component JSX */}
    </div>
  );
};

export default NewComponent;
```

```typescript
// types.ts
export interface NewComponentProps {
  // define props interface
}
```

```typescript
// index.ts
export { default } from './NewComponent';
export type { NewComponentProps } from './types';
```

### 3. Membuat API Route Baru

```typescript
// src/pages/api/new-endpoint.ts
import type { APIRoute } from 'astro';
import { z } from 'zod';

// Define schema
const requestSchema = z.object({
  // define request schema
});

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const validatedData = requestSchema.parse(body);

    // Process request

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Invalid request' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const prerender = false;
```

## Monitoring dan Debugging

### 1. ESLint Output Analysis

```bash
# Lihat summary issues
npm run lint | grep "✖"

# Lihat detail specific file
npx eslint src/path/to/file.ts
```

### 2. Build Analysis

```bash
# Check build size
npm run build
# Output akan menunjukkan ukuran bundle
```

### 3. Development Debugging

```typescript
// Gunakan console.log dengan eslint-disable untuk debugging sementara
// eslint-disable-next-line no-console
console.log('Debug info:', data);
```

## Resources dan Referensi

- [Astro Documentation](https://docs.astro.build)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [Prettier Configuration](https://prettier.io/docs/en/configuration.html)
- [Zod Documentation](https://zod.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

Dengan mengikuti alur kerja ini, Anda akan dapat mengembangkan fitur dengan kualitas tinggi, konsisten, dan mudah dipelihara.

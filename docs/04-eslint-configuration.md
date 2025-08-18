# ESLint Configuration - Strict Mode

Proyek ini dikonfigurasi dengan ESLint yang sangat ketat untuk memastikan kualitas kode yang tinggi, konsistensi, dan praktik terbaik di seluruh basis kode.

## Konfigurasi ESLint

ESLint dikonfigurasi menggunakan format flat config (`eslint.config.js`) dengan aturan yang sangat ketat yang mencakup:

### Plugin dan Parser yang Digunakan

- **eslint-plugin-astro**: Aturan khusus untuk file `.astro`
- **@typescript-eslint/eslint-plugin**: Aturan TypeScript yang ketat
- **eslint-plugin-jsx-a11y**: Aturan aksesibilitas untuk JSX
- **@typescript-eslint/parser**: Parser untuk TypeScript

### Kategori Aturan Ketat

#### 1. TypeScript Strict Rules

```javascript
'@typescript-eslint/no-unused-vars': 'error',           // Tidak boleh ada variabel yang tidak digunakan
'@typescript-eslint/no-explicit-any': 'error',          // Tidak boleh menggunakan 'any' type
'@typescript-eslint/explicit-function-return-type': 'warn', // Harus mendeklarasikan return type
'@typescript-eslint/no-non-null-assertion': 'error',    // Tidak boleh menggunakan '!' assertion
'@typescript-eslint/no-var-requires': 'error',          // Tidak boleh menggunakan require()
'@typescript-eslint/prefer-as-const': 'error',          // Gunakan 'as const' untuk literal
'@typescript-eslint/no-inferrable-types': 'error',      // Tidak perlu type annotation yang obvious
```

#### 2. General Strict Rules

```javascript
'no-console': 'warn',                    // Warning untuk console.log
'no-debugger': 'error',                  // Error untuk debugger statement
'no-var': 'error',                       // Gunakan let/const, bukan var
'prefer-const': 'error',                 // Gunakan const jika variabel tidak berubah
'eqeqeq': ['error', 'always'],          // Selalu gunakan === dan !==
'curly': ['error', 'all'],              // Selalu gunakan curly braces
```

#### 3. Accessibility (A11Y) Rules

Semua aturan aksesibilitas diaktifkan untuk memastikan aplikasi dapat diakses oleh semua pengguna.

#### 4. Astro-Specific Rules

```javascript
'astro/no-conflict-set-directives': 'error',     // Tidak boleh ada konflik directive
'astro/no-unused-define-vars-in-style': 'error', // Tidak boleh ada variabel CSS yang tidak digunakan
'astro/no-set-html-directive': 'error',          // Tidak boleh menggunakan set:html
'astro/prefer-class-list-directive': 'error',    // Gunakan class:list directive
```

## Perintah ESLint

Proyek ini menyediakan tiga perintah ESLint:

```bash
# Menjalankan linting pada seluruh proyek
npm run lint

# Menjalankan linting dan memperbaiki masalah yang bisa diperbaiki otomatis
npm run lint:fix

# Menjalankan linting dengan zero tolerance (tidak boleh ada warning)
npm run lint:check
```

## Mengatasi Error ESLint Umum

### 1. `@typescript-eslint/no-explicit-any`

**Masalah**: Menggunakan type `any`

```typescript
// ❌ Buruk
function handleData(data: any) {
  return data;
}

// ✅ Baik
function handleData(data: unknown) {
  if (typeof data === 'string') {
    return data.toUpperCase();
  }
  return data;
}

// ✅ Atau gunakan generic
function handleData<T>(data: T): T {
  return data;
}
```

### 2. `@typescript-eslint/explicit-function-return-type`

**Masalah**: Tidak mendeklarasikan return type

```typescript
// ❌ Buruk
const getUserName = (user) => {
  return user.name;
}

// ✅ Baik
const getUserName = (user: User): string => {
  return user.name;
}

// ✅ Atau untuk React components
const MyComponent: FC<Props> = ({ title }) => {
  return <h1>{title}</h1>;
}
```

### 3. `curly`

**Masalah**: Tidak menggunakan curly braces

```typescript
// ❌ Buruk
if (condition) return;

// ✅ Baik
if (condition) {
  return;
}
```

### 4. `no-console`

**Masalah**: Menggunakan console.log

```typescript
// ❌ Buruk (dalam production code)
console.log('Debug info');

// ✅ Baik - gunakan proper logging atau hapus
// console.log('Debug info'); // Commented out

// ✅ Atau gunakan eslint-disable untuk debugging sementara
// eslint-disable-next-line no-console
console.log('Temporary debug');
```

## Mengabaikan Aturan ESLint (Gunakan dengan Hati-hati)

Jika Anda benar-benar perlu mengabaikan aturan ESLint, gunakan komentar:

```typescript
// Untuk satu baris
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const data: any = getExternalData();

// Untuk beberapa baris
/* eslint-disable @typescript-eslint/no-explicit-any */
const data1: any = getExternalData1();
const data2: any = getExternalData2();
/* eslint-enable @typescript-eslint/no-explicit-any */

// Untuk seluruh file (sangat tidak disarankan)
/* eslint-disable @typescript-eslint/no-explicit-any */
```

## Integrasi dengan Editor

### VS Code

Pastikan Anda menginstal ekstensi ESLint:

```json
{
  "recommendations": ["dbaeumer.vscode-eslint"]
}
```

Konfigurasi VS Code untuk auto-fix saat save:

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.validate": ["javascript", "javascriptreact", "typescript", "typescriptreact", "astro"]
}
```

## Filosofi Strict Linting

Konfigurasi ESLint yang ketat ini dirancang untuk:

1. **Mencegah Bug**: Menangkap kesalahan potensial sebelum runtime
2. **Konsistensi**: Memastikan semua developer mengikuti standar yang sama
3. **Maintainability**: Membuat kode lebih mudah dibaca dan dipelihara
4. **Accessibility**: Memastikan aplikasi dapat diakses oleh semua pengguna
5. **Performance**: Mencegah pola yang dapat menyebabkan masalah performa

Ingat: Aturan yang ketat mungkin terasa membatasi pada awalnya, tetapi akan menghasilkan kode yang lebih berkualitas dan mengurangi bug dalam jangka panjang.

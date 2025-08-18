# Contributing to Astro React TypeScript Template

Terima kasih atas minat Anda untuk berkontribusi! Dokumen ini menjelaskan cara setup development environment untuk berkontribusi pada template ini.

## 🛠️ Development Setup

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm atau yarn
- Git

### 1. Fork & Clone Repository

```bash
# Fork repository di GitHub, kemudian clone
git clone https://github.com/PamanAleph/astro-react-typescript-template.git
cd astro-react-typescript-template
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Development Tools

Setelah install dependencies, development tools akan otomatis ter-setup:

- **Husky**: Pre-commit hooks untuk code quality
- **ESLint**: Linting untuk JavaScript/TypeScript
- **Prettier**: Code formatting
- **Semantic Release**: Automated versioning

### 4. Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Code quality checks
npm run lint          # Check linting
npm run lint:fix      # Fix linting issues
npm run format        # Format code
npm run format:check  # Check formatting
npm run test          # Run all checks

# BOM check
npm run bom:check     # Check for Byte Order Mark
```

## 📁 Development vs Template Structure

### Files untuk Development (tidak masuk npm package):

- `.github/` - GitHub workflows dan templates
- `.husky/` - Git hooks
- `.vscode/` - VS Code settings
- `.editorconfig` - Editor configuration
- `.gitattributes` - Git attributes
- `.prettierrc` - Prettier configuration
- `.prettierignore` - Prettier ignore rules
- `.releaserc.json` - Semantic release config
- `eslint.config.js` - ESLint configuration
- `src/docs/` - Documentation untuk contributors
- `CHANGELOG.md` - Release changelog
- `CONTRIBUTING.md` - Contribution guide

### Files untuk Template (masuk npm package):

- `src/` - Source code template
- `public/` - Static assets
- `astro.config.mjs` - Astro configuration
- `tsconfig.json` - TypeScript configuration
- `README.md` - User documentation
- `.env.example` - Environment variables example
- `package.json` - Dependencies dan scripts

## 🔄 Development Workflow

### 1. Membuat Perubahan

```bash
# Buat branch baru
git checkout -b feature/your-feature-name

# Lakukan perubahan
# ...

# Test perubahan
npm run test

# Commit (akan trigger pre-commit hooks)
git add .
git commit -m "feat: add new feature"
```

### 2. Pre-commit Hooks

Setiap commit akan otomatis menjalankan:

- ESLint check
- Prettier formatting
- BOM check
- Type checking

### 3. Pull Request

```bash
# Push ke fork
git push origin feature/your-feature-name

# Buat Pull Request di GitHub
```

## 📝 Commit Convention

Gunakan [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: fix bug
docs: update documentation
style: formatting changes
refactor: code refactoring
test: add tests
chore: maintenance tasks
```

## 🧪 Testing

```bash
# Run all quality checks
npm run test

# Individual checks
npm run lint:check    # ESLint
npm run format:check  # Prettier
npm run bom:check     # BOM check
```

## 📦 Release Process

Release dilakukan otomatis menggunakan semantic-release:

1. Merge PR ke `master` branch
2. GitHub Actions akan menjalankan CI/CD
3. Semantic-release akan membuat release otomatis berdasarkan commit messages
4. Version bump dan changelog akan di-generate otomatis

## 🤝 Code Review

Semua perubahan harus melalui code review:

- Pastikan CI/CD checks pass
- Minimal 1 approval dari maintainer
- Resolve semua conversation
- Squash merge untuk clean history

## 📞 Bantuan

Jika ada pertanyaan:

1. Buka issue di GitHub
2. Diskusi di PR yang relevan
3. Contact maintainer

Terima kasih atas kontribusi Anda! 🎉

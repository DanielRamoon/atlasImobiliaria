# Atlas Imobiliária

Landing page + admin em Next.js, Clean Architecture e Postgres (Neon) — pronto para Vercel.

## 1. Banco (Neon, free)

1. Crie conta em [https://neon.tech](https://neon.tech)
2. Crie um projeto e copie a **connection string**
3. Na raiz do projeto:

```bash
cp .env.example .env.local
```

Cole a URL em `DATABASE_URL` no `.env.local`.

4. Crie a tabela e os imóveis iniciais:

```bash
npm run db:setup
```

## 2. Rodar local

```bash
npm install
npm run dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin) (senha: `atlas2026`)

## 3. Vercel

1. Conecte o repo na Vercel
2. Em **Settings → Environment Variables**, adicione:
   - `DATABASE_URL`
   - `ADMIN_PASSWORD` (opcional)
   - `BLOB_READ_WRITE_TOKEN` (opcional, upload de imagens em produção)
3. Deploy

## Persistência

- **Local sem `DATABASE_URL`:** `data/properties.json`
- **Com `DATABASE_URL` / Vercel:** Postgres (Neon)

Uploads de imagem no admin:
- **Local:** `public/uploads`
- **Vercel:** `BLOB_READ_WRITE_TOKEN` (Storage → Blob)

## Arquitetura

```
src/
  domain/
  application/
  infrastructure/
  presentation/
  components/
  app/
```

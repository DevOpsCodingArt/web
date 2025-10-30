# Web Monorepo

This repository contains multiple small web projects (backends and frontends) organized by folder. Each project can be developed and run independently.

## Structure

- Blog/
- Currency Converter/
- Email Verification/
- Gemini Ai/
- Multer Uploads/
- Prebuild Template for project/
- temp/
- tempp/
- temps/

Most projects have separate `backend/` and `frontend/` directories. See each project's own README or `package.json` for scripts.

## Getting started

- Open any project folder in your editor.
- Install dependencies (if Node/JS): `npm install`
- Run the app: check the `package.json` scripts (e.g., `npm run dev`, `npm start`).

## Notes

- A root `.gitignore` is provided to prevent committing node_modules, build artifacts, and environment files.
- Avoid committing secrets. Use `.env` files locally and keep a sanitized `.env.example` if needed.
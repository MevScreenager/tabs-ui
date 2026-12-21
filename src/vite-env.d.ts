/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  // остальные переменные...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
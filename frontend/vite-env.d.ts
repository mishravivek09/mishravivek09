/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RECAPTCHA_SITE_KEY: string;
  // add any other VITE_ variables you use
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
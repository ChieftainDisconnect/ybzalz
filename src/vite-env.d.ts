// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly DEV: boolean;
  readonly PROD: boolean;
  readonly MODE: string;
  readonly VITE_LAB_API?: string;
  readonly VITE_EXCHANGE_API_ORIGIN?: string;
  readonly VITE_INTEGRATION_MODE?: string;
  readonly VITE_NODE_ORIGIN?: string;
  readonly VITE_HUB_ORIGIN?: string;
  readonly VITE_EXCHANGE_ORIGIN?: string;
  readonly VITE_POOL_ORIGIN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

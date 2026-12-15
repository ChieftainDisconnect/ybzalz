// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

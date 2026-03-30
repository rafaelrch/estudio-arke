const BASE = "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos";

export function asset(path: string) {
  return `${BASE}/${path.replace(/^\//, "")}`;
}

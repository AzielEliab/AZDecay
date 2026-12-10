export interface Input {
  assetId: string;
  now: number;
  lastChecked: number;
  maxAge: number;
  copies: number;
  minCopies: number;
}
export type Preview = { ok: true; mode: 'preview'; result: Readonly<Record<string, unknown>> } | { ok: false; mode: 'preview'; reason: string };
export function preview(input: Input): Preview;

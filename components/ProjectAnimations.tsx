"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";

type AssetItem =
  | { type: "image"; src: string }
  | { type: "video"; src: string };

const projectAssets: Record<string, AssetItem[]> = {
  "koplai-ai": [
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-1.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-2.png" },
    { type: "video", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/motion.mp4" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-3.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-4.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-5.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-6.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-7.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-8.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-9.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-10.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-11.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-12.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-13.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-14.png" },
  ],
  codorna: [
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-1.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-2.png" },
    { type: "video", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/animacao.mp4" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-3.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-5.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-6.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-7.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-8.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-9.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-10.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-11.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/codorna/Prancheta-12.png" },
  ],
  beautydesk: [
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-1.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-2.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-3.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-4.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-5.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-6.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-7.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-8.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-9.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-10.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-11.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-12.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-13.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-14.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-15.png" },
  ],
  youh: [
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-5.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-9.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-10.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-11.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-12.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-14.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-18.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-19.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-20.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-21.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-23.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-24.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-25.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-26.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-28.png" },
    { type: "image", src: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/youh/Prancheta-29.png" },
  ],
};

// Repeating column pattern per row
const LAYOUT_PATTERN = [2, 1, 3, 2, 1, 3, 2, 1];

function gridClass(cols: number) {
  if (cols === 1) return "grid grid-cols-1";
  if (cols === 2) return "grid grid-cols-1 md:grid-cols-2";
  return "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3";
}

function aspectRatio(cols: number) {
  if (cols === 1) return "2/1";
  if (cols === 2) return "4/3";
  return "1/1";
}

export default function ProjectAnimations({ project }: { project: Project }) {
  const assets = projectAssets[project.slug];

  // Fallback gradient panels for projects without assets
  if (!assets?.length) {
    const bgMap = {
      primary: `linear-gradient(135deg, ${project.color} 0%, ${project.accent}33 100%)`,
      secondary: `linear-gradient(225deg, ${project.color} 0%, ${project.accent}22 100%)`,
      tertiary: `linear-gradient(45deg, ${project.accent}22 0%, ${project.color} 100%)`,
    };
    return (
      <div className="px-4 sm:px-6 pb-24">
        <div className="max-w-[1457px] mx-auto flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(["primary", "secondary"] as const).map((v, i) => (
              <motion.div
                key={v}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", bounce: 0.15, duration: 0.7, delay: i * 0.08 }}
                style={{ borderRadius: "12px", minHeight: "360px", background: bgMap[v] }}
              />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.7, delay: 0.14 }}
            style={{ borderRadius: "12px", minHeight: "400px", background: bgMap.tertiary }}
          />
        </div>
      </div>
    );
  }

  // Build rows from repeating layout pattern
  const rows: { items: AssetItem[]; cols: number }[] = [];
  let idx = 0;
  let pat = 0;
  while (idx < assets.length) {
    const cols = LAYOUT_PATTERN[pat % LAYOUT_PATTERN.length];
    const slice = assets.slice(idx, idx + cols);
    if (slice.length) rows.push({ items: slice, cols });
    idx += cols;
    pat++;
  }

  return (
    <div className="px-4 sm:px-6 pb-24">
      <div className="max-w-[1457px] mx-auto flex flex-col gap-4">
        {rows.map((row, ri) => (
          <div key={ri} className={gridClass(row.cols)} style={{ gap: "16px" }}>
            {row.items.map((asset, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", bounce: 0.12, duration: 0.65, delay: i * 0.07 }}
                className="relative overflow-hidden"
                style={{ borderRadius: "12px", aspectRatio: aspectRatio(row.cols) }}
              >
                {asset.type === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset.src}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                ) : (
                  <video
                    src={asset.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

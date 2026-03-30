"use client";

const logos = [
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-1.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-2.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-3.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-4.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-5.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-6.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-7.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-8.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-9.png",
  "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/clientes-logos/cliente-10.png",
];

export default function LogosStrip() {
  return (
    <section
      className="overflow-hidden py-10"
      style={{ background: "#fbf9f5" }}
    >
      <div className="max-w-[1457px] mx-auto px-4">
        <p
          className="text-[13px] uppercase mb-6 text-center"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            letterSpacing: "0.08em",
            color: "rgba(0,0,0,0.45)",
          }}
        >
          Marcas que confiam na Arke
        </p>
      </div>

      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #fbf9f5, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #fbf9f5, transparent)" }}
        />

        <div className="marquee-track">
          {[...logos, ...logos].map((src, i) => (
            <div
              key={i}
              style={{
                flexShrink: 0,
                margin: "0 40px",
                opacity: 0.6,
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`cliente ${(i % logos.length) + 1}`}
                style={{ height: 48, width: "auto", objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

interface ServiceHeroImageProps {
  src: string;
  alt: string;
}

export function ServiceHeroImage({
  src,
  alt,
}: ServiceHeroImageProps) {
  return (
    <div className="relative group w-full">
      {/* Outer Ambient Glow */}
      <div className="absolute -inset-1 rounded-xl bg-linear-to-r from-brand-500 to-sky-400 opacity-20 blur-xl transition duration-1000 group-hover:opacity-35 group-hover:duration-200" />

      {/* Card Frame */}
      <div className="relative overflow-hidden border border-slate-400 bg-white p-1 transition-transform duration-500 hover:scale-[1.01]">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
            onError={(e) => {
              // Clean fallback to default real logistics asset if needed
              e.currentTarget.src = "/assets/hero_slider_1.webp";
            }}
          />
        </div>
      </div>
    </div>
  );
}

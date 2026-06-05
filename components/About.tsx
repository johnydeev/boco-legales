"use client";

import AnimatedSection from "./AnimatedSection";

const VALUES = ["Estrategia", "Compromiso", "Resultados"];

export default function About() {
  return (
    <AnimatedSection id="nosotros" className="bg-navy py-24 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Columna izquierda: texto institucional */}
          <div>
            <h2 className="gold-underline font-display text-3xl font-bold sm:text-4xl">
              Quiénes Somos
            </h2>

            {/* // TODO: reemplazar con contenido del cliente */}
            <p className="mt-8 text-lg leading-relaxed text-white/80">
              Boco Legales es un estudio jurídico comprometido con brindar
              representación legal estratégica y personalizada. Nuestro equipo
              combina experiencia técnica con vocación de servicio, acompañando
              a cada cliente con claridad, dedicación y resultados.
            </p>

            {/* Valores en chips dorados */}
            <div className="mt-8 flex flex-wrap gap-3">
              {VALUES.map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-gold/40 bg-gold/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-gold"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>

          {/* Columna derecha: placeholder de imagen del equipo */}
          {/* // TODO: reemplazar con imagen real */}
          <div className="flex h-80 items-center justify-center rounded-xl border-2 border-solid border-gold bg-[#1a2d4d] lg:h-96">
            <span className="font-display text-lg italic text-gold">
              [ Foto del equipo ]
            </span>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

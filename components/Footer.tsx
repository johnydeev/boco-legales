const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo texto */}
          <a
            href="#inicio"
            className="font-display text-2xl font-bold tracking-wide text-gold"
          >
            Boco Legales
          </a>

          {/* Links de navegación */}
          <nav>
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm uppercase tracking-wider text-white/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Línea separadora dorada */}
          <div className="h-px w-full max-w-xs bg-gold/50" />

          {/* Copyright */}
          <p className="text-sm text-white/50">
            © 2026 Boco Legales. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

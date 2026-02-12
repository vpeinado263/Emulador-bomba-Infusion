import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-gray-50 border-b border-yellow-500/40 shadow-md relative z-50">
      <div className="max-w-4xl mx-auto py-4 px-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-semibold text-gray-700">
          Bomba de Infusión
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex gap-8 items-center">
          <NavItem href="/">Inicio</NavItem>
          <NavItem href="/simulacion">Simulación</NavItem>
          <NavItem href="/tecnicas">Técnicas</NavItem>
          {/* <NavItem href="/protocolos">Protocolos</NavItem> */}
          <NavItem href="/operador">Manual</NavItem>
          {/* <NavItem href="/proyecto">Sobre el Proyecto</NavItem> */}
        </nav>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700"
          aria-label="Abrir menú de navegación"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-gray-100 border-t border-gray-300">
          <div className="flex flex-col gap-4 px-6 py-4">
            <NavItem href="/" onClick={() => setOpen(false)}>
              Inicio
            </NavItem>
            <NavItem href="/simulacion" onClick={() => setOpen(false)}>
              Simulación
            </NavItem>
            <NavItem href="/tecnicas" onClick={() => setOpen(false)}>
              Técnicas
            </NavItem>
            {/* <NavItem href="/protocolos" onClick={() => setOpen(false)}>
              Protocolos
            </NavItem> */}
            <NavItem href="/operador" onClick={() => setOpen(false)}>
              Manual
            </NavItem>
            {/* <NavItem href="/proyecto" onClick={() => setOpen(false)}>
              Sobre el Proyecto
            </NavItem> */}
          </div>
        </div>
      )}
    </header>
  );
};

const NavItem = ({ href, children, onClick }) => (
  <Link
    href={href}
    onClick={onClick}
    className="relative text-gray-700 text-lg
    hover:text-red-500
    after:absolute after:left-0 after:-bottom-0.75
    after:h-0.5 after:w-0 after:bg-red-500
    after:transition-all after:duration-300
    hover:after:w-full
  "
  >
    {children}
  </Link>
);

export default Navigation;

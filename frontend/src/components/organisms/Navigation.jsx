
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-gray-50 border-b border-yellow-500/40 shadow-md relative z-50">
      <div className="max-w-4xl mx-auto py-4 px-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-700">
          Bomba de Infusión
        </h1>

        {/* Desktop */}
        <nav className="hidden md:flex gap-8 items-center">
          <NavItem href="/">Inicio</NavItem>
          <NavItem href="/simulacion">Simulación</NavItem>
          <NavItem href="/operador">Manual</NavItem>
        </nav>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700"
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
            <NavItem href="/operador" onClick={() => setOpen(false)}>
              Manual
            </NavItem>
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
    className="relative text-gray-700 text-lg transition-colors duration-300
               hover:text-red-500
               after:absolute after:left-0 after:bottom-[-3px]
               after:h-[2px] after:w-0 after:bg-red-500
               after:transition-all after:duration-300
               hover:after:w-full"
  >
    {children}
  </Link>
);

export default Navigation;

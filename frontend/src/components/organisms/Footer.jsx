import Link from "next/link";
import { Facebook, Instagram, X, Youtube, Mail, MessageCircle } from "lucide-react";

const Footer = () => {
  const phoneNumber = "542612448018";
  const whatsappMessage = "Hola, quisiera más información sobre la bomba de infusión";
  const whatsappLink = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const email = "vpeinado263@gmail.com";
  const mailLink = `mailto:${email}?subject=${encodeURIComponent(
    "Consulta Emulador Bomba de Infusión"
  )}&body=${encodeURIComponent("Hola, quisiera realizar una consulta.")}`;

  return (
    <footer className="w-full bg-black text-gray-700">
      <div className="max-w-6xl mx-auto grid gap-10 px-6 py-12 md:grid-cols-3">

        {/* Logo */}
        <div className="flex justify-center md:justify-start">
          <img
            src="/og-image.png"
            alt="Logo Emulador Bomba de Infusión"
            className="w-32 h-auto"
          />
        </div>

        {/* Contacto */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Contáctenos</h2>
          <ul className="space-y-4 text-sm">

            <li>
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-green-600 transition"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </Link>
            </li>

            <li>
              <Link
                href={mailLink}
                className="flex items-center gap-3 hover:text-red-500 transition"
              >
                <Mail className="w-5 h-5" />
                <span>Correo electrónico</span>
              </Link>
            </li>

          </ul>
        </div>

        {/* Redes */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Síganos</h2>
          <ul className="flex gap-4">

            <li>
              <Link
                href="https://es-la.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="w-6 h-6 hover:text-blue-600 transition" />
              </Link>
            </li>

            <li>
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="w-6 h-6 hover:text-pink-500 transition" />
              </Link>
            </li>

            <li>
              <Link
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <X className="w-6 h-6 hover:text-white transition" />
              </Link>
            </li>

            <li>
              <Link
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="w-6 h-6 hover:text-red-500 transition" />
              </Link>
            </li>

          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-200 text-center text-xs py-4 px-4">
        © 2025 Emulador Educativo Bomba de Infusión ·{" "}
        <span className="font-medium">Victor Peinado</span>
      </div>
    </footer>
  );
};

export default Footer;

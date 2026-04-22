"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import {
  Scissors,
  Trophy,
  Slice,
  Palette,
  Swords,
  Star,
  MessageCircle,
  CheckCircle2,
  Award,
  Zap,
} from "lucide-react";

/* ─────────────────────────────────────────
   CONFIGURACIÓN — editá estos valores
   ───────────────────────────────────────── */
const CONFIG = {
  whatsappNumber: "549XXXXXXXXXX", // ← reemplazá con el número real (sin + ni guiones)
  instagramHandle: "owhen16.barber",
  barbershopName: "Blessed Barber Studio",
  barbershopInstagram: "benditos.barbershop",
  barberName: "Owhen Aurora Porras",
};

const SERVICES = [
  {
    name: "Corte Clásico",
    description: "Fade, taper o tijera. Definición y acabado perfecto.",
    price: "Consultá",
    Icon: Scissors,
  },
  {
    name: "Corte + Barba",
    description: "El combo completo. Corte a medida más perfilado de barba.",
    price: "Consultá",
    Icon: Zap,
  },
  {
    name: "Barba Premium",
    description: "Perfilado, definición y arreglo con navaja.",
    price: "Consultá",
    Icon: Slice,
  },
  {
    name: "Diseño Artístico",
    description: "Cortes con diseño personalizado. Arte en cada detalle.",
    price: "Consultá",
    Icon: Trophy,
  },
];

// Imágenes curadas del Instagram de Owhen (guardadas en /public/gallery/)
const GALLERY_ITEMS = [
  { file: "25.jpg", alt: "Diseño artístico de competencia — corte con color" },
  { file: "5.jpg",  alt: "Textured crop con mid fade" },
  { file: "10.jpg", alt: "Taper fade clásico" },
  { file: "3.jpg",  alt: "Fade con diseño en raya" },
  { file: "9.jpg",  alt: "Rulos naturales con fade bajo" },
  { file: "18.jpg", alt: "Crop texturizado moderno" },
];

/* ───── UTILS ───── */
function buildWhatsAppUrl(name: string, phone: string, service: string) {
  const message = encodeURIComponent(
    `Hola Owhen! Vi tu página web y me gustaría reservar un turno.\n\n` +
      `*Nombre:* ${name}\n` +
      `*Teléfono:* ${phone}\n` +
      `*Servicio:* ${service}\n\n` +
      `¿Cuándo tenés disponibilidad?`
  );
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;
}

/* ───── ÍCONOS DE MARCA (Lucide no los tiene) ───── */
function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

/* ───── COMPONENTES ───── */

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <span className="text-xl font-black tracking-widest text-white uppercase">
          Owhen<span style={{ color: "#C9A84C" }}> Barber</span>
        </span>
        <a
          href={`https://wa.me/${CONFIG.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-5 py-2 rounded-full text-sm font-bold tracking-wide inline-flex items-center gap-2"
        >
          <WhatsAppIcon size={16} />
          Reservar turno
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: "rgba(201,168,76,0.06)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: "rgba(201,168,76,0.04)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 60px)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 text-center">
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 border"
          style={{ background: "rgba(201,168,76,0.1)", borderColor: "rgba(201,168,76,0.3)" }}
        >
          <Scissors size={13} style={{ color: "#C9A84C" }} />
          <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#C9A84C" }}>
            Blessed Barber Studio
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-6 tracking-tight">
          Cortes que
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage: "linear-gradient(135deg, #C9A84C, #E8C96D)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            te definen
          </span>
        </h1>

        <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Más de <strong className="text-white">6 años</strong> transformando looks. Ganador de
          competencias internacionales. Cada corte, una obra de arte.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`https://wa.me/${CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-8 py-4 rounded-full text-base font-bold tracking-wide inline-flex items-center justify-center gap-2"
          >
            <WhatsAppIcon />
            Reservar mi turno
          </a>
          <a
            href="#servicios"
            className="px-8 py-4 rounded-full border border-white/20 text-white/80 hover:border-[#C9A84C]/50 hover:text-white transition-all duration-300 text-base font-semibold"
          >
            Ver servicios
          </a>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { value: "6+", label: "Años de exp." },
            { value: "1.6K", label: "Seguidores" },
            { value: null, label: "Competencias", icon: <Trophy size={28} style={{ color: "#C9A84C" }} /> },
          ].map((stat) => (
            <div key={stat.label} className="text-center flex flex-col items-center">
              {stat.icon ?? (
                <div className="text-2xl md:text-3xl font-black" style={{ color: "#C9A84C" }}>
                  {stat.value}
                </div>
              )}
              <div className="text-white/40 text-xs mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
        <div className="w-px h-12" style={{ background: "linear-gradient(to bottom, #C9A84C, transparent)" }} />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#111111]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>
            Lo que hago
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Servicios</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(({ name, description, price, Icon }) => (
            <div
              key={name}
              className="card-hover bg-[#1a1a1a] rounded-2xl p-6 flex flex-col border border-white/5 hover:border-[#C9A84C]/30 transition-colors duration-300"
            >
              <Icon size={32} style={{ color: "#C9A84C" }} className="mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">{name}</h3>
              <p className="text-white/50 text-sm leading-relaxed flex-1">{description}</p>
              <div className="mt-5 pt-5 border-t border-white/5 flex items-center justify-between">
                <span className="font-bold text-sm" style={{ color: "#C9A84C" }}>{price}</span>
                <a
                  href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hola! Quiero info sobre ${name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/40 hover:text-[#C9A84C] transition-colors font-medium"
                >
                  Preguntar →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Trabajos recientes</h2>
          <p className="text-white/40 mt-3 text-sm">
            Seguime en{" "}
            <a
              href={`https://instagram.com/${CONFIG.instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "#C9A84C" }}
            >
              @{CONFIG.instagramHandle}
            </a>{" "}
            para ver todos los cortes
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.file}
              className="overflow-hidden rounded-xl aspect-square bg-[#1a1a1a] border border-white/5 relative group"
            >
              <Image
                src={`/gallery/${item.file}`}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ background: "rgba(0,0,0,0.3)" }}
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={`https://instagram.com/${CONFIG.instagramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-semibold text-sm border"
            style={{ borderColor: "rgba(201,168,76,0.4)", color: "#C9A84C" }}
          >
            <InstagramIcon />
            Ver todos en Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  const logros = [
    { Icon: Trophy,   label: "Ganador Cosmo 2023" },
    { Icon: Swords,   label: "Gran Batalla de Barberos" },
    { Icon: Scissors, label: "Blessed Barber Studio" },
    { Icon: Palette,  label: "Diseño artístico" },
  ];

  return (
    <section id="sobre-mi" className="py-24 bg-[#111111]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[3/4] max-w-sm mx-auto bg-[#1a1a1a] rounded-2xl border border-white/5 overflow-hidden relative">
              <Image
                src="/gallery/1.jpg"
                alt="Owhen Aurora Porras en Blessed Barber Studio"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute bottom-0 left-0 right-0 h-1/3"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }}
              />
            </div>
            <div
              className="absolute -bottom-4 -right-4 lg:right-auto lg:-left-4 rounded-2xl px-5 py-4 text-center shadow-xl"
              style={{ background: "#C9A84C", color: "#0a0a0a" }}
            >
              <div className="text-3xl font-black">6+</div>
              <div className="text-xs font-bold uppercase tracking-wider">años de exp.</div>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: "#C9A84C" }}>
              Quién soy
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Owhen
              <br />
              Aurora Porras
            </h2>

            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                Comencé como estudiante universitario sin imaginar que la barbería se convertiría en
                mi vocación. Hoy, con más de{" "}
                <strong className="text-white">6 años de trayectoria</strong>, cada corte lleva el
                mismo nivel de pasión y detalle que el primero.
              </p>
              <p>
                Las últimas palabras de mi abuelo me motivaron a no abandonar este rubro cuando todo
                parecía difícil. Con el apoyo de mi familia y la confianza de mis clientes, construí
                una carrera que me enorgullece.
              </p>
              <p>
                Hoy formo parte de{" "}
                <a
                  href={`https://instagram.com/${CONFIG.barbershopInstagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline font-semibold"
                  style={{ color: "#C9A84C" }}
                >
                  {CONFIG.barbershopName}
                </a>
                , donde cada sesión está pensada para darte el mejor resultado posible.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {logros.map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-3 bg-[#1a1a1a] rounded-xl p-3">
                  <Icon size={18} style={{ color: "#C9A84C" }} />
                  <span className="text-white/70 text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const testimonials = [
    {
      name: "Martín G.",
      text: "El mejor corte que me hicieron en años. Owhen te escucha y ejecuta exactamente lo que querés.",
      rating: 5,
    },
    {
      name: "Facundo R.",
      text: "Fui por primera vez y volví a la semana. El detalle en el trabajo es impresionante.",
      rating: 5,
    },
    {
      name: "Santiago L.",
      text: "La combinación corte + barba quedó perfecta. Muy buen ambiente, muy profesional.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-[#111111]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>
            Experiencias
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white">Lo que dicen mis clientes</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="#C9A84C" style={{ color: "#C9A84C" }} />
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <p className="text-white font-bold text-sm">— {t.name}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-white/20 text-xs mt-6">
          * Reemplazá con reseñas reales de tus clientes.
        </p>
      </div>
    </section>
  );
}

function LeadForm() {
  const [form, setForm] = useState({ name: "", phone: "", service: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    const url = buildWhatsAppUrl(form.name, form.phone, form.service || "No especificado");
    setSubmitted(true);
    window.open(url, "_blank");
  }

  return (
    <section id="reservar" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] blur-3xl rounded-full"
          style={{ background: "rgba(201,168,76,0.05)" }}
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>
            Reservas
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Agendá tu turno</h2>
          <p className="text-white/50 text-base">
            Completá el formulario y te contactamos por WhatsApp para confirmar día y hora.
          </p>
        </div>

        {submitted ? (
          <div
            className="bg-[#1a1a1a] rounded-2xl p-10 text-center border"
            style={{ borderColor: "rgba(201,168,76,0.3)" }}
          >
            <CheckCircle2 size={48} className="mx-auto mb-4" style={{ color: "#C9A84C" }} />
            <h3 className="text-2xl font-black text-white mb-2">Listo</h3>
            <p className="text-white/60">
              Te redirigimos a WhatsApp para confirmar tu turno con Owhen.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 text-sm hover:underline"
              style={{ color: "#C9A84C" }}
            >
              Hacer otra reserva
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#111111] border border-white/8 rounded-2xl p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-white/60 text-sm font-medium mb-2">Nombre *</label>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#1a1a1a] border border-white/10 focus:border-[#C9A84C]/50 outline-none rounded-xl px-4 py-3 text-white placeholder-white/25 transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm font-medium mb-2">
                  WhatsApp / Teléfono *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+54 9 ..."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-[#1a1a1a] border border-white/10 focus:border-[#C9A84C]/50 outline-none rounded-xl px-4 py-3 text-white placeholder-white/25 transition-colors text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-white/60 text-sm font-medium mb-2">
                Servicio de interés
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-white/10 focus:border-[#C9A84C]/50 outline-none rounded-xl px-4 py-3 text-white transition-colors text-sm appearance-none cursor-pointer"
              >
                <option value="">Seleccioná un servicio...</option>
                {SERVICES.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2"
            >
              <WhatsAppIcon />
              Enviar y abrir WhatsApp
            </button>

            <p className="text-center text-white/25 text-xs">
              Sin spam, sin registros. Solo abrís WhatsApp con tu info pre-cargada.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xl font-black tracking-widest text-white uppercase mb-1">
              Owhen<span style={{ color: "#C9A84C" }}> Barber</span>
            </div>
            <p className="text-white/30 text-sm">{CONFIG.barbershopName}</p>
          </div>

          <div className="flex items-center gap-6 text-sm text-white/40">
            {[
              { href: "#servicios", label: "Servicios" },
              { href: "#galeria", label: "Galería" },
              { href: "#sobre-mi", label: "Sobre mí" },
              { href: "#reservar", label: "Reservar" },
            ].map((link) => (
              <a key={link.href} href={link.href} className="hover:text-[#C9A84C] transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`https://instagram.com/${CONFIG.instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-[#C9A84C] transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={`https://wa.me/${CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-[#C9A84C] transition-colors"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/5 text-center text-white/20 text-xs">
          © {new Date().getFullYear()} Owhen Aurora Porras. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Hola Owhen! Quiero reservar un turno")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-pulse fixed bottom-6 right-6 z-50 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110"
      style={{ background: "#25D366" }}
      aria-label="Escribir por WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}

/* ───── PÁGINA PRINCIPAL ───── */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <SocialProof />
        <LeadForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

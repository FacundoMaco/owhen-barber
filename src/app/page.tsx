"use client";

import { useState, FormEvent, useEffect } from "react";
import Image from "next/image";
import {
  Scissors,
  Trophy,
  Slice,
  Palette,
  Swords,
  Star,
  CheckCircle2,
  Zap,
  ArrowRight,
} from "lucide-react";

/* ── Config ── */
const CONFIG = {
  whatsappNumber: "549XXXXXXXXXX",
  instagramHandle: "owhen16.barber",
  barbershopName: "Blessed Barber Studio",
  barbershopInstagram: "benditos.barbershop",
};

const SERVICES = [
  { name: "Corte Clásico",   desc: "Fade, taper o tijera. Definición y acabado perfecto.",           Icon: Scissors },
  { name: "Corte + Barba",   desc: "El combo completo. Corte a medida más perfilado de barba.",      Icon: Zap      },
  { name: "Barba Premium",   desc: "Perfilado, definición y arreglo con navaja.",                    Icon: Slice    },
  { name: "Diseño Artístico",desc: "Cortes con diseño personalizado. Arte en cada detalle.",         Icon: Trophy   },
];

const GALLERY = [
  { file: "25.jpg", alt: "Diseño artístico de competencia" },
  { file: "5.jpg",  alt: "Textured crop con mid fade"      },
  { file: "10.jpg", alt: "Taper fade clásico"              },
  { file: "3.jpg",  alt: "Fade con diseño en raya"         },
  { file: "9.jpg",  alt: "Rulos con fade bajo"             },
  { file: "18.jpg", alt: "Crop texturizado moderno"        },
];

/* ── Utils ── */
function wa(msg: string) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/* ── Scroll reveal hook ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const delay = Number(e.target.getAttribute("data-delay") ?? 0);
          setTimeout(() => e.target.classList.add("revealed"), delay);
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ── Brand SVG icons ── */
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

/* ════════════════════════════════════════
   NAVBAR
════════════════════════════════════════ */
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-lg border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        <span className="font-bebas text-xl tracking-widest text-white uppercase">
          Owhen<span style={{ color: "#C9A84C" }}> Barber</span>
        </span>
        <a href={wa("Hola Owhen! Quiero reservar un turno")} target="_blank" rel="noopener noreferrer"
          className="cta-primary py-2.5 px-5 text-xs">
          <WhatsAppIcon size={15} />
          Reservar turno
        </a>
      </div>
    </nav>
  );
}

/* ════════════════════════════════════════
   HERO — split layout, photo right
════════════════════════════════════════ */
function Hero() {
  return (
    <section className="grain relative min-h-screen grid grid-cols-1 lg:grid-cols-[55%_45%] bg-[#0a0a0a] overflow-hidden">
      {/* Left — content */}
      <div className="relative z-10 flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-28 pb-16">
        {/* Label */}
        <div className="section-label mb-8" data-reveal>
          <span>Blessed Barber Studio</span>
        </div>

        {/* Headline */}
        <h1
          className="font-bebas uppercase text-white leading-[0.88] mb-8"
          style={{ fontSize: "clamp(72px, 10vw, 136px)" }}
          data-reveal data-delay="80"
        >
          Cortes
          <br />
          <span style={{ color: "#C9A84C" }}>que te</span>
          <br />
          definen
        </h1>

        <p className="text-white/50 text-base max-w-xs leading-relaxed mb-10"
          data-reveal data-delay="160">
          6 años de oficio. Ganador de competencias internacionales.
          Arte en cada corte.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-16" data-reveal data-delay="240">
          <a href={wa("Hola Owhen! Quiero reservar un turno")} target="_blank" rel="noopener noreferrer"
            className="cta-primary">
            <WhatsAppIcon size={17} />
            Reservar mi turno
          </a>
          <a href="#galeria" className="cta-secondary">
            Ver trabajos
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Stats */}
        <div className="flex gap-10 pt-8 border-t border-white/[0.08]" data-reveal data-delay="320">
          {[
            { n: "6+",  label: "Años de experiencia" },
            { n: "1.6K",label: "Seguidores"          },
            { n: "2",   label: "Competencias ganadas"},
          ].map((s) => (
            <div key={s.label}>
              <div className="font-bebas text-[2.5rem] text-white leading-none">{s.n}</div>
              <div className="text-white/30 text-[10px] uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — competition photo */}
      <div className="relative hidden lg:block">
        <Image
          src="/gallery/25.jpg"
          alt="Owhen Barber — diseño artístico de competencia"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Blend into left */}
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to right, #0a0a0a 0%, transparent 35%)" }} />
        {/* Vignette bottom */}
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to top, #0a0a0a 0%, transparent 40%)" }} />
      </div>

      {/* Mobile: faded background image */}
      <div className="absolute inset-0 lg:hidden">
        <Image src="/gallery/25.jpg" alt="" fill className="object-cover object-top opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]/60" />
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-6 md:left-12 lg:left-20 flex items-center gap-3 opacity-30">
        <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, #C9A84C, transparent)" }} />
        <span className="text-[10px] uppercase tracking-widest text-white/50 rotate-90 origin-left translate-y-5">
          scroll
        </span>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   SERVICES — editorial numbered list
════════════════════════════════════════ */
function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#0a0a0a] border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-14" data-reveal>
          <div>
            <div className="section-label mb-3">
              <span>Servicios</span>
            </div>
            <h2 className="font-bebas text-6xl md:text-7xl text-white uppercase">Lo que hago</h2>
          </div>
          <a href={wa("Hola! Quiero consultar sobre los servicios")} target="_blank" rel="noopener noreferrer"
            className="hidden md:flex cta-primary py-3 px-6 text-sm">
            <WhatsAppIcon size={16} />
            Consultar
          </a>
        </div>

        {/* Numbered list */}
        <div className="divide-y divide-white/[0.07]">
          {SERVICES.map(({ name, desc, Icon }, i) => (
            <div
              key={name}
              className="service-row flex items-center gap-5 md:gap-8"
              data-reveal
              data-delay={i * 70}
            >
              <span className="font-bebas text-4xl md:text-5xl shrink-0 w-12 text-right"
                style={{ color: "rgba(201,168,76,0.22)" }}>
                0{i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5 mb-0.5">
                  <Icon size={14} style={{ color: "#C9A84C" }} />
                  <h3 className="text-white font-semibold text-base md:text-lg">{name}</h3>
                </div>
                <p className="text-white/40 text-sm truncate">{desc}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-sm font-bold hidden sm:block" style={{ color: "#C9A84C" }}>
                  Consultá
                </span>
                <a
                  href={wa(`Hola! Quiero info sobre ${name}`)}
                  target="_blank" rel="noopener noreferrer"
                  className="service-arrow flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: "#C9A84C" }}
                >
                  Preguntar <ArrowRight size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   GALLERY — feature + supporting grid
════════════════════════════════════════ */
function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-10" data-reveal>
          <div>
            <div className="section-label mb-3">
              <span>Portfolio</span>
            </div>
            <h2 className="font-bebas text-6xl md:text-7xl text-white uppercase">Trabajos</h2>
          </div>
          <a href={`https://instagram.com/${CONFIG.instagramHandle}`} target="_blank" rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 text-sm text-white/35 hover:text-white transition-colors">
            <InstagramIcon size={15} />
            @{CONFIG.instagramHandle}
          </a>
        </div>

        {/* Feature image — the competition piece */}
        <div className="gallery-item relative h-[56vh] mb-3 cursor-pointer" data-reveal>
          <Image src="/gallery/25.jpg" alt="Diseño artístico de competencia — Owhen Barber" fill
            className="object-cover" />
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)" }} />
          {/* Label bottom-left */}
          <div className="absolute bottom-5 left-6 flex items-center gap-3">
            <Trophy size={14} style={{ color: "#C9A84C" }} />
            <span className="text-white/60 text-xs uppercase tracking-widest">
              Diseño artístico · Competencia
            </span>
          </div>
          {/* Number top-right */}
          <span className="absolute top-5 right-6 font-bebas text-5xl" style={{ color: "rgba(255,255,255,0.08)" }}>
            01
          </span>
        </div>

        {/* Supporting grid — remaining 5 */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {GALLERY.slice(1).map(({ file, alt }, i) => (
            <div key={file} className="gallery-item aspect-square bg-[#1a1a1a]"
              data-reveal data-delay={i * 55}>
              <Image src={`/gallery/${file}`} alt={alt} fill className="object-cover" />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center" data-reveal>
          <a href={`https://instagram.com/${CONFIG.instagramHandle}`} target="_blank" rel="noopener noreferrer"
            className="cta-outline">
            <InstagramIcon size={15} />
            Ver más en Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   ABOUT — editorial, story-led
════════════════════════════════════════ */
function About() {
  const logros = [
    { Icon: Trophy,   label: "Ganador Cosmo 2023" },
    { Icon: Swords,   label: "Gran Batalla de Barberos" },
    { Icon: Scissors, label: "Blessed Barber Studio" },
    { Icon: Palette,  label: "Diseño artístico" },
  ];

  return (
    <section id="sobre-mi" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo */}
          <div className="relative" data-reveal>
            <div className="aspect-[3/4] max-w-sm mx-auto rounded-2xl overflow-hidden relative bg-[#1a1a1a]">
              <Image src="/gallery/1.jpg" alt="Owhen Aurora Porras en Blessed Barber Studio"
                fill className="object-cover object-top" />
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent 60%)" }} />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-2 md:-right-6 rounded-2xl px-6 py-4 text-center shadow-2xl"
              style={{ background: "#C9A84C", color: "#0a0a0a" }}>
              <div className="font-bebas text-4xl leading-none">6+</div>
              <div className="text-[10px] font-bold uppercase tracking-wider mt-0.5">años de exp.</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <div className="section-label mb-4" data-reveal>
              <span>Quién soy</span>
            </div>
            <h2 className="font-bebas text-6xl md:text-7xl text-white uppercase leading-none mb-8"
              data-reveal data-delay="80">
              Owhen<br />Aurora<br />Porras
            </h2>

            {/* Pull quote */}
            <blockquote className="border-l-2 pl-5 mb-8" style={{ borderColor: "#C9A84C" }}
              data-reveal data-delay="160">
              <p className="text-white/70 text-base leading-relaxed italic">
                "Hace 6 años solo era un estudiante universitario. Las últimas palabras de mi abuelo
                me motivaron a no dejar este rubro. Y con el apoyo de mi familia fue más que suficiente
                para seguir de pie."
              </p>
            </blockquote>

            <p className="text-white/50 text-sm leading-relaxed mb-8"
              data-reveal data-delay="200">
              Hoy formo parte de{" "}
              <a href={`https://instagram.com/${CONFIG.barbershopInstagram}`} target="_blank" rel="noopener noreferrer"
                className="font-semibold hover:underline" style={{ color: "#C9A84C" }}>
                {CONFIG.barbershopName}
              </a>
              , donde cada sesión está pensada para darte el mejor resultado posible.
            </p>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-3" data-reveal data-delay="260">
              {logros.map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-3 rounded-xl p-3 border border-white/[0.07]"
                  style={{ background: "#141414" }}>
                  <Icon size={16} style={{ color: "#C9A84C" }} />
                  <span className="text-white/65 text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   TESTIMONIOS
════════════════════════════════════════ */
function Testimonials() {
  const items = [
    { name: "Martín G.",   text: "El mejor corte que me hicieron en años. Te escucha y ejecuta exactamente lo que querés.", r: 5 },
    { name: "Facundo R.",  text: "Fui por primera vez y volví a la semana. El detalle en el trabajo es impresionante.",      r: 5 },
    { name: "Santiago L.", text: "La combinación corte + barba quedó perfecta. Muy buen ambiente, muy profesional.",         r: 5 },
  ];

  return (
    <section className="py-20 border-t border-white/[0.06]" style={{ background: "#0f0f0f" }}>
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="section-label mb-3" data-reveal>
          <span>Clientes</span>
        </div>
        <h2 className="font-bebas text-5xl md:text-6xl text-white uppercase mb-12" data-reveal data-delay="60">
          Lo que dicen
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div key={t.name}
              className="rounded-2xl p-6 border border-white/[0.07]"
              style={{ background: "#141414" }}
              data-reveal data-delay={i * 80}>
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.r }).map((_, j) => (
                  <Star key={j} size={13} fill="#C9A84C" style={{ color: "#C9A84C" }} />
                ))}
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-5">"{t.text}"</p>
              <p className="text-white font-semibold text-sm">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   LEAD FORM — minimal, focused
════════════════════════════════════════ */
function LeadForm() {
  const [form, setForm] = useState({ name: "", phone: "", service: "" });
  const [done, setDone] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    const msg =
      `Hola Owhen! Vi tu página web y me gustaría reservar un turno.\n\n` +
      `*Nombre:* ${form.name}\n*Teléfono:* ${form.phone}\n*Servicio:* ${form.service || "A consultar"}\n\n` +
      `¿Cuándo tenés disponibilidad?`;
    setDone(true);
    window.open(wa(msg), "_blank");
  }

  return (
    <section id="reservar" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(201,168,76,0.04)" }} />

      <div className="relative z-10 max-w-xl mx-auto px-6">
        <div className="section-label mb-3" data-reveal>
          <span>Reservas</span>
        </div>
        <h2 className="font-bebas text-5xl md:text-6xl text-white uppercase mb-3" data-reveal data-delay="60">
          Agendá tu turno
        </h2>
        <p className="text-white/40 text-sm mb-10 leading-relaxed" data-reveal data-delay="120">
          Completá el formulario — te contactamos por WhatsApp para confirmar.
        </p>

        {done ? (
          <div className="text-center py-12 rounded-2xl border border-white/[0.08]"
            style={{ background: "#111" }}
            data-reveal>
            <CheckCircle2 size={44} className="mx-auto mb-4" style={{ color: "#C9A84C" }} />
            <p className="text-white font-bold text-xl mb-1">Listo</p>
            <p className="text-white/40 text-sm">Abrimos WhatsApp con tu mensaje.</p>
            <button onClick={() => setDone(false)}
              className="mt-5 text-xs hover:underline" style={{ color: "#C9A84C" }}>
              Enviar otro
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4" data-reveal data-delay="160">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/50 text-xs font-medium mb-2 uppercase tracking-wider">
                  Nombre *
                </label>
                <input type="text" required placeholder="Tu nombre" className="form-input"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-white/50 text-xs font-medium mb-2 uppercase tracking-wider">
                  WhatsApp *
                </label>
                <input type="tel" required placeholder="+54 9 ..." className="form-input"
                  value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>

            <div>
              <label className="block text-white/50 text-xs font-medium mb-2 uppercase tracking-wider">
                Servicio
              </label>
              <select className="form-input cursor-pointer appearance-none"
                value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                <option value="">Seleccioná...</option>
                {SERVICES.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
              </select>
            </div>

            <button type="submit" className="cta-primary w-full justify-center py-4 rounded-xl text-sm mt-2">
              <WhatsAppIcon size={17} />
              Enviar y abrir WhatsApp
            </button>
            <p className="text-center text-white/20 text-xs">Sin spam. Solo abrís WhatsApp con tu info.</p>
          </form>
        )}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   FOOTER
════════════════════════════════════════ */
function Footer() {
  const links = [
    { href: "#servicios", label: "Servicios" },
    { href: "#galeria",   label: "Galería"   },
    { href: "#sobre-mi",  label: "Sobre mí"  },
    { href: "#reservar",  label: "Reservar"  },
  ];

  return (
    <footer className="bg-black border-t border-white/[0.05] py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-bebas text-xl tracking-widest text-white uppercase">
            Owhen<span style={{ color: "#C9A84C" }}> Barber</span>
          </span>

          <div className="flex items-center gap-6 text-sm text-white/35">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white transition-colors">{l.label}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href={`https://instagram.com/${CONFIG.instagramHandle}`} target="_blank" rel="noopener noreferrer"
              className="text-white/35 hover:text-[#C9A84C] transition-colors" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={wa("Hola Owhen!")} target="_blank" rel="noopener noreferrer"
              className="text-white/35 hover:text-[#C9A84C] transition-colors" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.05] text-center text-white/15 text-xs">
          © {new Date().getFullYear()} Owhen Aurora Porras — {CONFIG.barbershopName}
        </div>
      </div>
    </footer>
  );
}

/* ════════════════════════════════════════
   ROOT
════════════════════════════════════════ */
export default function Home() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Testimonials />
        <LeadForm />
      </main>
      <Footer />

      {/* WhatsApp float */}
      <a href={wa("Hola Owhen! Quiero reservar un turno")} target="_blank" rel="noopener noreferrer"
        className="wp-float" aria-label="WhatsApp">
        <WhatsAppIcon size={26} />
      </a>
    </>
  );
}

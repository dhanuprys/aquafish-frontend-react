import { Link } from "react-router-dom";
import {
  Waves,
  Activity,
  Shield,
  Database,
  ArrowRight,
  Droplets,
  Thermometer,
  Gauge,
  Wind,
} from "lucide-react";
import { AnimatedSection } from "../../components/AnimatedSection";
import { CountUpNumber } from "../../components/CountUpNumber";
import { TypewriterText } from "../../components/TypewriterText";
import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  AnimatePresence,
  useMotionValueEvent,
  useInView,
  useTransform,
} from "motion/react";

const metrics = [
  {
    icon: Thermometer,
    label: "Suhu",
    value: 28.4,
    decimals: 1,
    unit: "°C",
    color: "text-rose-500",
    bg: "bg-rose-50",
    status: "Sensor Presisi Tinggi",
    statusColor: "text-slate-500",
  },
  {
    icon: Droplets,
    label: "Tingkat pH",
    value: 7.21,
    decimals: 2,
    unit: "",
    color: "text-cyan-500",
    bg: "bg-cyan-50",
    status: "Standar Industri",
    statusColor: "text-slate-500",
  },
  {
    icon: Wind,
    label: "Oksigen Terlarut (DO)",
    value: 6.8,
    decimals: 1,
    unit: "mg/L",
    color: "text-sky-500",
    bg: "bg-sky-50",
    status: "Sensor Optik",
    statusColor: "text-slate-500",
  },
  {
    icon: Gauge,
    label: "Salinitas",
    value: 15.2,
    decimals: 1,
    unit: "ppt",
    color: "text-amber-500",
    bg: "bg-amber-50",
    status: "Kompensasi Otomatis",
    statusColor: "text-slate-500",
  },
];

function WaveFooter() {
  return (
    <div className="relative w-full overflow-hidden leading-[0]">
      <svg
        className="relative block w-full h-[120px] md:h-[160px]"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <path fill="#3b82f6" fillOpacity="0.3">
          <animate
            attributeName="d"
            dur="12s"
            repeatCount="indefinite"
            values="
            M0,80 C360,140 720,20 1080,80 C1260,110 1380,100 1440,90 L1440,160 L0,160 Z;
            M0,100 C360,40 720,140 1080,70 C1260,50 1380,90 1440,80 L1440,160 L0,160 Z;
            M0,80 C360,140 720,20 1080,80 C1260,110 1380,100 1440,90 L1440,160 L0,160 Z
          "
          />
        </path>
        <path fill="#2563eb" fillOpacity="0.6">
          <animate
            attributeName="d"
            dur="16s"
            repeatCount="indefinite"
            values="
            M0,100 C240,60 480,130 720,90 C960,50 1200,120 1440,80 L1440,160 L0,160 Z;
            M0,70 C240,120 480,50 720,100 C960,140 1200,60 1440,100 L1440,160 L0,160 Z;
            M0,100 C240,60 480,130 720,90 C960,50 1200,120 1440,80 L1440,160 L0,160 Z
          "
          />
        </path>
        <path fill="#1e3a8a">
          <animate
            attributeName="d"
            dur="10s"
            repeatCount="indefinite"
            values="
            M0,110 C180,90 360,130 540,100 C720,70 900,120 1080,95 C1260,70 1380,110 1440,100 L1440,160 L0,160 Z;
            M0,90 C180,120 360,80 540,110 C720,130 900,80 1080,105 C1260,130 1380,90 1440,110 L1440,160 L0,160 Z;
            M0,110 C180,90 360,130 540,100 C720,70 900,120 1080,95 C1260,70 1380,110 1440,100 L1440,160 L0,160 Z
          "
          />
        </path>
      </svg>
    </div>
  );
}

function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`absolute left-0 right-0 w-full overflow-hidden leading-[0] ${flip ? "top-0 rotate-180" : "bottom-0"} pointer-events-none z-0 opacity-40`}
    >
      <svg
        className="relative block w-full h-[60px] md:h-[100px]"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path fill="#38bdf8" fillOpacity="0.3">
          <animate
            attributeName="d"
            dur="12s"
            repeatCount="indefinite"
            values="
            M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,100 L0,100 Z;
            M0,50 C360,10 720,80 1080,30 C1260,20 1380,40 1440,30 L1440,100 L0,100 Z;
            M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,100 L0,100 Z
          "
          />
        </path>
        <path fill="#0284c7" fillOpacity="0.2">
          <animate
            attributeName="d"
            dur="16s"
            repeatCount="indefinite"
            values="
            M0,50 C240,20 480,70 720,40 C960,10 1200,60 1440,30 L1440,100 L0,100 Z;
            M0,30 C240,70 480,20 720,50 C960,80 1200,20 1440,50 L1440,100 L0,100 Z;
            M0,50 C240,20 480,70 720,40 C960,10 1200,60 1440,30 L1440,100 L0,100 Z
          "
          />
        </path>
      </svg>
    </div>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.8, ease: "easeInOut", delay: 0.1 },
      }}
      className="fixed inset-0 z-[100] bg-primary-900 flex items-center justify-center overflow-hidden"
    >
      {/* Animated bubbles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white/10 rounded-full"
          initial={{
            bottom: "-20%",
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 80 + 10}px`,
            height: `${Math.random() * 80 + 10}px`,
            opacity: Math.random() * 0.5 + 0.1,
          }}
          animate={{
            bottom: "120%",
            x: Math.random() * 100 - 50,
          }}
          transition={{
            duration: Math.random() * 3 + 1.5,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Compact Centered Logo */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center gap-2"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 shadow-xl">
            <Waves className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-white text-2xl font-bold tracking-tight">
            AquaFish
          </h1>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Landing() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const missionRef = useRef<HTMLElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const isCtaInView = useInView(ctaRef, { margin: "-30%" });
  const isMissionInView = useInView(missionRef, { margin: "-20%" });

  useEffect(() => {
    // Mock loading delay
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start center", "end center"],
  });

  const { scrollY } = useScroll();

  const heroScale = useTransform(scrollY, [0, 400], [1.6, 1.0]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 120);
  });

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-primary-200 selection:text-primary-900 overflow-x-hidden">
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      {/* Static Transparent Nav */}
      <nav className="absolute top-0 w-full z-40 bg-transparent">
        <div className="max-w-7xl mx-auto px-6 h-28 flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight group"
          >
            <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center shadow-md shadow-primary-600/20 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
              <Waves className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl">
              Aqua<span className="text-primary-600">Fish</span>
            </span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-6">
            <Link
              to="/public-access"
              className="hidden md:block text-sm text-slate-500 hover:text-slate-900 transition-colors font-medium"
            >
              Developer
            </Link>
            <Link
              to="/login"
              className="text-sm text-slate-500 hover:text-slate-900 transition-colors font-medium"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              className="bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm px-4 py-2 sm:px-6 sm:py-3 rounded-xl font-semibold transition-all shadow-md shadow-primary-600/20 hover:shadow-lg hover:shadow-primary-600/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
            >
              Dapatkan Akses
            </Link>
          </div>
        </div>
      </nav>

      {/* Scrolled Sticky Nav */}
      <AnimatePresence>
        {isScrolled && (
          <motion.nav
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${
              isCtaInView
                ? "bg-transparent border-b border-transparent shadow-none"
                : isMissionInView
                  ? "bg-white/90 backdrop-blur-xl border-b border-transparent shadow-none"
                  : "bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm"
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
              <Link
                to="/"
                className="flex items-center gap-2.5 font-bold text-lg tracking-tight group"
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-sm group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 ${
                    isCtaInView
                      ? "bg-white shadow-white/20"
                      : "bg-primary-600 shadow-primary-600/20"
                  }`}
                >
                  <Waves
                    className={`w-4 h-4 ${isCtaInView ? "text-blue-700" : "text-white"}`}
                  />
                </div>
                <span
                  className={`transition-colors ${isCtaInView ? "text-white" : "text-slate-900"}`}
                >
                  Aqua
                  <span
                    className={
                      isCtaInView ? "text-sky-300" : "text-primary-600"
                    }
                  >
                    Fish
                  </span>
                </span>
              </Link>
              <div className="flex items-center gap-3 sm:gap-6">
                <Link
                  to="/public-access"
                  className={`hidden md:block text-sm font-medium transition-colors ${
                    isCtaInView
                      ? "text-blue-200 hover:text-white"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Developer
                </Link>
                <Link
                  to="/login"
                  className={`text-sm font-medium transition-colors ${
                    isCtaInView
                      ? "text-blue-200 hover:text-white"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className={`text-xs sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-semibold transition-colors shadow-sm hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${
                    isCtaInView
                      ? "bg-white text-blue-700 hover:bg-sky-50 shadow-white/20"
                      : "bg-primary-600 hover:bg-primary-700 text-white shadow-primary-600/20"
                  }`}
                >
                  Dapatkan Akses
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* ═══ HERO & CAPABILITIES ═══ */}
      <section className="relative pt-32 pb-24 bg-linear-to-b from-sky-50/80 via-white to-slate-50/70 overflow-hidden">
        {/* Absolute Background Hero Image — anchored to bottom, scales upward */}
        <div className="absolute bottom-0 left-0 w-full z-0 pointer-events-none">
          <AnimatedSection delay={0.6} direction="up">
            <motion.img
              style={{ scale: heroScale }}
              src="/illustrations/landing-hero.png"
              alt="Aquaculture IoT Sensors"
              className="w-full h-auto max-h-[700px] object-contain object-bottom mix-blend-multiply opacity-80 origin-bottom"
            />
          </AnimatedSection>
        </div>

        {/* Section-wide gradient mask: bottom (sky) → top (transparent) */}
        <div className="absolute inset-0 bg-linear-to-t from-sky-100/90 via-white/80 to-white/60 z-[1] pointer-events-none"></div>

        {/* Hero Text Content */}
        <div className="max-w-4xl mx-auto px-6 relative z-20 text-center flex flex-col items-center min-h-[85vh] justify-center">
          <AnimatedSection delay={0.3} direction="up" duration={0.8}>
            <h1 className="text-4xl sm:text-6xl lg:text-[4.75rem] font-extrabold tracking-tight leading-[1.08] mb-7">
              <span className="text-slate-900">Menganalisis Data Air</span>
              <br />
              <span className="text-slate-400 font-semibold text-3xl sm:text-5xl lg:text-[3.25rem]">
                dengan{" "}
              </span>
              <span className="text-transparent inline-block bg-clip-text bg-gradient-to-r from-primary-600 via-cyan-500 to-primary-500 drop-shadow-sm pb-2">
                telemetri terbuka
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.5} direction="up">
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              Kami memasang sensor IoT canggih di seluruh kolam akuakultur
              eksperimental dan mengalirkan metrik frekuensi tinggi melalui API
              publik yang gratis. Karena data lingkungan adalah milik semua
              orang.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.65} direction="up">
            <div className="flex flex-wrap justify-center items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/public-access"
                  className="inline-flex items-center gap-2.5 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg shadow-primary-600/20"
                >
                  Jelajahi API <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-sm"
                >
                  Buat Akun
                </Link>
              </motion.div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.85} direction="up">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12 mt-14 pt-8 border-t border-slate-200/60 backdrop-blur-sm bg-white/30 py-6 px-6 sm:px-12 rounded-3xl">
              {[
                { n: "74k+", l: "Titik Data" },
                { n: "4", l: "Parameter" },
                { n: "24/7", l: "Pengumpulan" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-3xl font-extrabold text-slate-900">
                    {s.n}
                  </p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Sensor Capabilities */}
        <div className="max-w-7xl mx-auto px-6 relative z-20 mt-16">
          <AnimatedSection direction="up">
            <div className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3">
                Kemampuan Sensor
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Metrik <span className="text-primary-600">kualitas air</span>{" "}
                komprehensif
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((m, i) => (
              <AnimatedSection key={m.label} delay={0.15 * i} direction="up">
                <motion.div
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-slate-200/50 transition-all"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div
                      className={`w-7 h-7 ${m.bg} rounded-lg flex items-center justify-center`}
                    >
                      <m.icon className={`w-3.5 h-3.5 ${m.color}`} />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      {m.label}
                    </span>
                  </div>
                  <p className="text-4xl lg:text-5xl font-mono font-bold text-slate-900 tracking-tighter mb-1">
                    <CountUpNumber
                      value={m.value}
                      decimals={m.decimals}
                      duration={2000 + i * 400}
                    />
                    {m.unit && (
                      <span className="text-lg text-slate-300 font-sans ml-1">
                        {m.unit}
                      </span>
                    )}
                  </p>
                  <p className={`text-xs font-semibold ${m.statusColor} mt-2`}>
                    {m.status}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THE DATA JOURNEY ═══ */}
      <section className="py-32 relative overflow-hidden bg-white">
        <WaveDivider flip={true} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimatedSection direction="up">
            <div className="text-center mb-24">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3">
                Perjalanan Data
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Dari kolam hingga ke aplikasi Anda
              </h2>
            </div>
          </AnimatedSection>

          <div ref={journeyRef} className="max-w-4xl mx-auto relative">
            {/* Animated vertical connecting line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-slate-100 -translate-x-1/2 rounded-full overflow-hidden">
              <motion.div
                className="w-full bg-gradient-to-b from-primary-400 via-cyan-400 to-primary-600 rounded-full origin-top"
                style={{ scaleY: scrollYProgress }}
              />
            </div>

            {/* Step 1: Collection */}
            <div className="relative flex flex-col md:flex-row items-center justify-between mb-24 group">
              <div className="md:w-5/12 mb-8 md:mb-0 md:text-right pr-0 md:pr-12 pl-16 sm:pl-20 md:pl-0 relative">
                <div className="absolute -top-10 md:top-auto md:-bottom-10 left-12 md:left-auto md:-right-10 text-[100px] md:text-[140px] font-extrabold text-slate-100 opacity-60 z-[-1] pointer-events-none select-none tracking-tighter">
                  01
                </div>
                <AnimatedSection direction="right" delay={0.2}>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-50 text-primary-600 mb-6 shadow-sm">
                    <Waves className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900">
                    1. Pengumpulan Data
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-lg">
                    Kami memasang sensor IoT khusus di seluruh kolam akuakultur
                    eksperimental. Sensor tersebut memantau parameter penting
                    seperti pH, oksigen terlarut, salinitas, dan suhu secara
                    berkelanjutan.
                  </p>
                </AnimatedSection>
              </div>

              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-primary-500 shadow-[0_0_0_4px_rgba(255,255,255,1)] z-10 transition-colors duration-500 group-hover:border-primary-600"></div>

              <div className="md:w-5/12 pl-16 sm:pl-20 md:pl-12 w-full">
                <AnimatedSection direction="left" delay={0.4}>
                  <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 transform group-hover:scale-105 transition-all duration-500 group-hover:shadow-primary-600/10">
                    <img
                      src="/illustrations/hero-pond.png"
                      alt="Sensors in pond"
                      className="w-full h-auto rounded-2xl object-cover"
                    />
                  </div>
                </AnimatedSection>
              </div>
            </div>

            {/* Step 2: Processing */}
            <div className="relative flex flex-col md:flex-row items-center justify-between mb-24 group md:flex-row-reverse">
              <div className="md:w-5/12 mb-8 md:mb-0 md:text-left pl-16 sm:pl-20 md:pl-12 relative">
                <div className="absolute -top-10 md:top-auto md:-bottom-10 right-auto md:-left-10 text-[100px] md:text-[140px] font-extrabold text-slate-100 opacity-60 z-[-1] pointer-events-none select-none tracking-tighter">
                  02
                </div>
                <AnimatedSection direction="left" delay={0.2}>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 mb-6 shadow-sm">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900">
                    2. Penyerapan <em>Realtime</em>
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-lg">
                    Setiap beberapa detik, ribuan paket data dikirim ke server
                    kami. Kami menggunakan stream Redis untuk menyangga data
                    frekuensi tinggi sebelum menyimpannya dengan aman ke dalam
                    basis data MySQL.
                  </p>
                </AnimatedSection>
              </div>

              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-cyan-500 shadow-[0_0_0_4px_rgba(255,255,255,1)] z-10 transition-colors duration-500 group-hover:border-cyan-600"></div>

              <div className="md:w-5/12 pl-16 sm:pl-20 md:pr-12 md:pl-0 w-full">
                <AnimatedSection direction="right" delay={0.4}>
                  <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl shadow-slate-900/20 transform group-hover:scale-105 transition-all duration-500 overflow-hidden relative min-h-[160px] flex items-center group-hover:shadow-cyan-600/10">
                    {/* Faux terminal processing */}
                    <div className="space-y-3 font-mono text-[11px] md:text-xs text-cyan-400 opacity-90 w-full">
                      <motion.div
                        animate={{ opacity: [0, 1] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="flex gap-3"
                      >
                        <span className="text-slate-500 shrink-0">
                          10:02:41
                        </span>{" "}
                        <span className="truncate">
                          [REDIS] Stream: Pond_A_pH
                        </span>
                      </motion.div>
                      <motion.div
                        animate={{ opacity: [0, 1] }}
                        transition={{
                          repeat: Infinity,
                          duration: 4,
                          delay: 0.5,
                        }}
                        className="flex gap-3"
                      >
                        <span className="text-slate-500 shrink-0">
                          10:02:41
                        </span>{" "}
                        <span className="text-emerald-400">
                          [MYSQL] Commit OK (12ms)
                        </span>
                      </motion.div>
                      <motion.div
                        animate={{ opacity: [0, 1] }}
                        transition={{
                          repeat: Infinity,
                          duration: 4,
                          delay: 2.0,
                        }}
                        className="flex gap-3"
                      >
                        <span className="text-slate-500 shrink-0">
                          10:02:43
                        </span>{" "}
                        <span className="truncate">
                          [REDIS] Stream: Pond_B_DO
                        </span>
                      </motion.div>
                      <motion.div
                        animate={{ opacity: [0, 1] }}
                        transition={{
                          repeat: Infinity,
                          duration: 4,
                          delay: 2.5,
                        }}
                        className="flex gap-3"
                      >
                        <span className="text-slate-500 shrink-0">
                          10:02:43
                        </span>{" "}
                        <span className="text-emerald-400">
                          [MYSQL] Commit OK (8ms)
                        </span>
                      </motion.div>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </div>

            {/* Step 3: Analysis */}
            <div className="relative flex flex-col md:flex-row items-center justify-between mb-24 group">
              <div className="md:w-5/12 mb-8 md:mb-0 md:text-right pr-0 md:pr-12 pl-16 sm:pl-20 md:pl-0 relative">
                <div className="absolute -top-10 md:top-auto md:-bottom-10 left-12 md:left-auto md:-right-10 text-[100px] md:text-[140px] font-extrabold text-slate-100 opacity-60 z-[-1] pointer-events-none select-none tracking-tighter">
                  03
                </div>
                <AnimatedSection direction="right" delay={0.2}>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-50 text-amber-600 mb-6 shadow-sm">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900">
                    3. Deteksi Anomali AI
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-lg">
                    Saat data mengalir masuk, model Machine Learning terlatih
                    kami mengklasifikasikan kondisi air secara langsung,
                    menandai potensi anomali sebelum menyebabkan kerusakan
                    permanen pada ekosistem.
                  </p>
                </AnimatedSection>
              </div>

              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-amber-500 shadow-[0_0_0_4px_rgba(255,255,255,1)] z-10 transition-colors duration-500 group-hover:border-amber-600"></div>

              <div className="md:w-5/12 pl-16 sm:pl-20 md:pl-12 w-full">
                <AnimatedSection direction="left" delay={0.4}>
                  <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xl shadow-amber-500/5 transform group-hover:scale-105 transition-all duration-500 group-hover:shadow-amber-500/10 flex justify-center">
                    <img
                      src="/illustrations/anomaly-detection.png"
                      alt="AI Anomaly Detection"
                      className="w-full h-auto rounded-2xl object-cover mix-blend-multiply"
                    />
                  </div>
                </AnimatedSection>
              </div>
            </div>

            {/* Step 4: Distribution */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group md:flex-row-reverse">
              <div className="md:w-5/12 mb-8 md:mb-0 md:text-left pl-16 sm:pl-20 md:pl-12 relative">
                <div className="absolute -top-10 md:top-auto md:-bottom-10 right-auto md:-left-10 text-[100px] md:text-[140px] font-extrabold text-slate-100 opacity-60 z-[-1] pointer-events-none select-none tracking-tighter">
                  04
                </div>
                <AnimatedSection direction="left" delay={0.2}>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-50 text-primary-600 mb-6 shadow-sm">
                    <Database className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900">
                    4. Akses API Terbuka
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-lg">
                    Data timeseries yang telah diproses langsung tersedia
                    melalui REST API gratis kami. Peneliti di seluruh dunia
                    dapat memintanya untuk pelatihan model, penelitian tesis,
                    atau pembuatan dashboard.
                  </p>
                </AnimatedSection>
              </div>

              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-primary-500 shadow-[0_0_0_4px_rgba(255,255,255,1)] z-10 transition-colors duration-500 group-hover:border-primary-600"></div>

              <div className="md:w-5/12 pl-16 sm:pl-20 md:pr-12 md:pl-0 w-full">
                <AnimatedSection direction="right" delay={0.4}>
                  <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 transform group-hover:scale-105 transition-all duration-500 group-hover:shadow-primary-600/10 flex justify-center">
                    <img
                      src="/illustrations/data-pipeline.png"
                      alt="Data Distribution"
                      className="w-full h-auto rounded-2xl object-cover mix-blend-multiply"
                    />
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </div>
        <WaveDivider />
      </section>

      {/* ═══ ABOUT ═══ */}

      <section ref={missionRef} className="py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <AnimatedSection direction="right">
              <img
                src="/illustrations/open-science.png"
                alt="Open Science Collaboration"
                className="w-full h-auto rounded-xl"
              />
            </AnimatedSection>

            <AnimatedSection direction="left">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-4">
                Misi kami
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-8">
                Bukan produk komersial. <br />
                <span className="text-slate-400 text-lg">
                  Hanya akses data untuk keperluan riset.
                </span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-6">
                AquaFish lahir di laboratorium penelitian akuakultur. Kami
                membutuhkan cara untuk membagikan data sensor kolam kami dengan
                kolaborator, mahasiswa, dan komunitas ilmiah yang lebih luas.
              </p>
              <p className="text-slate-400 leading-relaxed mb-10">
                Jadi kami membangun API publik. Semua data bacaan — suhu, pH,
                oksigen terlarut, salinitas — dapat diakses secara gratis.
                Gunakan data tersebut untuk pelatihan ML, penelitian tesis, atau
                analisis lingkungan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { val: "Gratis", sub: "Akses API" },
                  { val: "100%", sub: "Data Terbuka" },
                  { val: "REST", sub: "Interface" },
                ].map((s) => (
                  <div
                    key={s.sub}
                    className="bg-white border border-slate-100 rounded-xl p-4 text-center shadow-sm"
                  >
                    <p className="text-xl font-bold text-slate-900">{s.val}</p>
                    <p className="text-xs text-slate-400 font-medium mt-1">
                      {s.sub}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <div className="w-full bg-white relative text-gray-800">
        {/* Zigzag Lightning - Light Pattern */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `
        repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(75, 85, 99, 0.08) 20px, rgba(75, 85, 99, 0.08) 21px),
        repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(107, 114, 128, 0.06) 30px, rgba(107, 114, 128, 0.06) 31px),
        repeating-linear-gradient(60deg, transparent, transparent 40px, rgba(55, 65, 81, 0.05) 40px, rgba(55, 65, 81, 0.05) 41px),
        repeating-linear-gradient(150deg, transparent, transparent 35px, rgba(31, 41, 55, 0.04) 35px, rgba(31, 41, 55, 0.04) 36px)
      `,
          }}
        />
        {/* ═══ STEPS ═══ */}
        <section className="py-28">
          <div className="max-w-5xl mx-auto px-6">
            <AnimatedSection direction="up">
              <div className="text-center mb-20">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3">
                  Mulai menggunakan
                </p>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                  Tiga langkah untuk akses API
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-px bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-primary-200 via-primary-300 to-primary-200"
                ></motion.div>
              </div>

              {[
                {
                  step: "01",
                  title: "Daftar",
                  desc: "Buat akun gratis. Anda akan langsung mendapatkan akses tamu ke dashboard kunci API.",
                },
                {
                  step: "02",
                  title: "Buat Token",
                  desc: "Hasilkan kunci API pribadi berawalan AQF_ dari dashboard Anda. Disimpan dengan aman sebagai SHA-256.",
                },
                {
                  step: "03",
                  title: "Kueri Data",
                  desc: "Panggil GET /api/v1/public/sensor-data dengan filter tanggal. Hingga 31 hari data timeseries per permintaan.",
                },
              ].map((s, i) => (
                <AnimatedSection
                  key={s.step}
                  delay={0.2 + i * 0.2}
                  direction="up"
                >
                  <div className="text-center relative">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.4 + i * 0.2,
                        type: "spring",
                        bounce: 0.5,
                      }}
                      className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center text-3xl font-bold text-primary-600 font-mono shadow-sm"
                    >
                      {s.step}
                    </motion.div>
                    <h3 className="text-lg font-bold mb-2 text-slate-900">
                      {s.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ═══ CODE TERMINAL ═══ */}
      <div className="w-full relative">
        {/* Dashed Top Fade Grid */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `
        linear-gradient(to right, #e7e5e4 1px, transparent 1px),
        linear-gradient(to bottom, #e7e5e4 1px, transparent 1px)
      `,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 0 0",
            maskImage: `
        repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
            WebkitMaskImage: `
 repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        />
        <section className="py-20 bg-linear-to-b from-transparent to-slate-50/50 relative z-10">
          <div className="max-w-4xl mx-auto px-6">
            <AnimatedSection direction="up">
              <div className="text-center mb-12">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3">
                  Cobalah
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Ambil data dalam hitungan detik
                </h2>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.2}>
              <div className="relative z-10 mx-auto w-full max-w-3xl">
                {/* Decorative Window (Left) */}
                <div className="absolute inset-0 -translate-x-4 translate-y-4 md:-translate-x-8 md:translate-y-6 -rotate-2 bg-slate-900/40 rounded-2xl border border-slate-800/50 -z-20 backdrop-blur-sm overflow-hidden flex flex-col shadow-xl">
                  <div className="h-11 border-b border-slate-800/50 bg-slate-800/30"></div>
                </div>

                {/* Decorative Window (Right) */}
                <div className="absolute inset-0 translate-x-4 translate-y-4 md:translate-x-8 md:translate-y-6 rotate-2 bg-slate-900/60 rounded-2xl border border-slate-800/50 -z-10 backdrop-blur-sm overflow-hidden flex flex-col shadow-xl">
                  <div className="h-11 border-b border-slate-800/50 bg-slate-800/50"></div>
                </div>

                {/* Main Window */}
                <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl shadow-slate-900/40 relative z-10">
                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-800/80 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-500/90 shadow-[0_0_10px_rgba(244,63,94,0.4)]"></span>
                      <span className="w-3 h-3 rounded-full bg-amber-500/90 shadow-[0_0_10px_rgba(245,158,11,0.4)]"></span>
                      <span className="w-3 h-3 rounded-full bg-emerald-500/90 shadow-[0_0_10px_rgba(16,185,129,0.4)]"></span>
                    </div>
                    <span className="text-xs text-slate-400 font-mono tracking-wider">
                      fetch_sensor_data.py
                    </span>
                    <div className="w-10"></div>
                  </div>
                  <div className="p-6 md:p-8 text-sm font-mono leading-relaxed overflow-x-auto min-h-[450px] md:min-h-[350px]">
                    <div className="text-slate-500 mb-4">
                      # Ambil data timeseries dari AquaFish Public API
                    </div>
                    <TypewriterText
                      speed={15}
                      delay={800}
                      text={`import requests\n\nresponse = requests.get(\n    "https://aquafish.com/api/v1/public/sensor-data",\n    headers={"X-API-Key": "AQF_your_key_here"},\n    params={"start_date": "2026-06-01", "end_date": "2026-06-30"}\n)\n\ndata = response.json()\nprint(f"Fetched {len(data['data'])} records")`}
                    />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </div>

      {/* ═══ CTA & FOOTER WRAPPER ═══ */}
      <div className="min-h-screen flex flex-col">
        {/* ═══ CTA ═══ */}
        <motion.section
          ref={ctaRef}
          animate={{
            backgroundColor: isCtaInView ? "#1d4ed8" : "#ffffff",
            color: isCtaInView ? "#f8fafc" : "#0f172a",
          }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
          className="relative flex-1 flex flex-col justify-center overflow-hidden transition-colors pt-48 md:pt-64"
        >
          {/* Oxygen Bubbles */}
          <AnimatePresence>
            {isCtaInView && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                {[...Array(15)].map((_, i) => {
                  const randomX = Math.random() * 100;
                  return (
                    <motion.div
                      key={`bubble-${i}`}
                      initial={{
                        top: "110%",
                        left: `${randomX}%`,
                        opacity: 0,
                        scale: Math.random() * 0.5 + 0.3,
                      }}
                      animate={{
                        top: "-20%",
                        opacity: [0, 0.5, 0],
                      }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: Math.random() * 4 + 3,
                        repeat: Infinity,
                        delay: Math.random() * 1.5 + 0.8,
                        ease: "easeIn",
                      }}
                      className="absolute w-10 h-10 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm shadow-[inset_0_0_15px_rgba(255,255,255,0.3)]"
                    />
                  );
                })}
              </div>
            )}
          </AnimatePresence>

          <div className="max-w-3xl pt-10 mx-auto px-6 text-center relative z-10 flex-1 flex flex-col justify-center w-full pb-10">
            <AnimatedSection direction="up">
              <motion.h2
                animate={{ color: isCtaInView ? "#ffffff" : "#0f172a" }}
                transition={{ duration: 1.5, delay: 0.3 }}
                className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
              >
                Siap untuk memulai
                <span
                  className={isCtaInView ? "text-sky-300" : "text-primary-600"}
                >
                  ?
                </span>
              </motion.h2>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.15}>
              <motion.p
                animate={{ color: isCtaInView ? "#bfdbfe" : "#64748b" }}
                transition={{ duration: 1.5, delay: 0.3 }}
                className="text-lg mb-10 max-w-xl mx-auto"
              >
                Baik Anda sedang melatih model ML, menulis tesis, atau
                menjelajahi data lingkungan — API kami gratis dan menanti Anda.
              </motion.p>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    to="/register"
                    className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all shadow-lg group ${
                      isCtaInView
                        ? "bg-white text-blue-700 hover:bg-sky-50 shadow-white/20"
                        : "bg-primary-600 hover:bg-primary-700 text-white shadow-primary-600/20"
                    }`}
                  >
                    Buat Akun Gratis{" "}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
                <Link
                  to="/public-access"
                  className={`inline-flex items-center gap-2 px-6 py-4 font-semibold text-sm transition-colors ${
                    isCtaInView
                      ? "text-slate-300 hover:text-white"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Baca dokumentasi API
                </Link>
              </div>
            </AnimatedSection>
          </div>

          {/* Water wave transition into footer */}
          <div className="mt-auto w-full">
            <WaveFooter />
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="bg-primary-900 py-10 shrink-0">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 text-sm font-bold text-primary-200">
              <div className="w-6 h-6 bg-primary-500 rounded-md flex items-center justify-center">
                <Waves className="w-3.5 h-3.5 text-white" />
              </div>
              AquaFish
            </div>
            <p className="text-xs text-primary-300">
              © {new Date().getFullYear()} AquaFish Research Laboratory
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                to="/public-access"
                className="text-primary-300 hover:text-white transition-colors"
              >
                Developer
              </Link>
              <Link
                to="/login"
                className="text-primary-300 hover:text-white transition-colors"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

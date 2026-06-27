import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Waves,
  Terminal,
  Code,
  FileJson,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { AnimatedSection } from "../../components/AnimatedSection";
import { TypewriterText } from "../../components/TypewriterText";
import { motion } from "motion/react";

export default function PublicDocs() {
  const [activeSection, setActiveSection] = useState("introduction");
  const location = useLocation();

  // scroll to top of page after a page transition.
  useLayoutEffect(() => {
    document.documentElement.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-primary-200 selection:text-primary-900">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring", damping: 20 }}
        className="bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-50"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-slate-900"
          >
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Waves className="w-5 h-5 text-white" />
            </div>
            AquaFish
            <span className="font-light text-slate-500">for Developer</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              className="bg-primary-600 hover:bg-primary-700 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors hidden sm:block shadow-sm shadow-primary-600/20"
            >
              Dapatkan API Key
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8 sm:py-16 lg:flex lg:gap-20 items-start relative">
        {/* Sidebar Nav */}
        <aside className="hidden lg:block w-48 shrink-0 sticky top-32">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 px-3">
            Dokumentasi
          </p>
          <nav className="space-y-1 border-l-2 border-slate-100 pl-3 relative">
            <motion.div
              className="absolute left-[-2px] w-[2px] bg-primary-600 rounded-full transition-all duration-300"
              style={{
                top:
                  activeSection === "introduction"
                    ? "0px"
                    : activeSection === "authentication"
                      ? "36px"
                      : "72px",
                height: "36px",
              }}
            />

            <a
              href="#introduction"
              className={`block text-sm font-medium px-3 py-2 rounded-lg transition-colors ${activeSection === "introduction" ? "text-primary-700 bg-primary-50" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"}`}
            >
              Pengantar
            </a>
            <a
              href="#authentication"
              className={`block text-sm font-medium px-3 py-2 rounded-lg transition-colors ${activeSection === "authentication" ? "text-primary-700 bg-primary-50" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"}`}
            >
              Autentikasi
            </a>
            <a
              href="#endpoints"
              className={`block text-sm font-medium px-3 py-2 rounded-lg transition-colors ${activeSection === "endpoints" ? "text-primary-700 bg-primary-50" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"}`}
            >
              Endpoint
            </a>
          </nav>
        </aside>

        {/* Content Area */}
        <div className="flex-1 max-w-3xl space-y-16 sm:space-y-24 pb-20 sm:pb-32">
          <section
            id="introduction"
            className="flex flex-col md:flex-row items-center gap-6 sm:gap-10 scroll-mt-32"
          >
            <div className="flex-1 space-y-6">
              <AnimatedSection direction="up" delay={0.1}>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-600 mb-4">
                    Referensi API
                  </p>
                  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                    AquaFish Public API
                  </h1>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.2}>
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                  Selamat datang di dokumentasi AquaFish Public API. API ini
                  memungkinkan peneliti, data scientist, dan sistem pihak ketiga
                  untuk mengambil data timeseries <em>realtime</em> dari kolam
                  akuakultur IoT eksperimental kami.
                </p>
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.3}>
                <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex items-start gap-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                  >
                    <ShieldCheck className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                  </motion.div>
                  <div>
                    <h4 className="font-bold text-emerald-900 mb-1 text-sm">
                      Aman & Terenkripsi
                    </h4>
                    <p className="text-sm text-emerald-700/80 leading-relaxed font-medium">
                      Semua lalu lintas harus menggunakan HTTPS. Kunci API
                      di-hash melalui SHA-256 pada tingkat basis data untuk
                      memastikan keamanan yang ketat.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </section>

          <hr className="border-slate-100" />

          <section
            id="authentication"
            className="space-y-6 sm:space-y-8 scroll-mt-24 sm:scroll-mt-32"
          >
            <AnimatedSection direction="up">
              <h2 className="text-3xl font-bold tracking-tight">Autentikasi</h2>
              <p className="text-slate-600 text-base leading-relaxed mt-4">
                API menggunakan <strong>Kunci API Khusus</strong> untuk
                autentikasi. Anda dapat menghasilkan kunci API dari Dasbor
                menggunakan akun{" "}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm font-mono text-slate-700">
                  tamu
                </code>
                . Semua kunci diawali dengan <strong>AQF_</strong>.
              </p>
            </AnimatedSection>

            <div>
              <AnimatedSection direction="up">
                <h3 className="text-lg font-bold mb-4">Mengirimkan token</h3>
                <p className="text-slate-500 text-sm mb-6">
                  Anda dapat mengirimkan kunci API menggunakan salah satu dari
                  tiga metode berikut:
                </p>
              </AnimatedSection>

              <div className="grid sm:grid-cols-3 gap-5">
                {[
                  { icon: Code, title: "Header", code: "X-API-Key: AQF_..." },
                  {
                    icon: Terminal,
                    title: "Bearer",
                    code: "Authorization: Bearer AQF_...",
                  },
                  { icon: FileJson, title: "Kueri", code: "?api_key=AQF_..." },
                ].map((method, i) => (
                  <AnimatedSection
                    key={method.title}
                    delay={0.1 * i}
                    direction="up"
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:shadow-slate-200/50 transition-shadow h-full"
                    >
                      <h4 className="font-bold text-sm mb-4 flex items-center gap-2">
                        <method.icon className="w-4 h-4 text-slate-400" />{" "}
                        {method.title}
                      </h4>
                      <code className="text-xs text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg block font-mono break-all">
                        {method.code}
                      </code>
                    </motion.div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>

          <hr className="border-slate-100" />

          <section
            id="endpoints"
            className="space-y-6 sm:space-y-8 scroll-mt-24 sm:scroll-mt-32"
          >
            <AnimatedSection direction="up">
              <h2 className="text-3xl font-bold tracking-tight">Endpoints</h2>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.1}>
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 border-b border-slate-200 p-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-emerald-100 text-emerald-700 font-bold px-3 py-1 rounded-md text-xs tracking-wider">
                      GET
                    </span>
                    <code className="font-mono text-sm font-semibold text-slate-900">
                      /api/v1/public/sensor-data
                    </code>
                  </div>
                </div>

                <div className="p-5 sm:p-8 space-y-10">
                  <div>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 font-medium">
                      Mengambil data sensor timeseries yang direkam oleh
                      perangkat IoT dari semua kolam yang terkait dengan akun
                      Anda.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-sm flex items-center gap-2">
                      <FileJson className="w-4 h-4 text-slate-400" /> Parameter
                      Kueri
                    </h4>
                    <div className="border border-slate-200 rounded-2xl overflow-hidden">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="px-5 py-4 font-semibold text-slate-500">
                              Parameter
                            </th>
                            <th className="px-5 py-4 font-semibold text-slate-500">
                              Tipe
                            </th>
                            <th className="px-5 py-4 font-semibold text-slate-500">
                              Deskripsi
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <tr>
                            <td className="px-5 py-4 font-mono font-medium text-slate-700">
                              start_date
                            </td>
                            <td className="px-5 py-4 text-slate-500 text-xs">
                              string (YYYY-MM-DD)
                            </td>
                            <td className="px-5 py-4 text-slate-600 text-xs leading-relaxed font-medium">
                              Opsional. Tanggal mulai untuk data. Secara default
                              adalah 30 hari sebelum <code>end_date</code> jika
                              dihilangkan.
                            </td>
                          </tr>
                          <tr>
                            <td className="px-5 py-4 font-mono font-medium text-slate-700">
                              end_date
                            </td>
                            <td className="px-5 py-4 text-slate-500 text-xs">
                              string (YYYY-MM-DD)
                            </td>
                            <td className="px-5 py-4 text-slate-600 text-xs leading-relaxed font-medium">
                              Opsional. Tanggal akhir untuk data. Secara default
                              adalah hari ini jika dihilangkan.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="bg-amber-50 border border-amber-200 text-amber-900 p-5 rounded-2xl text-sm flex items-start gap-4 mt-4"
                    >
                      <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
                      <div>
                        <p className="font-bold mb-1.5">
                          Batasan Rentang Tanggal (1 Bulan)
                        </p>
                        <p className="text-amber-700/90 leading-relaxed text-xs font-medium">
                          Untuk menjaga kinerja server pada dataset besar,
                          perbedaan maksimum antara <code>start_date</code> dan{" "}
                          <code>end_date</code> dibatasi ketat pada{" "}
                          <strong>31 hari</strong>. Permintaan yang melebihi
                          batas ini akan mengembalikan kesalahan 400 Bad
                          Request.
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-sm flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-slate-400" /> Contoh
                      Permintaan (cURL)
                    </h4>
                    <div className="bg-slate-950 text-slate-300 p-6 rounded-2xl font-mono text-sm overflow-x-auto border border-slate-800 shadow-inner">
                      <TypewriterText
                        speed={20}
                        delay={500}
                        text={`curl -X GET "https://api.aquafish.com/api/v1/public/sensor-data" \\\n    -H "Accept: application/json" \\\n    -H "X-API-Key: AQF_a1b2c3d4e5f6g7h8i9j0"`}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-sm flex items-center gap-2">
                      <FileJson className="w-4 h-4 text-slate-400" /> Contoh
                      Respons (200 OK)
                    </h4>
                    <div className="bg-slate-950 text-slate-300 p-6 rounded-2xl font-mono text-sm overflow-x-auto border border-slate-800 shadow-inner">
                      <pre>
                        <code>
                          &#123;
                          <span className="text-emerald-400">
                            "success"
                          </span>: <span className="text-blue-400">true</span>,
                          <span className="text-emerald-400">"message"</span>:{" "}
                          <span className="text-amber-300">
                            "Sensor data retrieved successfully"
                          </span>
                          ,<span className="text-emerald-400">"data"</span>: [
                          <AnimatedSection
                            direction="left"
                            delay={0.2}
                            viewportOnce={false}
                          >
                            &#123;
                            <span className="text-emerald-400">"id"</span>:{" "}
                            <span className="text-amber-300">
                              "9b12f45c-..."
                            </span>
                            ,<span className="text-emerald-400">"pool_id"</span>
                            :{" "}
                            <span className="text-amber-300">
                              "9b12e34a-..."
                            </span>
                            ,
                            <span className="text-emerald-400">
                              "temperature"
                            </span>
                            : <span className="text-fuchsia-400">28.5</span>,
                            <span className="text-emerald-400">"ph_level"</span>
                            : <span className="text-fuchsia-400">7.2</span>,
                            <span className="text-emerald-400">"salinity"</span>
                            : <span className="text-fuchsia-400">15.0</span>,
                            <span className="text-emerald-400">
                              "dissolved_oxygen"
                            </span>
                            : <span className="text-fuchsia-400">6.8</span>,
                            <span className="text-emerald-400">"ammonia"</span>:{" "}
                            <span className="text-fuchsia-400">0.02</span>,
                            <span className="text-emerald-400">
                              "recorded_at"
                            </span>
                            :{" "}
                            <span className="text-amber-300">
                              "2026-06-26T10:05:00Z"
                            </span>
                            &#125;
                          </AnimatedSection>
                          ] &#125;
                        </code>
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* Footer CTA */}
          <AnimatedSection direction="up">
            <div className="bg-slate-950 text-white p-8 md:p-12 rounded-3xl mt-20 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-slate-900/20 border border-slate-800 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-transparent pointer-events-none"></div>
              <div className="relative z-10 text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">
                  Siap mulai menarik data?
                </h3>
                <p className="text-slate-400 text-sm font-medium">
                  Daftar untuk akun gratis guna membuat kunci API Anda.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative z-10"
              >
                <Link
                  to="/register"
                  className="bg-white text-slate-900 font-bold px-8 py-4 rounded-xl transition-colors flex items-center gap-2 shrink-0 text-sm group"
                >
                  Buat Akun{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </main>
    </div>
  );
}

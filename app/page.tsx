"use client";

import type { Variants } from "motion/react";
import { motion, useMotionValue, useTransform, animate, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ArrowRight, Target, TrendingUp, Landmark, Users, Quote, MessageCircle } from "lucide-react";
import { useRef, useEffect } from "react";

// Animations
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

// Counter Component
function Counter({ from = 0, to, duration = 2 }: { from?: number, to: number, duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration, ease: "easeOut" });
      return controls.stop;
    }
  }, [count, isInView, to, duration]);

  return <motion.span ref={nodeRef}>{rounded}</motion.span>;
}

// Shared button class styles based on the Design System
const btnPrimary = "bg-secondary text-on-secondary px-md py-sm font-mono text-[12px] font-medium tracking-[0.1em] uppercase transition-colors hover:brightness-110 inline-flex items-center justify-center cursor-pointer select-none";
const btnGhost = "text-primary font-mono text-[12px] font-medium tracking-[0.1em] uppercase relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform hover:after:origin-bottom-left hover:after:scale-x-100 pb-[2px] inline-flex items-center gap-xs cursor-pointer select-none";

export default function Page() {
  return (
    <main className="min-h-screen bg-surface">
      {/* TopNavBar */}
      <nav className="bg-surface/80 dark:bg-surface-container-low/80 backdrop-blur-md sticky top-0 w-full z-50 border-b border-primary/10 transition-all duration-300 ease-in-out">
        <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative">
          <Link href="#" className="flex items-center">
            <img 
              alt="MSN Wordmark Logo" 
              className="h-8 object-contain" 
              src="https://lh3.googleusercontent.com/aida/AP1WRLvkiWHalJDHKoA8CDEGT1hDQUMO7uZAR41cfgd4cgJGLV0H9hacBy6t6CXkPWySzGUi08Uy8gVivIxlifN2IZTPq3Lj5HRXK1OnTG-Zrh0iLwXf83Fy_zqJsmZX_5MD7OILjN3bj7SUjci2vPF1X4_HGNdhQaWbYEC8I4sZNWRvg3eUpr3bmhisI-4Jl_ko8TVhq8ozXPM3_mN9QOO15K0xgxqH29D6m5SiMpdH_y8TgVG3hVrLjjVqI4sx" 
            />
          </Link>
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 space-x-md font-mono text-[12px] font-medium tracking-[0.1em] uppercase">
            <Link href="#layanan" className="text-on-surface-variant hover:text-primary transition-colors">Layanan</Link>
            <Link href="#tentang-kami" className="text-on-surface-variant hover:text-primary transition-colors">Tentang Kami</Link>
            <Link href="#klien" className="text-on-surface-variant hover:text-primary transition-colors">Klien</Link>
            <Link href="#kontak" className="text-on-surface-variant hover:text-primary transition-colors">Kontak</Link>
          </div>
          <Link href="#kontak" className={`${btnPrimary} hidden md:inline-flex`}>
            Konsultasi Gratis
          </Link>
          {/* Mobile Menu Button */}
          <button className="md:hidden text-primary p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop py-xl max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-lg items-center min-h-[80vh]">
        <motion.div 
          variants={fadeInUp} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }} 
          className="flex flex-col items-start gap-md"
        >
          <span className="font-mono text-[12px] font-medium leading-[1.2] tracking-[0.1em] uppercase text-on-surface-variant">
            TRUSTED SINCE 2018
          </span>
          <h1 className="font-display text-[40px] md:text-[64px] font-bold leading-[1.2] md:leading-[1.1] tracking-[-0.01em] md:tracking-[-0.02em] text-primary">
            Kami Bantu Bisnis Anda Tumbuh, Lebih Cepat.
          </h1>
          <p className="font-sans text-[18px] font-normal leading-[1.6] text-on-surface-variant w-full pr-4 md:pr-0">
            Pendekatan strategis yang didesain khusus untuk mengoptimalkan operasional dan meningkatkan profitabilitas perusahaan Anda. Solusi komprehensif dari pakar industri.
          </p>
          <div className="flex flex-col sm:flex-row gap-sm mt-sm w-full sm:w-auto items-start sm:items-center">
            <Link href="#kontak" className={`${btnPrimary} w-full sm:w-auto text-center`}>Mulai Konsultasi</Link>
            <Link href="#layanan" className={btnGhost}>
              Lihat Layanan Kami <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-lg pt-md border-t border-primary/10 w-full flex gap-md font-sans text-[14px] font-normal leading-[1.5] text-on-surface-variant">
            <div className="flex flex-col">
              <span className="text-primary font-bold text-[16px]">50+</span>
              <span>Klien</span>
            </div>
            <div className="w-px bg-primary/10"></div>
            <div className="flex flex-col">
              <span className="text-primary font-bold text-[16px]">6 Tahun</span>
              <span>Pengalaman</span>
            </div>
            <div className="w-px bg-primary/10"></div>
            <div className="flex flex-col">
              <span className="text-primary font-bold text-[16px]">3</span>
              <span>Kota</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          variants={fadeInUp} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }} 
          className="relative h-[400px] md:h-[500px] w-full border border-primary/10"
        >
          <Image 
            alt="Professional, editorial-style photo of a modern, minimal office" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLsyKP5xq1Wb4YZ0ynQ6m5jsXDmJB-1d6L5za3r7WSu4tZjIjWI8pE-hynw1n2FpdKckNnHk3ZSR9ZDkDtnZpteRjKR0wFXtTnBzHN8IAhbGb5AlnBR032nmCatWrTUtRq6WJv8oIPVhDbX7mFDXY0UhubkvgtDFmstF9NlaiJvV3vnUeqbKXKEoTskB7Gzc_NXtLAVwGMWrHFPGfid7JGUUhczhGYZKMSlseyq7qQ1obA86zuTbYtFVRsEL"
            fill
            className="object-cover" 
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-on-primary py-lg">
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }} 
          className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-md divide-x divide-on-primary/20 text-center"
        >
          <motion.div variants={fadeInUp} className="flex flex-col gap-xs p-md">
            <span className="font-display text-[48px] font-semibold leading-[1.2] text-secondary">
              <Counter to={50} />+
            </span>
            <span className="font-sans text-[14px] font-normal leading-[1.5] text-on-primary/70">Klien Aktif</span>
          </motion.div>
          <motion.div variants={fadeInUp} className="flex flex-col gap-xs p-md">
            <span className="font-display text-[48px] font-semibold leading-[1.2] text-secondary">
              Rp <Counter to={200} />M+
            </span>
            <span className="font-sans text-[14px] font-normal leading-[1.5] text-on-primary/70">Saved</span>
          </motion.div>
          <motion.div variants={fadeInUp} className="flex flex-col gap-xs p-md">
            <span className="font-display text-[48px] font-semibold leading-[1.2] text-secondary">
              <Counter to={95} />%
            </span>
            <span className="font-sans text-[14px] font-normal leading-[1.5] text-on-primary/70">Retention Rate</span>
          </motion.div>
          <motion.div variants={fadeInUp} className="flex flex-col gap-xs p-md">
            <span className="font-display text-[48px] font-semibold leading-[1.2] text-secondary">
              <Counter to={6} />
            </span>
            <span className="font-sans text-[14px] font-normal leading-[1.5] text-on-primary/70">Tahun Beroperasi</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Tentang Kami Section */}
      <section id="tentang-kami" className="py-xl max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-1 md:grid-cols-2 gap-lg items-center">
          <div>
            <span className="font-mono text-[12px] font-medium leading-[1.2] tracking-[0.1em] uppercase text-on-surface-variant block mb-xs">
              TENTANG KAMI
            </span>
            <h2 className="font-display text-[48px] font-semibold leading-[1.2] text-primary mb-md">
              Dedikasi Kami pada Pertumbuhan Berkelanjutan.
            </h2>
          </div>
          <div>
            <p className="font-sans text-[16px] font-normal leading-[1.6] text-on-surface-variant mb-md">
              Sejak 2018, kami telah bermitra dengan puluhan perusahaan untuk menyelesaikan tantangan bisnis paling kompleks. Tim konsultan kami membawa pengalaman dari berbagai industri untuk menciptakan solusi yang bukan hanya inovatif, tetapi juga dapat dieksekusi dengan baik.
            </p>
            <p className="font-sans text-[16px] font-normal leading-[1.6] text-on-surface-variant">
              Fokus kami adalah hasil nyata. Kami tidak sekadar memberikan rekomendasi; kami berdiri bersama Anda untuk memastikan setiap strategi diimplementasikan hingga mencapai metrik keberhasilan yang disepakati.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-xl max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <motion.div 
          variants={fadeInUp} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }} 
          className="mb-lg flex flex-col md:flex-row justify-between items-start md:items-end gap-md"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-[12px] font-medium leading-[1.2] tracking-[0.1em] uppercase text-on-surface-variant block mb-xs">
              LAYANAN KAMI
            </span>
            <h2 className="font-display text-[48px] font-semibold leading-[1.2] text-primary">
              Solusi Komprehensif untuk Pertumbuhan Bisnis
            </h2>
          </div>
          <Link href="#kontak" className={btnGhost}>
            Konsultasi Sekarang <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
        
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }} 
          className="grid grid-cols-1 md:grid-cols-2 gap-md"
        >
          {/* Service 1 */}
          <motion.div variants={fadeInUp} className="group p-lg border border-primary/10 hover:bg-surface-dim transition-colors duration-300">
            <div className="w-12 h-12 bg-primary text-on-primary rounded-none flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[24px] font-semibold leading-[1.4] text-primary mb-sm">Business Strategy</h3>
            <p className="font-sans text-[16px] font-normal leading-[1.6] text-on-surface-variant mb-md">
              Pengembangan strategi jangka panjang yang selaras dengan visi perusahaan, identifikasi peluang pasar baru, dan mitigasi risiko.
            </p>
            <Link href="#" className="inline-flex items-center gap-xs text-primary font-medium group-hover:translate-x-2 transition-transform">
              Pelajari Lebih Lanjut <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Service 2 */}
          <motion.div variants={fadeInUp} className="group p-lg border border-primary/10 hover:bg-surface-dim transition-colors duration-300">
            <div className="w-12 h-12 bg-primary text-on-primary rounded-none flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[24px] font-semibold leading-[1.4] text-primary mb-sm">Operational Efficiency</h3>
            <p className="font-sans text-[16px] font-normal leading-[1.6] text-on-surface-variant mb-md">
              Optimalisasi proses bisnis, reduksi biaya operasional, dan implementasi teknologi untuk meningkatkan produktivitas tim.
            </p>
            <Link href="#" className="inline-flex items-center gap-xs text-primary font-medium group-hover:translate-x-2 transition-transform">
              Pelajari Lebih Lanjut <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Service 3 */}
          <motion.div variants={fadeInUp} className="group p-lg border border-primary/10 hover:bg-surface-dim transition-colors duration-300">
            <div className="w-12 h-12 bg-primary text-on-primary rounded-none flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
              <Landmark className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[24px] font-semibold leading-[1.4] text-primary mb-sm">Financial Advisory</h3>
            <p className="font-sans text-[16px] font-normal leading-[1.6] text-on-surface-variant mb-md">
              Restrukturisasi keuangan, analisis investasi, dan perencanaan modal untuk memastikan stabilitas dan likuiditas perusahaan.
            </p>
            <Link href="#" className="inline-flex items-center gap-xs text-primary font-medium group-hover:translate-x-2 transition-transform">
              Pelajari Lebih Lanjut <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Service 4 */}
          <motion.div variants={fadeInUp} className="group p-lg border border-primary/10 hover:bg-surface-dim transition-colors duration-300">
            <div className="w-12 h-12 bg-primary text-on-primary rounded-none flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[24px] font-semibold leading-[1.4] text-primary mb-sm">HR Development</h3>
            <p className="font-sans text-[16px] font-normal leading-[1.6] text-on-surface-variant mb-md">
              Perancangan struktur organisasi, sistem KPI, dan program pengembangan kapasitas kepemimpinan bagi manajemen tingkat atas.
            </p>
            <Link href="#" className="inline-flex items-center gap-xs text-primary font-medium group-hover:translate-x-2 transition-transform">
              Pelajari Lebih Lanjut <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Client Logos & Testimonial Section */}
      <section id="klien" className="py-xl bg-surface-bright border-t border-primary/5">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="text-center mb-lg">
            <span className="font-mono text-[12px] font-medium leading-[1.2] tracking-[0.1em] uppercase text-on-surface-variant block mb-md">
              DIPERCAYA OLEH PERUSAHAAN TERKEMUKA
            </span>
            <div className="marquee-container py-md marquee-mask w-full mx-auto relative overflow-hidden">
              <div className="animate-marquee inline-flex w-max items-center">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex">
                    <img alt="Client Logo 1" className="flex-shrink-0 w-[160px] h-[80px] object-cover mx-10 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300" src="https://i.pinimg.com/736x/a8/a9/7e/a8a97e58035d5e49bb5c107754e0107d.jpg" referrerPolicy="no-referrer" />
                    <img alt="Client Logo 2" className="flex-shrink-0 w-[160px] h-[80px] object-cover mx-10 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300" src="https://i.pinimg.com/736x/f5/fa/c3/f5fac3f7f1ef84064448309fb696230b.jpg" referrerPolicy="no-referrer" />
                    <img alt="Client Logo 3" className="flex-shrink-0 w-[160px] h-[80px] object-cover mx-10 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300" src="https://i.pinimg.com/736x/c6/81/28/c6812838c495e5a7bc2af1d418b8f53b.jpg" referrerPolicy="no-referrer" />
                    <img alt="Client Logo 4" className="flex-shrink-0 w-[160px] h-[80px] object-cover mx-10 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300" src="https://i.pinimg.com/736x/99/ea/a6/99eaa658dbec8f5e9e3e18bfadb2de89.jpg" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="absolute top-0 right-0 h-full w-12 bg-gradient-to-l from-surface-bright to-transparent pointer-events-none"></div>
              <div className="absolute top-0 left-0 h-full w-12 bg-gradient-to-r from-surface-bright to-transparent pointer-events-none"></div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="mt-xl max-w-4xl mx-auto text-center">
            <Quote className="w-10 h-10 text-secondary mx-auto mb-md" />
            <blockquote className="font-display text-[32px] font-semibold leading-[1.3] text-primary mb-lg">
              &quot;MSN tidak hanya memberikan saran teoretis, tetapi mereka terjun langsung membantu implementasi. Dalam 6 bulan, efisiensi operasional kami meningkat 40% dan profit margin tumbuh signifikan.&quot;
            </blockquote>
            <div className="flex items-center justify-center gap-sm">
              <div className="w-12 h-12 bg-surface-variant rounded-full overflow-hidden">
                <Image 
                  alt="Budi Santoso" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwDZlzm4tYE6WzQOyEwFRXJthE3Q-Y6S0vTEGgFBkGGVpUlPJbODnNKtckJejCgpG_W-Fy5fzCZJXbl_ohzC5qlLXuzTrhjSsI9s2gt1NMXrz3_ewjcL9nvYVV1WMo8qrsl67t6w-uX0PEfR_D6NUv7UV_v7WfSa59IhHmv3nOugwuA_IiSVX-f_UXQ5OqSXkAqTUOhcPtxFfqleszoCiAdH_lpqnuIuv6cnehC4OcwJYWt4j3Yt8jtVgD1Dd30-So99YXhSBhcLJe"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-left">
                <p className="font-sans text-[16px] font-bold leading-[1.6] text-primary">Budi Santoso</p>
                <p className="font-sans text-[14px] font-normal leading-[1.5] text-on-surface-variant">CEO, Nexus Group</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="bg-primary py-xl flex flex-col items-center text-center px-margin-mobile md:px-margin-desktop space-y-lg">
        <h2 className="font-display text-[32px] font-semibold leading-[1.3] text-on-primary">
          Siap Membawa Bisnis Anda ke Level Berikutnya?
        </h2>
        <p className="font-sans text-[16px] font-normal leading-[1.6] text-on-primary-container">
          Konsultasi pertama gratis. Mari diskusikan potensi pertumbuhan Anda.
        </p>
        <Link href="#kontak" className={`${btnPrimary} mt-md gap-xs`}>
          Hubungi Kami Sekarang <ArrowRight className="w-4 h-4" />
        </Link>
        <div className="w-full h-px bg-on-primary-container/20 my-lg max-w-container-max mx-auto"></div>
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-container-max mx-auto gap-md">
          <p className="font-sans text-[14px] font-normal leading-[1.5] text-on-primary-container">
            © 2024 PT Mitra Solusi Nusantara. All rights reserved.
          </p>
          <div className="flex gap-md font-sans text-[14px] font-normal leading-[1.5]">
            <Link href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors">Layanan Konsultasi</Link>
            <Link href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors">Kebijakan Privasi</Link>
            <Link href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors">Syarat &amp; Ketentuan</Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <Link 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-lg right-lg bg-[#25D366] text-white p-sm rounded-none shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </Link>
    </main>
  );
}

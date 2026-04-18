// PADCHAFOTO - Home Page
// Design: Dark Luxury Editorial — Playfair Display + DM Sans, Gold accent #C9A96E

import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { ChevronDown, Camera, Heart, Star, Award } from 'lucide-react';
import { getPortfolioData, CATEGORY_LABELS } from '@/lib/portfolioData';
import type { PortfolioJob } from '@/lib/portfolioData';

const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/hero-wedding-ZFHPvxpvFYwvzLBoUXfRyN.webp';
const MONK_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/hero-monk-W7y43xM2rkYRGp68kQXdeq.webp';
const CEREMONY_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/portfolio-ceremony-1-7crcCJdxjmt5yWzQDCMScA.webp';
const WEDDING_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/portfolio-wedding-1-QiaCxqQbukugBr5Z3LagqS.webp';

const stats = [
  { icon: Camera, value: '200+', label: 'งานที่ผ่านมา' },
  { icon: Heart, value: '150+', label: 'คู่บ่าวสาว' },
  { icon: Star, value: '5.0', label: 'คะแนนรีวิว' },
  { icon: Award, value: '5+', label: 'ปีประสบการณ์' },
];

const services = [
  {
    title: 'งานแต่งงาน',
    desc: 'บันทึกทุกช่วงเวลาพิเศษของวันแต่งงาน ตั้งแต่พิธีหมั้นจนถึงงานเลี้ยง',
    img: WEDDING_IMG,
    href: '/portfolio?category=wedding',
    tag: 'WEDDING',
  },
  {
    title: 'งานบวช',
    desc: 'ถ่ายทอดความศักดิ์สิทธิ์และความอบอุ่นของพิธีบวชนาค',
    img: MONK_IMG,
    href: '/portfolio?category=ordination',
    tag: 'ORDINATION',
  },
  {
    title: 'งานพิธี',
    desc: 'ครบทุกงานพิธีสำคัญ ขึ้นบ้านใหม่ ครบรอบ วันเกิด และอื่นๆ',
    img: CEREMONY_IMG,
    href: '/portfolio?category=ceremony',
    tag: 'CEREMONY',
  },
];

function useIntersectionObserver(ref: React.RefObject<Element | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return visible;
}

export default function Home() {
  const statsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const statsVisible = useIntersectionObserver(statsRef);
  const servicesVisible = useIntersectionObserver(servicesRef);
  const portfolioVisible = useIntersectionObserver(portfolioRef);

  const [recentJobs, setRecentJobs] = useState<PortfolioJob[]>([]);
  useEffect(() => {
    const data = getPortfolioData();
    setRecentJobs(data.jobs.slice(0, 6));
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={HERO_BG}
            alt="Hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0A0A0A]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-6 animate-fade-up">
            ช่างภาพบุรีรัมย์ · Professional Photography
          </p>
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-7xl lg:text-8xl font-bold text-white leading-none mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            PADCHA
            <span className="text-gradient-gold italic">FOTO</span>
          </h1>
          <p className="text-white/60 text-base sm:text-lg font-['DM_Sans'] font-light leading-relaxed mb-10 max-w-xl mx-auto animate-fade-up" style={{ animationDelay: '0.2s' }}>
            บันทึกทุกช่วงเวลาพิเศษของคุณ<br className="hidden sm:block" />
            งานแต่งงาน · งานบวช · งานพิธี
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link
              href="/portfolio"
              className="px-8 py-3.5 bg-[#C9A96E] text-black text-sm tracking-widest uppercase font-['DM_Sans'] font-medium hover:bg-[#D4B87A] transition-all duration-300 hover:shadow-lg hover:shadow-[#C9A96E]/20"
            >
              ดูผลงาน
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 border border-white/30 text-white text-sm tracking-widest uppercase font-['DM_Sans'] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300"
            >
              จองคิว
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-['DM_Sans']">Scroll</span>
          <ChevronDown size={16} className="text-white/30" />
        </div>
      </section>

      {/* ── STATS ── */}
      <section ref={statsRef} className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center transition-all duration-700 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <stat.icon size={20} className="text-[#C9A96E] mx-auto mb-3" />
                <div className="font-['Playfair_Display'] text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans']">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section ref={servicesRef} className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-3">บริการของเรา</p>
            <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white">
              Services
            </h2>
            <div className="gold-divider w-24 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <Link
                key={svc.tag}
                href={svc.href}
                className={`group relative overflow-hidden aspect-[3/4] block transition-all duration-700 ${servicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <img
                  src={svc.img}
                  alt={svc.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-[#C9A96E]/0 group-hover:bg-[#C9A96E]/10 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[#C9A96E] text-[10px] tracking-[0.4em] uppercase font-['DM_Sans'] mb-2">{svc.tag}</p>
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-2">{svc.title}</h3>
                  <p className="text-white/60 text-sm font-['DM_Sans'] leading-relaxed">{svc.desc}</p>
                  <div className="mt-4 flex items-center gap-2 text-[#C9A96E] text-xs tracking-widest uppercase font-['DM_Sans'] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>ดูผลงาน</span>
                    <span>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── RECENT PORTFOLIO ── */}
      <section ref={portfolioRef} className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16 gap-4">
            <div>
              <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-3">ผลงานล่าสุด</p>
              <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white">
                Recent Work
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-white/50 text-sm tracking-widest uppercase font-['DM_Sans'] hover:text-[#C9A96E] transition-colors duration-300 flex items-center gap-2 whitespace-nowrap"
            >
              ดูทั้งหมด <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentJobs.map((job, i) => (
              <Link
                key={job.id}
                href={`/portfolio/${job.id}`}
                className={`group relative overflow-hidden aspect-[4/3] block transition-all duration-700 ${portfolioVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <img
                  src={job.coverPhoto}
                  alt={job.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                  <p className="text-[#C9A96E] text-[10px] tracking-[0.3em] uppercase font-['DM_Sans'] mb-1">
                    {CATEGORY_LABELS[job.category]}
                  </p>
                  <h3 className="font-['Playfair_Display'] text-lg font-semibold text-white">{job.title}</h3>
                </div>
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-black/60 backdrop-blur-sm text-[#C9A96E] text-[10px] tracking-[0.2em] uppercase font-['DM_Sans'] px-3 py-1">
                    {CATEGORY_LABELS[job.category]}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-32 relative overflow-hidden"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/bg-texture-aUMw7EjxuKhFwhnLS6ufoQ.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-4">พร้อมบันทึกช่วงเวลาพิเศษ</p>
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mb-6">
            ติดต่อจองคิว<br />
            <span className="text-gradient-gold italic">วันนี้</span>
          </h2>
          <p className="text-white/50 font-['DM_Sans'] mb-10 leading-relaxed">
            ราคาเป็นกันเอง บริการประทับใจ<br />
            พร้อมให้บริการทั่วจังหวัดบุรีรัมย์และใกล้เคียง
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-[#C9A96E] text-black text-sm tracking-widest uppercase font-['DM_Sans'] font-medium hover:bg-[#D4B87A] transition-all duration-300 hover:shadow-xl hover:shadow-[#C9A96E]/30"
          >
            ติดต่อเลย
          </Link>
        </div>
      </section>
    </div>
  );
}

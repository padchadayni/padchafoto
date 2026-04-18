// PADCHAFOTO - Portfolio Page
// Design: Dark Luxury Editorial — Masonry grid, category filter

import { useState, useEffect, useCallback } from 'react';
import { Link, useSearch } from 'wouter';
import { getPortfolioData, CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/portfolioData';
import type { PortfolioJob, PhotoCategory } from '@/lib/portfolioData';

const CATEGORIES: Array<{ key: 'all' | PhotoCategory; label: string; icon: string }> = [
  { key: 'all', label: 'ทั้งหมด', icon: '✦' },
  { key: 'wedding', label: 'งานแต่งงาน', icon: '💍' },
  { key: 'ordination', label: 'งานบวช', icon: '🙏' },
  { key: 'ceremony', label: 'งานพิธี', icon: '🎊' },
  { key: 'portrait', label: 'ถ่ายภาพบุคคล', icon: '📸' },
];

export default function Portfolio() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialCategory = (params.get('category') as PhotoCategory) || 'all';

  const [activeCategory, setActiveCategory] = useState<'all' | PhotoCategory>(initialCategory);
  const [jobs, setJobs] = useState<PortfolioJob[]>([]);
  const [filtered, setFiltered] = useState<PortfolioJob[]>([]);

  useEffect(() => {
    const data = getPortfolioData();
    setJobs(data.jobs);
  }, []);

  useEffect(() => {
    if (activeCategory === 'all') {
      setFiltered(jobs);
    } else {
      setFiltered(jobs.filter((j) => j.category === activeCategory));
    }
  }, [activeCategory, jobs]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-20">
      {/* Header */}
      <section className="py-20 text-center relative">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/bg-texture-aUMw7EjxuKhFwhnLS6ufoQ.webp)`,
            backgroundSize: 'cover',
          }}
        />
        <div className="relative z-10">
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-3">ผลงานของเรา</p>
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-white mb-4">
            Portfolio
          </h1>
          <div className="gold-divider w-24 mx-auto mb-6" />
          <p className="text-white/50 font-['DM_Sans']">
            ผลงานที่ผ่านมาทั้งหมด {jobs.length} งาน
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-4 max-w-7xl mx-auto mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-2 px-5 py-2.5 text-sm font-['DM_Sans'] tracking-wider transition-all duration-300 ${
                activeCategory === cat.key
                  ? 'bg-[#C9A96E] text-black'
                  : 'border border-white/10 text-white/60 hover:border-[#C9A96E]/50 hover:text-white'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              {cat.key !== 'all' && (
                <span className={`text-xs ${activeCategory === cat.key ? 'text-black/60' : 'text-white/30'}`}>
                  ({jobs.filter((j) => j.category === cat.key).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="px-4 max-w-7xl mx-auto pb-24">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-white/30 font-['DM_Sans']">ยังไม่มีผลงานในหมวดหมู่นี้</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((job, i) => (
              <Link
                key={job.id}
                href={`/portfolio/${job.id}`}
                className="group relative overflow-hidden block bg-[#0E0E0E] border border-white/5 hover:border-[#C9A96E]/30 transition-all duration-500"
                style={{
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                {/* Cover Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={job.coverPhoto}
                    alt={job.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#C9A96E] text-[10px] tracking-[0.3em] uppercase font-['DM_Sans']">
                      {CATEGORY_ICONS[job.category]} {CATEGORY_LABELS[job.category]}
                    </span>
                    <span className="text-white/30 text-xs font-['DM_Sans']">
                      {new Date(job.date).toLocaleDateString('th-TH', { year: 'numeric', month: 'short' })}
                    </span>
                  </div>
                  <h3 className="font-['Playfair_Display'] text-lg font-semibold text-white group-hover:text-[#C9A96E] transition-colors duration-300">
                    {job.title}
                  </h3>
                  {job.description && (
                    <p className="text-white/40 text-sm font-['DM_Sans'] mt-1 line-clamp-2">{job.description}</p>
                  )}
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-white/30 text-xs font-['DM_Sans']">
                      {job.photos.length} รูป
                    </span>
                    <span className="text-[#C9A96E] text-xs font-['DM_Sans'] tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      ดูแกลเลอรี่ →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

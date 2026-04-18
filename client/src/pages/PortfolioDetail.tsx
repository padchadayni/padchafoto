// PADCHAFOTO - Portfolio Detail Page with Lightbox Gallery
// Design: Dark Luxury Editorial

import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'wouter';
import { ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { getJobById, CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/portfolioData';
import type { PortfolioJob, Photo } from '@/lib/portfolioData';

export default function PortfolioDetail() {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<PortfolioJob | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    if (id) {
      const found = getJobById(id);
      setJob(found || null);
    }
  }, [id]);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  }, []);

  const prevPhoto = useCallback(() => {
    if (!job) return;
    setLightboxIndex((i) => (i - 1 + job.photos.length) % job.photos.length);
  }, [job]);

  const nextPhoto = useCallback(() => {
    if (!job) return;
    setLightboxIndex((i) => (i + 1) % job.photos.length);
  }, [job]);

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, closeLightbox, prevPhoto, nextPhoto]);

  if (!job) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/40 font-['DM_Sans'] mb-4">ไม่พบผลงานที่ต้องการ</p>
          <Link href="/portfolio" className="text-[#C9A96E] text-sm font-['DM_Sans'] hover:underline">
            ← กลับไปหน้าผลงาน
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-20">
      {/* Back + Header */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-white/40 text-sm font-['DM_Sans'] hover:text-[#C9A96E] transition-colors duration-300 mb-8"
        >
          <ArrowLeft size={14} />
          กลับไปหน้าผลงาน
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-2">
              {CATEGORY_ICONS[job.category]} {CATEGORY_LABELS[job.category]}
            </p>
            <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mb-2">
              {job.title}
            </h1>
            {job.description && (
              <p className="text-white/50 font-['DM_Sans'] mt-2">{job.description}</p>
            )}
          </div>
          <div className="text-right">
            <p className="text-white/30 text-sm font-['DM_Sans']">
              {new Date(job.date).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <p className="text-white/30 text-sm font-['DM_Sans'] mt-1">
              {job.photos.length} รูปภาพ
            </p>
          </div>
        </div>

        <div className="gold-divider mt-8" />
      </section>

      {/* Cover Photo */}
      <section className="px-4 max-w-7xl mx-auto mb-8">
        <div
          className="relative aspect-[16/7] overflow-hidden cursor-pointer group"
          onClick={() => openLightbox(0)}
        >
          <img
            src={job.coverPhoto}
            alt={job.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
            <ZoomIn size={32} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="px-4 max-w-7xl mx-auto pb-24">
        {job.photos.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-white/30 font-['DM_Sans']">ยังไม่มีรูปภาพในงานนี้</p>
          </div>
        ) : (
          <div className="masonry-grid">
            {job.photos.map((photo, i) => (
              <div
                key={photo.id}
                className="masonry-item group relative overflow-hidden cursor-pointer"
                onClick={() => openLightbox(i)}
              >
                <img
                  src={photo.url}
                  alt={photo.caption || `Photo ${i + 1}`}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-3">
                  {photo.caption && (
                    <p className="text-white text-xs font-['DM_Sans'] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {photo.caption}
                    </p>
                  )}
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn size={16} className="text-white" />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox */}
      {lightboxOpen && job.photos.length > 0 && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/40 text-sm font-['DM_Sans']">
            {lightboxIndex + 1} / {job.photos.length}
          </div>

          {/* Prev */}
          {job.photos.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
              className="absolute left-4 z-10 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white border border-white/10 hover:border-white/30 transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* Image */}
          <div
            className="max-w-5xl max-h-[85vh] mx-16 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={job.photos[lightboxIndex].url}
              alt={job.photos[lightboxIndex].caption || ''}
              className="max-w-full max-h-[75vh] object-contain"
            />
            {job.photos[lightboxIndex].caption && (
              <p className="text-white/50 text-sm font-['DM_Sans'] mt-4 text-center">
                {job.photos[lightboxIndex].caption}
              </p>
            )}
          </div>

          {/* Next */}
          {job.photos.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
              className="absolute right-4 z-10 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white border border-white/10 hover:border-white/30 transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          )}

          {/* Thumbnail strip */}
          {job.photos.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4 overflow-x-auto">
              {job.photos.map((photo, i) => (
                <button
                  key={photo.id}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                  className={`flex-shrink-0 w-12 h-12 overflow-hidden transition-all duration-200 ${
                    i === lightboxIndex ? 'ring-2 ring-[#C9A96E] opacity-100' : 'opacity-40 hover:opacity-70'
                  }`}
                >
                  <img src={photo.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

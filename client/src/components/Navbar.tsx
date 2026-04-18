// PADCHAFOTO Navbar - Dark Luxury Editorial
// Fixed top nav with gold accent, transparent on hero, solid on scroll

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Camera } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'หน้าหลัก' },
  { href: '/portfolio', label: 'ผลงาน' },
  { href: '/pricing', label: 'ราคา' },
  { href: '/contact', label: 'ติดต่อ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#8B6914] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Camera size={16} className="text-black" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-['Playfair_Display'] font-bold text-lg tracking-widest text-[#C9A96E]">
                PADCHAFOTO
              </span>
              <span className="text-[10px] tracking-[0.2em] text-white/50 font-['DM_Sans'] uppercase">
                ช่างภาพบุรีรัมย์
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-widest uppercase font-['DM_Sans'] transition-colors duration-300 relative group ${
                  location === link.href
                    ? 'text-[#C9A96E]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-[#C9A96E] transition-all duration-300 ${
                    location === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-4 px-5 py-2 border border-[#C9A96E] text-[#C9A96E] text-sm tracking-widest uppercase font-['DM_Sans'] hover:bg-[#C9A96E] hover:text-black transition-all duration-300"
            >
              จองคิว
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white/80 hover:text-[#C9A96E] transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0A0A0A]/98 border-t border-white/5 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-widest uppercase font-['DM_Sans'] py-2 transition-colors duration-300 ${
                location === link.href
                  ? 'text-[#C9A96E]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 px-5 py-3 border border-[#C9A96E] text-[#C9A96E] text-sm tracking-widest uppercase font-['DM_Sans'] text-center hover:bg-[#C9A96E] hover:text-black transition-all duration-300"
          >
            จองคิว
          </Link>
        </div>
      </div>
    </header>
  );
}

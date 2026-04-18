// PADCHAFOTO Footer - Dark Luxury Editorial

import { Link } from 'wouter';
import { Camera, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#8B6914] flex items-center justify-center">
                <Camera size={16} className="text-black" />
              </div>
              <span className="font-['Playfair_Display'] font-bold text-lg tracking-widest text-[#C9A96E]">
                PADCHAFOTO
              </span>
            </div>
            <p className="text-white/50 text-sm font-['DM_Sans'] leading-relaxed">
              ช่างภาพมืออาชีพ จังหวัดบุรีรัมย์<br />
              รับถ่ายรูปงานแต่งงาน งานบวช งานพิธี<br />
              และถ่ายภาพบุคคลทุกประเภท
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C9A96E] hover:border-[#C9A96E] transition-all duration-300"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C9A96E] hover:border-[#C9A96E] transition-all duration-300"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white/80 text-xs tracking-[0.3em] uppercase font-['DM_Sans'] mb-6">
              เมนู
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'หน้าหลัก' },
                { href: '/portfolio', label: 'ผลงาน' },
                { href: '/pricing', label: 'ราคา' },
                { href: '/contact', label: 'ติดต่อ' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 text-sm font-['DM_Sans'] hover:text-[#C9A96E] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white/80 text-xs tracking-[0.3em] uppercase font-['DM_Sans'] mb-6">
              ติดต่อ
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-[#C9A96E] mt-0.5 flex-shrink-0" />
                <span className="text-white/50 text-sm font-['DM_Sans']">
                  099-999-9999
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-[#C9A96E] mt-0.5 flex-shrink-0" />
                <span className="text-white/50 text-sm font-['DM_Sans']">
                  จังหวัดบุรีรัมย์
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-divider mt-12 mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-['DM_Sans'] tracking-wider">
            © {new Date().getFullYear()} PADCHAFOTO. All rights reserved.
          </p>
          <Link
            href="/admin"
            className="text-white/20 text-xs font-['DM_Sans'] hover:text-white/40 transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

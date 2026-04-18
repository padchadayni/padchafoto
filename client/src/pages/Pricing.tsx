// PADCHAFOTO - Pricing Page
// Design: Dark Luxury Editorial — Gold pricing cards

import { useState } from 'react';
import { Check, Camera, Star, Crown } from 'lucide-react';
import { Link } from 'wouter';

const packages = [
  {
    id: 'basic',
    icon: Camera,
    name: 'Basic',
    nameTh: 'แพ็กเกจพื้นฐาน',
    price: '3,500',
    unit: 'บาท',
    duration: '3-4 ชั่วโมง',
    photos: '100+ รูป',
    color: 'border-white/10',
    highlight: false,
    features: [
      'ถ่ายภาพ 3-4 ชั่วโมง',
      'รูปภาพแก้ไขสี 100+ รูป',
      'ส่งไฟล์ภายใน 7 วัน',
      'ไฟล์ความละเอียดสูง',
      'ลิงก์ดาวน์โหลด Google Drive',
    ],
    notIncluded: [
      'ช่างภาพ 2 คน',
      'อัลบั้มพิมพ์',
      'ถ่ายวิดีโอ',
    ],
    suitable: 'เหมาะสำหรับงานเล็กๆ งานสังสรรค์ หรืองานพิธีสั้น',
  },
  {
    id: 'standard',
    icon: Star,
    name: 'Standard',
    nameTh: 'แพ็กเกจมาตรฐาน',
    price: '6,500',
    unit: 'บาท',
    duration: 'เต็มวัน',
    photos: '300+ รูป',
    color: 'border-[#C9A96E]',
    highlight: true,
    features: [
      'ถ่ายภาพเต็มวัน (8-10 ชั่วโมง)',
      'รูปภาพแก้ไขสี 300+ รูป',
      'ส่งไฟล์ภายใน 14 วัน',
      'ไฟล์ความละเอียดสูง',
      'ลิงก์ดาวน์โหลด Google Drive',
      'ช่างภาพ 2 คน',
    ],
    notIncluded: [
      'อัลบั้มพิมพ์',
      'ถ่ายวิดีโอ',
    ],
    suitable: 'เหมาะสำหรับงานแต่งงาน งานบวช งานพิธีสำคัญ',
  },
  {
    id: 'premium',
    icon: Crown,
    name: 'Premium',
    nameTh: 'แพ็กเกจพรีเมียม',
    price: '12,000',
    unit: 'บาท',
    duration: 'เต็มวัน + Pre-Wedding',
    photos: '500+ รูป',
    color: 'border-white/10',
    highlight: false,
    features: [
      'ถ่ายภาพเต็มวัน (8-10 ชั่วโมง)',
      'Pre-Wedding 1 วัน',
      'รูปภาพแก้ไขสี 500+ รูป',
      'ส่งไฟล์ภายใน 21 วัน',
      'ไฟล์ความละเอียดสูง',
      'ลิงก์ดาวน์โหลด Google Drive',
      'ช่างภาพ 2 คน',
      'อัลบั้มพิมพ์ 1 เล่ม',
    ],
    notIncluded: [
      'ถ่ายวิดีโอ',
    ],
    suitable: 'เหมาะสำหรับงานแต่งงานที่ต้องการความสมบูรณ์แบบ',
  },
];

const addons = [
  { name: 'ช่างภาพเพิ่ม 1 คน', price: '2,000 บาท/วัน' },
  { name: 'อัลบั้มพิมพ์ 20x30 ซม. (20 หน้า)', price: '3,500 บาท' },
  { name: 'ถ่ายวิดีโอ Highlight (3-5 นาที)', price: 'สอบถามราคา' },
  { name: 'พื้นที่นอกจังหวัด', price: 'บวกค่าเดินทาง' },
];

export default function Pricing() {
  const [activeTab, setActiveTab] = useState<'all' | 'wedding' | 'ordination' | 'ceremony'>('all');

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
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-3">ราคาและแพ็กเกจ</p>
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-white mb-4">
            Pricing
          </h1>
          <div className="gold-divider w-24 mx-auto mb-6" />
          <p className="text-white/50 font-['DM_Sans'] max-w-xl mx-auto leading-relaxed">
            ราคาโปร่งใส ไม่มีค่าใช้จ่ายซ่อนเร้น<br />
            เลือกแพ็กเกจที่เหมาะกับงานของคุณ
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative border ${pkg.color} bg-[#0E0E0E] p-8 flex flex-col transition-all duration-300 hover:border-[#C9A96E]/50 ${
                pkg.highlight ? 'shadow-lg shadow-[#C9A96E]/10' : ''
              }`}
            >
              {pkg.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#C9A96E] text-black text-[10px] tracking-[0.3em] uppercase font-['DM_Sans'] font-medium px-4 py-1">
                    แนะนำ
                  </span>
                </div>
              )}

              <div className="mb-6">
                <pkg.icon size={24} className={`mb-4 ${pkg.highlight ? 'text-[#C9A96E]' : 'text-white/40'}`} />
                <p className="text-[#C9A96E] text-[10px] tracking-[0.4em] uppercase font-['DM_Sans'] mb-1">{pkg.name}</p>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-white mb-2">{pkg.nameTh}</h3>
                <p className="text-white/40 text-xs font-['DM_Sans']">{pkg.suitable}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-2">
                  <span className="font-['Playfair_Display'] text-4xl font-bold text-white">{pkg.price}</span>
                  <span className="text-white/50 text-sm font-['DM_Sans'] mb-1">{pkg.unit}</span>
                </div>
                <div className="flex gap-4 mt-2">
                  <span className="text-[#C9A96E] text-xs font-['DM_Sans']">⏱ {pkg.duration}</span>
                  <span className="text-[#C9A96E] text-xs font-['DM_Sans']">📷 {pkg.photos}</span>
                </div>
              </div>

              <div className="gold-divider mb-6" />

              <ul className="space-y-3 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check size={14} className="text-[#C9A96E] mt-0.5 flex-shrink-0" />
                    <span className="text-white/70 text-sm font-['DM_Sans']">{f}</span>
                  </li>
                ))}
                {pkg.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-3 opacity-30">
                    <span className="text-white/40 mt-0.5 flex-shrink-0 text-sm">✕</span>
                    <span className="text-white/40 text-sm font-['DM_Sans'] line-through">{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`mt-8 block text-center py-3 text-sm tracking-widest uppercase font-['DM_Sans'] transition-all duration-300 ${
                  pkg.highlight
                    ? 'bg-[#C9A96E] text-black hover:bg-[#D4B87A]'
                    : 'border border-white/20 text-white/70 hover:border-[#C9A96E] hover:text-[#C9A96E]'
                }`}
              >
                เลือกแพ็กเกจนี้
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-3">บริการเสริม</p>
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white">Add-ons</h2>
          <div className="gold-divider w-16 mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {addons.map((addon) => (
            <div key={addon.name} className="flex items-center justify-between p-5 border border-white/5 bg-[#0E0E0E] hover:border-[#C9A96E]/30 transition-colors duration-300">
              <span className="text-white/70 text-sm font-['DM_Sans']">{addon.name}</span>
              <span className="text-[#C9A96E] text-sm font-['DM_Sans'] font-medium whitespace-nowrap ml-4">{addon.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Note */}
      <section className="py-12 px-4 max-w-3xl mx-auto text-center">
        <div className="border border-white/5 bg-[#0E0E0E] p-8">
          <p className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase font-['DM_Sans'] mb-4">หมายเหตุ</p>
          <ul className="text-white/50 text-sm font-['DM_Sans'] space-y-2 text-left">
            <li>• ราคาอาจมีการเปลี่ยนแปลงตามความยากง่ายของงาน</li>
            <li>• กรุณาติดต่อสอบถามราคาสำหรับงานนอกจังหวัด</li>
            <li>• มัดจำ 50% เมื่อตกลงจอง ส่วนที่เหลือชำระวันงาน</li>
            <li>• สามารถปรับแพ็กเกจได้ตามความต้องการ</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-4">
        <p className="text-white/50 font-['DM_Sans'] mb-6">มีคำถามเพิ่มเติม? ติดต่อเราได้เลย</p>
        <Link
          href="/contact"
          className="inline-block px-10 py-4 bg-[#C9A96E] text-black text-sm tracking-widest uppercase font-['DM_Sans'] font-medium hover:bg-[#D4B87A] transition-all duration-300"
        >
          ติดต่อสอบถาม
        </Link>
      </section>
    </div>
  );
}

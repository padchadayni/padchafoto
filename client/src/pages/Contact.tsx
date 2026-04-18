// PADCHAFOTO - Contact Page
// Design: Dark Luxury Editorial

import { useState } from 'react';
import { Phone, MapPin, Clock, Facebook, Instagram, MessageCircle, Send, CheckCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'โทรศัพท์',
    value: '099-999-9999',
    sub: 'โทรได้ทุกวัน 9:00 - 21:00',
    href: 'tel:0999999999',
  },
  {
    icon: MessageCircle,
    label: 'LINE',
    value: '@padchafoto',
    sub: 'ตอบกลับภายใน 1 ชั่วโมง',
    href: 'https://line.me',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    value: 'PADCHAFOTO',
    sub: 'ส่งข้อความผ่าน Facebook',
    href: 'https://facebook.com',
  },
  {
    icon: MapPin,
    label: 'พื้นที่ให้บริการ',
    value: 'จังหวัดบุรีรัมย์',
    sub: 'และจังหวัดใกล้เคียง',
    href: null,
  },
  {
    icon: Clock,
    label: 'เวลาทำการ',
    value: 'ทุกวัน 9:00 - 21:00',
    sub: 'นัดหมายล่วงหน้าอย่างน้อย 1 สัปดาห์',
    href: null,
  },
];

type FormData = {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission (static site - no backend)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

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
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-3">ติดต่อเรา</p>
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-white mb-4">
            Contact
          </h1>
          <div className="gold-divider w-24 mx-auto mb-6" />
          <p className="text-white/50 font-['DM_Sans'] max-w-xl mx-auto">
            พร้อมรับฟังทุกความต้องการของคุณ<br />
            ติดต่อเราเพื่อนัดหมายและสอบถามราคา
          </p>
        </div>
      </section>

      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-8">
              ช่องทางการติดต่อ
            </h2>
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#C9A96E]/30 flex items-center justify-center flex-shrink-0">
                    <info.icon size={16} className="text-[#C9A96E]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-1">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="text-white font-['DM_Sans'] font-medium hover:text-[#C9A96E] transition-colors duration-300"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-white font-['DM_Sans'] font-medium">{info.value}</p>
                    )}
                    <p className="text-white/40 text-xs font-['DM_Sans'] mt-0.5">{info.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="mt-10">
              <p className="text-white/40 text-xs tracking-[0.3em] uppercase font-['DM_Sans'] mb-4">Social Media</p>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 border border-white/10 text-white/60 text-sm font-['DM_Sans'] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300"
                >
                  <Facebook size={14} />
                  Facebook
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 border border-white/10 text-white/60 text-sm font-['DM_Sans'] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300"
                >
                  <Instagram size={14} />
                  Instagram
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-10 aspect-video bg-[#0E0E0E] border border-white/5 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-[#C9A96E] mx-auto mb-3" />
                <p className="text-white/40 text-sm font-['DM_Sans']">จังหวัดบุรีรัมย์</p>
                <p className="text-white/20 text-xs font-['DM_Sans'] mt-1">ให้บริการทั่วจังหวัดและใกล้เคียง</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-8">
              ส่งข้อความจองคิว
            </h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle size={48} className="text-[#C9A96E] mb-4" />
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-3">ส่งข้อความสำเร็จ!</h3>
                <p className="text-white/50 font-['DM_Sans'] leading-relaxed">
                  ขอบคุณที่ติดต่อมา<br />
                  เราจะตอบกลับภายใน 24 ชั่วโมง
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', eventType: '', eventDate: '', message: '' }); }}
                  className="mt-8 px-6 py-2.5 border border-[#C9A96E] text-[#C9A96E] text-sm tracking-widest uppercase font-['DM_Sans'] hover:bg-[#C9A96E] hover:text-black transition-all duration-300"
                >
                  ส่งข้อความใหม่
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">
                      ชื่อ-นามสกุล *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="คุณ..."
                      className="w-full bg-[#0E0E0E] border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">
                      เบอร์โทรศัพท์ *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="0XX-XXX-XXXX"
                      className="w-full bg-[#0E0E0E] border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">
                      ประเภทงาน *
                    </label>
                    <select
                      name="eventType"
                      required
                      value={form.eventType}
                      onChange={handleChange}
                      className="w-full bg-[#0E0E0E] border border-white/10 text-white px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors duration-300 appearance-none"
                    >
                      <option value="" disabled className="bg-[#0E0E0E]">เลือกประเภทงาน</option>
                      <option value="wedding" className="bg-[#0E0E0E]">งานแต่งงาน</option>
                      <option value="ordination" className="bg-[#0E0E0E]">งานบวช</option>
                      <option value="ceremony" className="bg-[#0E0E0E]">งานพิธี</option>
                      <option value="portrait" className="bg-[#0E0E0E]">ถ่ายภาพบุคคล</option>
                      <option value="other" className="bg-[#0E0E0E]">อื่นๆ</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">
                      วันที่งาน *
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      required
                      value={form.eventDate}
                      onChange={handleChange}
                      className="w-full bg-[#0E0E0E] border border-white/10 text-white px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors duration-300 [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">
                    รายละเอียดเพิ่มเติม
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="เล่าให้ฟังเกี่ยวกับงานของคุณ สถานที่ จำนวนแขก หรือความต้องการพิเศษ..."
                    className="w-full bg-[#0E0E0E] border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-[#C9A96E] text-black text-sm tracking-widest uppercase font-['DM_Sans'] font-medium hover:bg-[#D4B87A] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      กำลังส่ง...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      ส่งข้อความ
                    </>
                  )}
                </button>

                <p className="text-white/30 text-xs font-['DM_Sans'] text-center">
                  * หรือติดต่อโดยตรงผ่าน LINE / Facebook เพื่อความรวดเร็ว
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

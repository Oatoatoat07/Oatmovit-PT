'use client'

import Link from 'next/link'
import { useState } from 'react'

const packages = [
  {
    name: 'Starter',
    nameTh: 'แพ็กเริ่มต้น',
    weeks: 4,
    price: '2,990',
    badge: null,
    features: ['โปรแกรม AI ออกแบบเฉพาะคุณ', 'เช็คอินรายสัปดาห์', 'แชทกับเทรนเนอร์', 'คลังท่าออกกำลังกาย + วิดีโอ'],
  },
  {
    name: 'Standard',
    nameTh: 'แพ็กมาตรฐาน',
    weeks: 8,
    price: '4,990',
    badge: 'แนะนำ',
    features: ['โปรแกรม AI ออกแบบเฉพาะคุณ', 'เช็คอินรายสัปดาห์', 'แชทกับเทรนเนอร์', 'คลังท่าออกกำลังกาย + วิดีโอ', 'ปรับโปรแกรมทุก 2 สัปดาห์', 'รายงานความคืบหน้า'],
  },
  {
    name: 'Transformation',
    nameTh: 'แพ็กเปลี่ยนร่าง',
    weeks: 12,
    price: '6,990',
    badge: null,
    features: ['โปรแกรม AI ออกแบบเฉพาะคุณ', 'เช็คอินรายสัปดาห์', 'แชทก่อนใคร (Priority)', 'คลังท่าออกกำลังกาย + วิดีโอ', 'ปรับโปรแกรมรายสัปดาห์', 'รายงานรายเดือน', 'แนะนำโภชนาการ'],
  },
]

const faqs = [
  { q: 'ต้องมีอุปกรณ์อะไรบ้าง?', a: 'ไม่จำเป็น! เราออกแบบโปรแกรมตามอุปกรณ์ที่คุณมี ไม่ว่าจะเป็น Full gym, ดัมเบลที่บ้าน หรือ bodyweight ล้วนๆ' },
  { q: 'โปรแกรมปรับเปลี่ยนได้ไหม?', a: 'ได้เลย เทรนเนอร์จะดูผล check-in รายสัปดาห์ และปรับโปรแกรมให้เหมาะสมกับความคืบหน้าของคุณเสมอ' },
  { q: 'ถ้าไม่เคยเวทเทรนมาก่อนได้ไหม?', a: 'ได้แน่นอน! ลูกค้าส่วนใหญ่ของเราเริ่มจากศูนย์ โปรแกรม AI จะออกแบบให้เหมาะกับระดับของคุณตั้งแต่ต้น' },
  { q: 'จ่ายเงินยังไง?', a: 'รับชำระผ่าน PromPay (ThaiQR) และบัตรเครดิต/เดบิต ปลอดภัย 100%' },
  { q: 'ต่างจาก YouTube / IG Coach ยังไง?', a: 'โปรแกรมทั่วไปออกแบบมาสำหรับทุกคน แต่โปรแกรมของเราออกแบบมาเพื่อ "คุณ" โดยเฉพาะ มีเทรนเนอร์คอยดูแลและปรับให้ตลอด' },
]

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="bg-white text-[#1A1A1A] min-h-screen" style={{ fontFamily: "'Noto Sans Thai', 'Inter', sans-serif" }}>

      {/* ─── NAVBAR ─── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <span className="text-xl font-black text-[#FF6B2B] tracking-tight" style={{ fontFamily: "'Prompt', sans-serif" }}>
            OATMOVIT
          </span>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-gray-500 hover:text-[#1A1A1A] transition-colors px-3 py-2">
              เข้าสู่ระบบ
            </Link>
            <Link href="/register"
              className="text-sm font-semibold bg-[#FF6B2B] hover:bg-[#E05A1F] text-white px-5 py-2.5 rounded-full transition-colors shadow-sm shadow-[#FF6B2B]/30">
              เริ่มต้นเลย
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden">
        {/* Background gradient blobs */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#FF6B2B]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-orange-100/60 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-5 pt-20 pb-24 lg:pt-28 lg:pb-32 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 text-[#FF6B2B] text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-[#FF6B2B] rounded-full animate-pulse" />
            Personal Trainer Online — โดย Oatmovit
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6 max-w-3xl mx-auto" style={{ fontFamily: "'Prompt', sans-serif" }}>
            เปลี่ยนร่างกายคุณ<br />
            <span className="text-[#FF6B2B]">ด้วยโปรแกรมที่ออกแบบ<br />มาเพื่อคุณโดยเฉพาะ</span>
          </h1>

          <p className="text-gray-500 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            AI วิเคราะห์ข้อมูลร่างกาย เป้าหมาย และไลฟ์สไตล์ของคุณ<br className="hidden sm:block" />
            เทรนเนอร์รีวิวและดูแลคุณทุกสัปดาห์ — ผลลัพธ์จริง ไม่ใช่แค่ทฤษฎี
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FF6B2B] hover:bg-[#E05A1F] text-white font-bold text-lg rounded-2xl transition-all shadow-lg shadow-[#FF6B2B]/25 hover:shadow-xl hover:shadow-[#FF6B2B]/30 hover:-translate-y-0.5">
              สมัครเลย — เริ่มต้น ฿2,990
              <ArrowRight />
            </Link>
            <a href="#packages"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-gray-200 hover:border-[#FF6B2B] text-[#1A1A1A] font-semibold text-lg rounded-2xl transition-all">
              ดูแพ็กเกจ
            </a>
          </div>

          {/* Social proof numbers */}
          <div className="flex items-center justify-center gap-8 mt-12 pt-8 border-t border-gray-100">
            <Stat number="500K+" label="ผู้ติดตาม TikTok" />
            <div className="w-px h-8 bg-gray-200" />
            <Stat number="200+" label="ลูกค้าเปลี่ยนร่างแล้ว" />
            <div className="w-px h-8 bg-gray-200" />
            <Stat number="4.9★" label="คะแนนเฉลี่ย" />
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <SectionHeader
            eyebrow="ขั้นตอนง่ายๆ"
            title="เริ่มต้นใน 4 ขั้นตอน"
            subtitle="ไม่ต้องมีประสบการณ์ ไม่ต้องรู้จักท่าออกกำลังกาย เราจัดการให้ทุกอย่าง"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {[
              { num: '01', icon: '📦', title: 'เลือกแพ็กเกจ', desc: 'เลือกระยะเวลาที่เหมาะกับคุณ 4, 8 หรือ 12 สัปดาห์' },
              { num: '02', icon: '📋', title: 'กรอกข้อมูล', desc: 'บอกเราเรื่องร่างกาย เป้าหมาย ไลฟ์สไตล์ และข้อจำกัดของคุณ' },
              { num: '03', icon: '🤖', title: 'รับโปรแกรม', desc: 'AI + เทรนเนอร์ออกแบบโปรแกรมเฉพาะคุณภายใน 24 ชั่วโมง' },
              { num: '04', icon: '💪', title: 'เริ่มเทรน', desc: 'ทำตามโปรแกรม บันทึกผล เช็คอินทุกสัปดาห์ เห็นผลจริง' },
            ].map((step) => (
              <div key={step.num} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="absolute top-4 right-4 text-5xl font-black text-gray-50 select-none">{step.num}</div>
                <div className="text-3xl mb-4">{step.icon}</div>
                <h3 className="font-bold text-[#1A1A1A] text-lg mb-2" style={{ fontFamily: "'Prompt', sans-serif" }}>{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PACKAGES ─── */}
      <section id="packages" className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <SectionHeader
            eyebrow="ราคาและแพ็กเกจ"
            title="เลือกแพ็กเกจที่ใช่สำหรับคุณ"
            subtitle="ทุกแพ็กเกจรวมโปรแกรม AI + การดูแลจากเทรนเนอร์จริง"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`relative rounded-2xl p-7 flex flex-col ${
                pkg.badge
                  ? 'bg-[#1A1A1A] text-white shadow-2xl shadow-black/20 ring-2 ring-[#FF6B2B] scale-[1.02]'
                  : 'bg-white border border-gray-200 shadow-sm'
              }`}>
                {pkg.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-[#FF6B2B] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow">
                      ⭐ {pkg.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <p className={`text-xs font-semibold uppercase tracking-widest mb-1 ${pkg.badge ? 'text-[#FF6B2B]' : 'text-[#FF6B2B]'}`}>
                    {pkg.weeks} สัปดาห์
                  </p>
                  <h3 className={`text-2xl font-black mb-1 ${pkg.badge ? 'text-white' : 'text-[#1A1A1A]'}`} style={{ fontFamily: "'Prompt', sans-serif" }}>
                    {pkg.nameTh}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className={`text-4xl font-black ${pkg.badge ? 'text-white' : 'text-[#1A1A1A]'}`} style={{ fontFamily: "'Prompt', sans-serif" }}>
                      ฿{pkg.price}
                    </span>
                    <span className={`text-sm ${pkg.badge ? 'text-gray-400' : 'text-gray-400'}`}>/ {pkg.weeks} สัปดาห์</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle className={pkg.badge ? 'text-[#FF6B2B]' : 'text-[#FF6B2B]'} />
                      <span className={`text-sm leading-snug ${pkg.badge ? 'text-gray-300' : 'text-gray-600'}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link href={`/register`}
                  className={`block text-center py-3.5 rounded-xl font-bold text-sm transition-all ${
                    pkg.badge
                      ? 'bg-[#FF6B2B] hover:bg-[#E05A1F] text-white shadow-lg shadow-[#FF6B2B]/30'
                      : 'bg-gray-50 hover:bg-[#FF6B2B] hover:text-white border border-gray-200 text-[#1A1A1A]'
                  }`}>
                  สมัครแพ็กนี้ →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT OAT ─── */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Photo placeholder */}
            <div className="order-2 lg:order-1">
              <div className="aspect-square max-w-sm mx-auto lg:mx-0 bg-gradient-to-br from-orange-100 to-orange-50 rounded-3xl flex items-center justify-center text-8xl shadow-xl">
                🏋️
              </div>
            </div>
            {/* Content */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 text-[#FF6B2B] text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
                เกี่ยวกับเทรนเนอร์
              </div>
              <h2 className="text-3xl lg:text-4xl font-black mb-4 leading-tight" style={{ fontFamily: "'Prompt', sans-serif" }}>
                สวัสดี ผม Oat<br />
                <span className="text-[#FF6B2B]">เทรนเนอร์ของคุณ</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                ผมเป็น Personal Trainer ที่มีประสบการณ์ดูแลลูกค้ามากกว่า 200 คน 
                มีใบรับรองวิชาชีพ และเป็น Content Creator ด้านฟิตเนสบน TikTok/IG กว่า 500K ผู้ติดตาม
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                ผมรู้ว่าการเริ่มต้นเทรนมันไม่ง่าย และโปรแกรม YouTube ทั่วไปมักไม่ได้ผลเพราะมันไม่ได้ออกแบบมาเพื่อคุณ
                นั่นเหตุผลที่ผมสร้างแพลตฟอร์มนี้ขึ้นมา
              </p>
              <div className="flex flex-wrap gap-3">
                <Pill>✅ ใบรับรอง PT ระดับสากล</Pill>
                <Pill>✅ ลูกค้า 200+ คน</Pill>
                <Pill>✅ TikTok 500K+</Pill>
                <Pill>✅ Red Bull Partner</Pill>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-5">
          <SectionHeader
            eyebrow="คำถามที่พบบ่อย"
            title="มีข้อสงสัยไหม?"
            subtitle="ถ้าไม่เจอคำตอบที่นี่ LINE มาหาผมได้เลย"
          />

          <div className="mt-12 space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-[#1A1A1A] text-sm sm:text-base">{faq.q}</span>
                  <span className={`text-[#FF6B2B] flex-shrink-0 text-xl font-bold transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="bg-[#1A1A1A] py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight" style={{ fontFamily: "'Prompt', sans-serif" }}>
            พร้อมเปลี่ยนร่างกายแล้วหรือยัง?
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            เริ่มต้นได้วันนี้ โปรแกรมพร้อมใน 24 ชั่วโมง
          </p>
          <Link href="/register"
            className="inline-flex items-center gap-2 px-10 py-5 bg-[#FF6B2B] hover:bg-[#E05A1F] text-white font-bold text-xl rounded-2xl transition-all shadow-2xl shadow-[#FF6B2B]/30 hover:-translate-y-1">
            สมัครเลย — เริ่มต้น ฿2,990
            <ArrowRight />
          </Link>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-[#111] py-10">
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xl font-black text-[#FF6B2B]" style={{ fontFamily: "'Prompt', sans-serif" }}>OATMOVIT</span>
          <div className="flex gap-6 text-gray-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">TikTok</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">LINE OA</a>
          </div>
          <p className="text-gray-600 text-xs">© 2026 Oatmovit. All rights reserved.</p>
        </div>
      </footer>

    </div>
  )
}

// ─── Sub-components ───

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 text-[#FF6B2B] text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] mb-3" style={{ fontFamily: "'Prompt', sans-serif" }}>
        {title}
      </h2>
      <p className="text-gray-500 text-lg max-w-xl mx-auto">{subtitle}</p>
    </div>
  )
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl font-black text-[#1A1A1A]" style={{ fontFamily: "'Prompt', sans-serif" }}>{number}</p>
      <p className="text-gray-400 text-xs mt-0.5">{label}</p>
    </div>
  )
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-3 py-1.5 bg-orange-50 border border-orange-100 text-[#FF6B2B] text-xs font-medium rounded-full">
      {children}
    </span>
  )
}

function ArrowRight() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  )
}

function CheckCircle({ className }: { className?: string }) {
  return (
    <svg className={`w-4 h-4 flex-shrink-0 mt-0.5 ${className}`} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
    </svg>
  )
}

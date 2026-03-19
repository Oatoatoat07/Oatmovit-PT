'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Exercise, MuscleGroup, EquipmentType } from '@/lib/types'

const MUSCLE_LABELS: Record<string, string> = {
  chest: 'อก', back: 'หลัง', shoulders: 'ไหล่', biceps: 'ไบเซ็ป',
  triceps: 'ไตรเซ็ป', forearms: 'ปลายแขน', quads: 'ต้นขาหน้า',
  hamstrings: 'ต้นขาหลัง', glutes: 'สะโพก', calves: 'น่อง',
  core: 'แกนกลาง', full_body: 'เต็มร่างกาย', cardio: 'คาร์ดิโอ',
}

const EQUIPMENT_LABELS: Record<string, string> = {
  barbell: 'บาร์เบล', dumbbell: 'ดัมเบล', cable: 'เคเบิล',
  machine: 'เครื่อง', bodyweight: 'น้ำหนักตัวเอง', kettlebell: 'เคตเทิลเบล',
  resistance_band: 'แบนด์', smith_machine: 'สมิทแมชชีน',
  trx: 'TRX', cardio_machine: 'เครื่องคาร์ดิโอ', other: 'อื่นๆ',
}

const MUSCLES = Object.keys(MUSCLE_LABELS) as MuscleGroup[]
const EQUIPMENT = Object.keys(EQUIPMENT_LABELS) as EquipmentType[]

export default function ExerciseList({ exercises }: { exercises: Exercise[] }) {
  const [search, setSearch] = useState('')
  const [filterMuscle, setFilterMuscle] = useState<string>('all')
  const [filterEquipment, setFilterEquipment] = useState<string>('all')

  const filtered = exercises.filter(ex => {
    const matchSearch = search === '' ||
      ex.name.toLowerCase().includes(search.toLowerCase()) ||
      (ex.name_th?.includes(search) ?? false)
    const matchMuscle = filterMuscle === 'all' || ex.primary_muscle === filterMuscle
    const matchEquipment = filterEquipment === 'all' || ex.equipment === filterEquipment
    return matchSearch && matchMuscle && matchEquipment
  })

  return (
    <>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="ค้นหาท่า..."
          className="flex-1 px-4 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#FF6B2B] text-sm"
        />
        <select
          value={filterMuscle}
          onChange={e => setFilterMuscle(e.target.value)}
          className="px-4 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B] text-sm"
        >
          <option value="all">กล้ามเนื้อทั้งหมด</option>
          {MUSCLES.map(m => (
            <option key={m} value={m}>{MUSCLE_LABELS[m]}</option>
          ))}
        </select>
        <select
          value={filterEquipment}
          onChange={e => setFilterEquipment(e.target.value)}
          className="px-4 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B] text-sm"
        >
          <option value="all">อุปกรณ์ทั้งหมด</option>
          {EQUIPMENT.map(eq => (
            <option key={eq} value={eq}>{EQUIPMENT_LABELS[eq]}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#2A2A2A] text-[#A0A0A0]">
                <th className="text-left px-4 py-3 font-medium">ชื่อท่า</th>
                <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">กล้ามเนื้อหลัก</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">อุปกรณ์</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">ระดับ</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ex, i) => (
                <tr
                  key={ex.id}
                  className={`border-b border-[#2A2A2A] hover:bg-[#222] transition-colors ${i % 2 === 0 ? '' : 'bg-[#1E1E1E]'}`}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{ex.name}</div>
                    {ex.name_th && (
                      <div className="text-[#666] text-xs mt-0.5">{ex.name_th}</div>
                    )}
                    {ex.is_compound && (
                      <span className="inline-block mt-1 px-1.5 py-0.5 bg-[#FF6B2B]/10 text-[#FF6B2B] text-[10px] rounded">
                        Compound
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className="text-[#A0A0A0]">{MUSCLE_LABELS[ex.primary_muscle] ?? ex.primary_muscle}</span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-[#A0A0A0]">{EQUIPMENT_LABELS[ex.equipment] ?? ex.equipment}</span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <DifficultyBadge level={ex.difficulty} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/trainer/exercises/${ex.id}/edit`}
                      className="text-[#A0A0A0] hover:text-white text-xs px-2 py-1 rounded hover:bg-[#2A2A2A] transition-colors"
                    >
                      แก้ไข
                    </Link>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-[#666]">
                    ไม่พบท่าออกกำลังกาย
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function DifficultyBadge({ level }: { level: string }) {
  const config = {
    beginner: { label: 'เริ่มต้น', color: 'text-[#22C55E] bg-[#22C55E]/10' },
    intermediate: { label: 'กลาง', color: 'text-[#EAB308] bg-[#EAB308]/10' },
    advanced: { label: 'สูง', color: 'text-[#EF4444] bg-[#EF4444]/10' },
  }[level] ?? { label: level, color: 'text-[#A0A0A0] bg-[#2A2A2A]' }

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  )
}

'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { exerciseSeed } from '@/lib/exercise-seed'

export default function SettingsPage() {
  const supabase = createClient()
  const [seeding, setSeeding] = useState(false)
  const [seedMsg, setSeedMsg] = useState('')

  async function handleSeedExercises() {
    setSeeding(true)
    setSeedMsg('')

    // Insert in batches of 20
    let inserted = 0
    for (let i = 0; i < exerciseSeed.length; i += 20) {
      const batch = exerciseSeed.slice(i, i + 20)
      const { error } = await supabase.from('exercises').upsert(
        batch.map(ex => ({ ...ex, secondary_muscles: [], is_custom: false })),
        { onConflict: 'name' }
      )
      if (!error) inserted += batch.length
    }

    setSeedMsg(`เพิ่ม ${inserted} ท่าสำเร็จแล้ว!`)
    setSeeding(false)
  }

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-white font-['Prompt'] mb-6">ตั้งค่า</h1>

      {/* Seed exercises */}
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5 mb-4">
        <h2 className="text-lg font-semibold text-white mb-1">ข้อมูลเริ่มต้น</h2>
        <p className="text-[#A0A0A0] text-sm mb-4">
          เพิ่มท่าออกกำลังกาย 106 ท่าเข้าคลัง (ทำครั้งเดียวตอนเริ่มต้น)
        </p>
        <button
          onClick={handleSeedExercises}
          disabled={seeding}
          className="px-5 py-2.5 bg-[#FF6B2B] hover:bg-[#E05A1F] disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          {seeding ? 'กำลังเพิ่มท่า...' : '🏋️ เพิ่มท่าออกกำลังกายเริ่มต้น'}
        </button>
        {seedMsg && <p className="text-[#22C55E] text-sm mt-3">{seedMsg}</p>}
      </div>

      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5">
        <h2 className="text-lg font-semibold text-white mb-1">บัญชีเทรนเนอร์</h2>
        <p className="text-[#A0A0A0] text-sm">
          สร้างบัญชีเทรนเนอร์ (Oat) ได้จาก Supabase Dashboard → Authentication → Users
          แล้วตั้ง role = &apos;trainer&apos; ใน profiles table
        </p>
      </div>
    </div>
  )
}

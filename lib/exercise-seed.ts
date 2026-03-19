// 106 exercises seed data — run from trainer settings to populate exercise library

export const exerciseSeed = [
  // ==================== CHEST (12) ====================
  { name: 'Barbell Bench Press', name_th: 'เบนช์เพรสบาร์เบล', primary_muscle: 'chest', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['chest', 'push', 'strength'] },
  { name: 'Incline Barbell Press', name_th: 'เบนช์เพรสเอียงขึ้น', primary_muscle: 'chest', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['upper chest', 'push'] },
  { name: 'Dumbbell Bench Press', name_th: 'เบนช์เพรสดัมเบล', primary_muscle: 'chest', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['chest', 'push'] },
  { name: 'Incline Dumbbell Press', name_th: 'เบนช์เพรสดัมเบลเอียงขึ้น', primary_muscle: 'chest', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['upper chest', 'push'] },
  { name: 'Cable Flyes', name_th: 'เคเบิลฟลาย', primary_muscle: 'chest', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['chest', 'isolation'] },
  { name: 'Pec Deck', name_th: 'เพคเด็ก', primary_muscle: 'chest', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['chest', 'isolation', 'machine'] },
  { name: 'Chest Dips', name_th: 'ดิปส์อก', primary_muscle: 'chest', equipment: 'bodyweight', difficulty: 'intermediate', is_compound: true, tags: ['chest', 'triceps', 'bodyweight'] },
  { name: 'Push-ups', name_th: 'วิดพื้น', primary_muscle: 'chest', equipment: 'bodyweight', difficulty: 'beginner', is_compound: true, tags: ['chest', 'push', 'bodyweight'] },
  { name: 'Decline Bench Press', name_th: 'เบนช์เพรสเอียงลง', primary_muscle: 'chest', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['lower chest', 'push'] },
  { name: 'Cable Crossover', name_th: 'เคเบิลครอสโอเวอร์', primary_muscle: 'chest', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['chest', 'isolation'] },
  { name: 'Machine Chest Press', name_th: 'เครื่องเพรสอก', primary_muscle: 'chest', equipment: 'machine', difficulty: 'beginner', is_compound: true, tags: ['chest', 'machine'] },
  { name: 'Landmine Press', name_th: 'แลนด์ไมน์เพรส', primary_muscle: 'chest', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['chest', 'shoulders', 'functional'] },

  // ==================== BACK (14) ====================
  { name: 'Barbell Row', name_th: 'บาร์เบลโรว์', primary_muscle: 'back', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['back', 'pull', 'strength'] },
  { name: 'Dumbbell Row', name_th: 'ดัมเบลโรว์', primary_muscle: 'back', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['back', 'pull'] },
  { name: 'Pull-ups', name_th: 'พูลอัพ', primary_muscle: 'back', equipment: 'bodyweight', difficulty: 'intermediate', is_compound: true, tags: ['back', 'biceps', 'pull', 'bodyweight'] },
  { name: 'Lat Pulldown', name_th: 'แลทพูลดาวน์', primary_muscle: 'back', equipment: 'cable', difficulty: 'beginner', is_compound: true, tags: ['lats', 'pull'] },
  { name: 'Seated Cable Row', name_th: 'เคเบิลโรว์นั่ง', primary_muscle: 'back', equipment: 'cable', difficulty: 'beginner', is_compound: true, tags: ['back', 'pull'] },
  { name: 'T-Bar Row', name_th: 'ที-บาร์โรว์', primary_muscle: 'back', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['back', 'thickness', 'pull'] },
  { name: 'Face Pulls', name_th: 'เฟสพูล', primary_muscle: 'back', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['rear delt', 'rotator cuff', 'shoulders'] },
  { name: 'Straight Arm Pulldown', name_th: 'สเตรทอาร์มพูลดาวน์', primary_muscle: 'back', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['lats', 'isolation'] },
  { name: 'Chin-ups', name_th: 'ชินอัพ', primary_muscle: 'back', equipment: 'bodyweight', difficulty: 'intermediate', is_compound: true, tags: ['back', 'biceps', 'bodyweight'] },
  { name: 'Meadows Row', name_th: 'เมโดวส์โรว์', primary_muscle: 'back', equipment: 'barbell', difficulty: 'advanced', is_compound: true, tags: ['back', 'width', 'pull'] },
  { name: 'Chest Supported Row', name_th: 'เชสต์ซัพพอร์ตโรว์', primary_muscle: 'back', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['back', 'pull', 'strict form'] },
  { name: 'Machine Row', name_th: 'เครื่องโรว์', primary_muscle: 'back', equipment: 'machine', difficulty: 'beginner', is_compound: true, tags: ['back', 'machine'] },
  { name: 'Hyperextension', name_th: 'ไฮเปอร์เอกซ์เทนชัน', primary_muscle: 'back', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['lower back', 'erectors'] },
  { name: 'Inverted Row', name_th: 'อินเวอร์ทโรว์', primary_muscle: 'back', equipment: 'bodyweight', difficulty: 'beginner', is_compound: true, tags: ['back', 'bodyweight', 'pull'] },

  // ==================== SHOULDERS (10) ====================
  { name: 'Overhead Press', name_th: 'โอเวอร์เฮดเพรส', primary_muscle: 'shoulders', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['shoulders', 'push', 'strength'] },
  { name: 'Dumbbell Shoulder Press', name_th: 'ดัมเบลเพรสไหล่', primary_muscle: 'shoulders', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['shoulders', 'push'] },
  { name: 'Lateral Raises', name_th: 'เลเทอรัลเรส', primary_muscle: 'shoulders', equipment: 'dumbbell', difficulty: 'beginner', is_compound: false, tags: ['side delt', 'isolation'] },
  { name: 'Front Raises', name_th: 'ฟรอนต์เรส', primary_muscle: 'shoulders', equipment: 'dumbbell', difficulty: 'beginner', is_compound: false, tags: ['front delt', 'isolation'] },
  { name: 'Reverse Flyes', name_th: 'รีเวอร์สฟลาย', primary_muscle: 'shoulders', equipment: 'dumbbell', difficulty: 'beginner', is_compound: false, tags: ['rear delt', 'isolation'] },
  { name: 'Cable Lateral Raise', name_th: 'เคเบิลเลเทอรัลเรส', primary_muscle: 'shoulders', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['side delt', 'isolation', 'cable'] },
  { name: 'Arnold Press', name_th: 'อาร์โนลด์เพรส', primary_muscle: 'shoulders', equipment: 'dumbbell', difficulty: 'intermediate', is_compound: true, tags: ['shoulders', 'push', 'full delt'] },
  { name: 'Upright Row', name_th: 'อัพไรท์โรว์', primary_muscle: 'shoulders', equipment: 'barbell', difficulty: 'beginner', is_compound: true, tags: ['side delt', 'traps'] },
  { name: 'Machine Shoulder Press', name_th: 'เครื่องเพรสไหล่', primary_muscle: 'shoulders', equipment: 'machine', difficulty: 'beginner', is_compound: true, tags: ['shoulders', 'machine'] },
  { name: 'Behind Neck Press', name_th: 'เพรสหลังคอ', primary_muscle: 'shoulders', equipment: 'barbell', difficulty: 'advanced', is_compound: true, tags: ['shoulders', 'push', 'advanced'] },

  // ==================== BICEPS (8) ====================
  { name: 'Barbell Curl', name_th: 'บาร์เบลเคิร์ล', primary_muscle: 'biceps', equipment: 'barbell', difficulty: 'beginner', is_compound: false, tags: ['biceps', 'curl'] },
  { name: 'Dumbbell Curl', name_th: 'ดัมเบลเคิร์ล', primary_muscle: 'biceps', equipment: 'dumbbell', difficulty: 'beginner', is_compound: false, tags: ['biceps', 'curl'] },
  { name: 'Hammer Curl', name_th: 'แฮมเมอร์เคิร์ล', primary_muscle: 'biceps', equipment: 'dumbbell', difficulty: 'beginner', is_compound: false, tags: ['biceps', 'brachialis', 'curl'] },
  { name: 'Preacher Curl', name_th: 'พรีชเชอร์เคิร์ล', primary_muscle: 'biceps', equipment: 'barbell', difficulty: 'beginner', is_compound: false, tags: ['biceps', 'isolation', 'curl'] },
  { name: 'Incline Dumbbell Curl', name_th: 'ดัมเบลเคิร์ลเอียง', primary_muscle: 'biceps', equipment: 'dumbbell', difficulty: 'intermediate', is_compound: false, tags: ['biceps', 'long head', 'curl'] },
  { name: 'Cable Curl', name_th: 'เคเบิลเคิร์ล', primary_muscle: 'biceps', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['biceps', 'cable', 'curl'] },
  { name: 'Concentration Curl', name_th: 'คอนเซนเทรชันเคิร์ล', primary_muscle: 'biceps', equipment: 'dumbbell', difficulty: 'beginner', is_compound: false, tags: ['biceps', 'peak', 'isolation'] },
  { name: 'EZ Bar Curl', name_th: 'อีซีบาร์เคิร์ล', primary_muscle: 'biceps', equipment: 'barbell', difficulty: 'beginner', is_compound: false, tags: ['biceps', 'curl', 'wrist friendly'] },

  // ==================== TRICEPS (8) ====================
  { name: 'Tricep Pushdown', name_th: 'ไตรเซ็ปพุชดาวน์', primary_muscle: 'triceps', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['triceps', 'cable', 'isolation'] },
  { name: 'Overhead Tricep Extension', name_th: 'โอเวอร์เฮดไตรเซ็ป', primary_muscle: 'triceps', equipment: 'dumbbell', difficulty: 'beginner', is_compound: false, tags: ['triceps', 'long head', 'isolation'] },
  { name: 'Skull Crushers', name_th: 'สกัลครัสเชอร์', primary_muscle: 'triceps', equipment: 'barbell', difficulty: 'intermediate', is_compound: false, tags: ['triceps', 'mass', 'isolation'] },
  { name: 'Close Grip Bench Press', name_th: 'เบนช์เพรสจับแคบ', primary_muscle: 'triceps', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['triceps', 'push', 'compound'] },
  { name: 'Tricep Dips', name_th: 'ไตรเซ็ปดิปส์', primary_muscle: 'triceps', equipment: 'bodyweight', difficulty: 'beginner', is_compound: false, tags: ['triceps', 'bodyweight'] },
  { name: 'Cable Overhead Tricep Extension', name_th: 'เคเบิลโอเวอร์เฮดไตรเซ็ป', primary_muscle: 'triceps', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['triceps', 'long head', 'cable'] },
  { name: 'Diamond Push-ups', name_th: 'วิดพื้นไดมอนด์', primary_muscle: 'triceps', equipment: 'bodyweight', difficulty: 'intermediate', is_compound: false, tags: ['triceps', 'bodyweight'] },
  { name: 'Tricep Kickbacks', name_th: 'ไตรเซ็ปคิกแบ็ก', primary_muscle: 'triceps', equipment: 'dumbbell', difficulty: 'beginner', is_compound: false, tags: ['triceps', 'isolation'] },

  // ==================== QUADS (10) ====================
  { name: 'Barbell Squat', name_th: 'สควอทบาร์เบล', primary_muscle: 'quads', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['quads', 'legs', 'strength', 'king of exercises'] },
  { name: 'Front Squat', name_th: 'ฟรอนต์สควอท', primary_muscle: 'quads', equipment: 'barbell', difficulty: 'advanced', is_compound: true, tags: ['quads', 'legs', 'strength'] },
  { name: 'Leg Press', name_th: 'เลกเพรส', primary_muscle: 'quads', equipment: 'machine', difficulty: 'beginner', is_compound: true, tags: ['quads', 'legs', 'machine'] },
  { name: 'Leg Extension', name_th: 'เลกเอกซ์เทนชัน', primary_muscle: 'quads', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['quads', 'isolation', 'machine'] },
  { name: 'Bulgarian Split Squat', name_th: 'บัลแกเรียนสปลิตสควอท', primary_muscle: 'quads', equipment: 'dumbbell', difficulty: 'intermediate', is_compound: true, tags: ['quads', 'glutes', 'unilateral'] },
  { name: 'Goblet Squat', name_th: 'กอบเล็ตสควอท', primary_muscle: 'quads', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['quads', 'glutes', 'beginner friendly'] },
  { name: 'Hack Squat', name_th: 'แฮ็กสควอท', primary_muscle: 'quads', equipment: 'machine', difficulty: 'beginner', is_compound: true, tags: ['quads', 'machine'] },
  { name: 'Walking Lunges', name_th: 'ลันจ์เดิน', primary_muscle: 'quads', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['quads', 'glutes', 'unilateral'] },
  { name: 'Step-ups', name_th: 'สเต็ปอัพ', primary_muscle: 'quads', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['quads', 'glutes', 'unilateral', 'functional'] },
  { name: 'Sissy Squat', name_th: 'ซิสซีสควอท', primary_muscle: 'quads', equipment: 'bodyweight', difficulty: 'advanced', is_compound: false, tags: ['quads', 'isolation', 'advanced'] },

  // ==================== HAMSTRINGS (8) ====================
  { name: 'Romanian Deadlift', name_th: 'โรมาเนียนเดดลิฟต์', primary_muscle: 'hamstrings', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['hamstrings', 'glutes', 'hinge'] },
  { name: 'Lying Leg Curl', name_th: 'เลกเคิร์ลนอน', primary_muscle: 'hamstrings', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['hamstrings', 'isolation', 'machine'] },
  { name: 'Seated Leg Curl', name_th: 'เลกเคิร์ลนั่ง', primary_muscle: 'hamstrings', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['hamstrings', 'isolation', 'machine'] },
  { name: 'Stiff Leg Deadlift', name_th: 'สติฟเลกเดดลิฟต์', primary_muscle: 'hamstrings', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['hamstrings', 'glutes', 'hinge'] },
  { name: 'Good Mornings', name_th: 'กูดมอร์นิ่ง', primary_muscle: 'hamstrings', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['hamstrings', 'lower back', 'hinge'] },
  { name: 'Nordic Curl', name_th: 'นอร์ดิกเคิร์ล', primary_muscle: 'hamstrings', equipment: 'bodyweight', difficulty: 'advanced', is_compound: false, tags: ['hamstrings', 'eccentric', 'advanced'] },
  { name: 'Single Leg RDL', name_th: 'สตเลกRDL', primary_muscle: 'hamstrings', equipment: 'dumbbell', difficulty: 'intermediate', is_compound: true, tags: ['hamstrings', 'glutes', 'unilateral', 'balance'] },
  { name: 'Cable Pull Through', name_th: 'เคเบิลพูลทรู', primary_muscle: 'hamstrings', equipment: 'cable', difficulty: 'beginner', is_compound: true, tags: ['hamstrings', 'glutes', 'hinge', 'cable'] },

  // ==================== GLUTES (8) ====================
  { name: 'Hip Thrust', name_th: 'ฮิปทรัสต์', primary_muscle: 'glutes', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['glutes', 'hinge', 'strength'] },
  { name: 'Glute Bridge', name_th: 'กลูทบริดจ์', primary_muscle: 'glutes', equipment: 'bodyweight', difficulty: 'beginner', is_compound: true, tags: ['glutes', 'bodyweight'] },
  { name: 'Cable Kickback', name_th: 'เคเบิลคิกแบ็ก', primary_muscle: 'glutes', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['glutes', 'isolation', 'cable'] },
  { name: 'Sumo Deadlift', name_th: 'ซูโมเดดลิฟต์', primary_muscle: 'glutes', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['glutes', 'hamstrings', 'strength'] },
  { name: 'Sumo Squat', name_th: 'ซูโมสควอท', primary_muscle: 'glutes', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['glutes', 'inner thigh'] },
  { name: 'Machine Kickback', name_th: 'เครื่องคิกแบ็ก', primary_muscle: 'glutes', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['glutes', 'isolation', 'machine'] },
  { name: 'Frog Pump', name_th: 'ฟร็อกปั๊ม', primary_muscle: 'glutes', equipment: 'bodyweight', difficulty: 'beginner', is_compound: false, tags: ['glutes', 'isolation', 'bodyweight'] },
  { name: 'Abduction Machine', name_th: 'เครื่องอับดักชัน', primary_muscle: 'glutes', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['glutes', 'outer hip', 'machine'] },

  // ==================== CALVES (4) ====================
  { name: 'Standing Calf Raise', name_th: 'เคาะน่องยืน', primary_muscle: 'calves', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['calves', 'isolation'] },
  { name: 'Seated Calf Raise', name_th: 'เคาะน่องนั่ง', primary_muscle: 'calves', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['soleus', 'calves', 'isolation'] },
  { name: 'Leg Press Calf Raise', name_th: 'เคาะน่องเลกเพรส', primary_muscle: 'calves', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['calves', 'machine'] },
  { name: 'Smith Machine Calf Raise', name_th: 'เคาะน่องสมิทแมชชีน', primary_muscle: 'calves', equipment: 'smith_machine', difficulty: 'beginner', is_compound: false, tags: ['calves', 'smith machine'] },

  // ==================== CORE (10) ====================
  { name: 'Plank', name_th: 'แพลงก์', primary_muscle: 'core', equipment: 'bodyweight', difficulty: 'beginner', is_compound: false, tags: ['core', 'stability', 'bodyweight'] },
  { name: 'Cable Crunch', name_th: 'เคเบิลครันช์', primary_muscle: 'core', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['abs', 'cable', 'isolation'] },
  { name: 'Hanging Leg Raise', name_th: 'แฮงกิ้งเลกเรส', primary_muscle: 'core', equipment: 'bodyweight', difficulty: 'intermediate', is_compound: false, tags: ['lower abs', 'core', 'bodyweight'] },
  { name: 'Ab Wheel Rollout', name_th: 'แอบวีลโรลเอ้าท์', primary_muscle: 'core', equipment: 'other', difficulty: 'intermediate', is_compound: false, tags: ['core', 'full abs', 'stability'] },
  { name: 'Russian Twist', name_th: 'รัสเซียนทวิสต์', primary_muscle: 'core', equipment: 'bodyweight', difficulty: 'beginner', is_compound: false, tags: ['obliques', 'rotation', 'core'] },
  { name: 'Dead Bug', name_th: 'เดดบัก', primary_muscle: 'core', equipment: 'bodyweight', difficulty: 'beginner', is_compound: false, tags: ['core', 'stability', 'anti-rotation'] },
  { name: 'Pallof Press', name_th: 'แพลลอฟเพรส', primary_muscle: 'core', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['core', 'anti-rotation', 'stability'] },
  { name: 'Woodchops', name_th: 'วูดชอป', primary_muscle: 'core', equipment: 'cable', difficulty: 'beginner', is_compound: false, tags: ['obliques', 'rotation', 'cable'] },
  { name: 'Decline Sit-ups', name_th: 'ซิทอัพเอียงลง', primary_muscle: 'core', equipment: 'machine', difficulty: 'beginner', is_compound: false, tags: ['abs', 'flexion'] },
  { name: 'Mountain Climbers', name_th: 'เมาเทนไคลม์เบอร์', primary_muscle: 'core', equipment: 'bodyweight', difficulty: 'beginner', is_compound: false, tags: ['core', 'cardio', 'bodyweight'] },

  // ==================== CARDIO (8) ====================
  { name: 'Treadmill Run', name_th: 'วิ่งสายพาน', primary_muscle: 'cardio', equipment: 'cardio_machine', difficulty: 'beginner', is_compound: false, tags: ['cardio', 'endurance', 'machine'] },
  { name: 'Stairmaster', name_th: 'สแตร์มาสเตอร์', primary_muscle: 'cardio', equipment: 'cardio_machine', difficulty: 'beginner', is_compound: false, tags: ['cardio', 'glutes', 'machine'] },
  { name: 'Rowing Machine', name_th: 'เครื่องพาย', primary_muscle: 'cardio', equipment: 'cardio_machine', difficulty: 'beginner', is_compound: true, tags: ['cardio', 'back', 'full body', 'machine'] },
  { name: 'Assault Bike', name_th: 'จักรยานอาซอลต์', primary_muscle: 'cardio', equipment: 'cardio_machine', difficulty: 'intermediate', is_compound: false, tags: ['cardio', 'HIIT', 'machine'] },
  { name: 'Jump Rope', name_th: 'กระโดดเชือก', primary_muscle: 'cardio', equipment: 'other', difficulty: 'beginner', is_compound: false, tags: ['cardio', 'coordination', 'endurance'] },
  { name: 'Battle Ropes', name_th: 'เชือกต่อสู้', primary_muscle: 'cardio', equipment: 'other', difficulty: 'intermediate', is_compound: false, tags: ['cardio', 'upper body', 'HIIT'] },
  { name: 'Sled Push', name_th: 'ดันสเลด', primary_muscle: 'cardio', equipment: 'other', difficulty: 'intermediate', is_compound: true, tags: ['cardio', 'quads', 'conditioning', 'full body'] },
  { name: 'Burpees', name_th: 'เบอร์ปี้', primary_muscle: 'cardio', equipment: 'bodyweight', difficulty: 'intermediate', is_compound: true, tags: ['cardio', 'full body', 'HIIT', 'bodyweight'] },

  // ==================== FULL BODY (6) ====================
  { name: 'Deadlift', name_th: 'เดดลิฟต์', primary_muscle: 'full_body', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['full body', 'strength', 'posterior chain', 'king of exercises'] },
  { name: 'Clean and Press', name_th: 'คลีนแอนด์เพรส', primary_muscle: 'full_body', equipment: 'barbell', difficulty: 'advanced', is_compound: true, tags: ['full body', 'power', 'olympic', 'advanced'] },
  { name: 'Thrusters', name_th: 'ทรัสเตอร์', primary_muscle: 'full_body', equipment: 'barbell', difficulty: 'intermediate', is_compound: true, tags: ['full body', 'quads', 'shoulders', 'conditioning'] },
  { name: 'Turkish Get-up', name_th: 'เทอร์กิชเก็ตอัพ', primary_muscle: 'full_body', equipment: 'kettlebell', difficulty: 'advanced', is_compound: true, tags: ['full body', 'stability', 'functional', 'kettlebell'] },
  { name: 'Farmers Walk', name_th: 'ฟาร์มเมอร์วอล์ก', primary_muscle: 'full_body', equipment: 'dumbbell', difficulty: 'beginner', is_compound: true, tags: ['full body', 'grip', 'core', 'functional'] },
  { name: 'Kettlebell Swing', name_th: 'เคตเทิลเบลสวิง', primary_muscle: 'full_body', equipment: 'kettlebell', difficulty: 'intermediate', is_compound: true, tags: ['full body', 'posterior chain', 'power', 'conditioning'] },
]

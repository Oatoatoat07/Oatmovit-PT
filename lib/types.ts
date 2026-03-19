export type UserRole = 'trainer' | 'client'
export type ClientStatus = 'lead' | 'onboarding' | 'active' | 'paused' | 'expired'
export type ProgramStatus = 'draft' | 'active' | 'completed' | 'archived'
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced'
export type GoalType = 'fat_loss' | 'muscle_gain' | 'general_fitness' | 'strength' | 'endurance' | 'body_recomp'
export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'biceps' | 'triceps' | 'forearms' | 'quads' | 'hamstrings' | 'glutes' | 'calves' | 'core' | 'full_body' | 'cardio'
export type EquipmentType = 'barbell' | 'dumbbell' | 'cable' | 'machine' | 'bodyweight' | 'kettlebell' | 'resistance_band' | 'smith_machine' | 'trx' | 'cardio_machine' | 'other'
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced'

export interface Profile {
  id: string
  role: UserRole
  full_name: string
  display_name?: string
  avatar_url?: string
  phone?: string
  line_id?: string
  language: string
  timezone: string
  created_at: string
  updated_at: string
}

export interface ClientProfile {
  id: string
  user_id: string
  trainer_id?: string
  status: ClientStatus
  current_package_id?: string
  package_start_date?: string
  package_end_date?: string
  height_cm?: number
  weight_kg?: number
  body_fat_percent?: number
  age?: number
  gender?: string
  primary_goal?: GoalType
  secondary_goal?: GoalType
  experience: ExperienceLevel
  training_days_per_week: number
  session_duration_minutes: number
  available_equipment: EquipmentType[]
  occupation?: string
  daily_activity_level?: string
  sleep_hours_avg?: number
  stress_level?: string
  injuries?: string
  medical_conditions?: string
  medications?: string
  onboarding_completed: boolean
  onboarding_completed_at?: string
  trainer_notes?: string
  created_at: string
  updated_at: string
  // Joined profile data
  profiles?: Profile
}

export interface Exercise {
  id: string
  name: string
  name_th?: string
  description?: string
  description_th?: string
  primary_muscle: MuscleGroup
  secondary_muscles: MuscleGroup[]
  equipment: EquipmentType
  difficulty: DifficultyLevel
  video_url?: string
  thumbnail_url?: string
  instructions?: string
  instructions_th?: string
  tips?: string
  is_compound: boolean
  is_custom: boolean
  created_by?: string
  tags: string[]
  created_at: string
  updated_at: string
}

export interface Package {
  id: string
  name: string
  name_th?: string
  description?: string
  description_th?: string
  duration_weeks: number
  price_thb: number
  price_usd?: number
  features: string[]
  is_active: boolean
  sort_order: number
  created_at: string
}

export interface Program {
  id: string
  client_id: string
  trainer_id: string
  name: string
  description?: string
  status: ProgramStatus
  duration_weeks: number
  days_per_week: number
  start_date?: string
  end_date?: string
  is_ai_generated: boolean
  ai_generation_prompt?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface ProgramWorkout {
  id: string
  program_id: string
  name: string
  name_th?: string
  day_of_week?: number
  week_number: number
  sort_order: number
  estimated_duration_minutes: number
  warmup_notes?: string
  cooldown_notes?: string
  notes?: string
  created_at: string
  workout_exercises?: WorkoutExercise[]
}

export interface WorkoutExercise {
  id: string
  workout_id: string
  exercise_id: string
  sort_order: number
  sets: number
  reps_min?: number
  reps_max?: number
  reps_target?: string
  weight_prescription?: string
  rest_seconds: number
  tempo?: string
  rpe_target?: number
  superset_group?: string
  circuit_group?: string
  notes?: string
  notes_th?: string
  created_at: string
  exercises?: Exercise
}

export interface WorkoutSession {
  id: string
  client_id: string
  workout_id?: string
  program_id?: string
  started_at: string
  completed_at?: string
  duration_minutes?: number
  overall_feeling?: string
  overall_rpe?: number
  notes?: string
  is_completed: boolean
  created_at: string
}

export interface SetLog {
  id: string
  session_id: string
  workout_exercise_id: string
  set_number: number
  reps_completed?: number
  weight_kg?: number
  rpe_actual?: number
  is_completed: boolean
  is_warmup: boolean
  notes?: string
  created_at: string
}

export interface Checkin {
  id: string
  client_id: string
  weight_kg?: number
  body_fat_percent?: number
  measurements?: Record<string, number>
  energy_level?: string
  sleep_quality?: string
  stress_level?: string
  soreness_level?: number
  hunger_level?: string
  training_adherence?: number
  nutrition_adherence?: number
  photo_front_url?: string
  photo_side_url?: string
  photo_back_url?: string
  client_notes?: string
  trainer_notes?: string
  trainer_reviewed: boolean
  trainer_reviewed_at?: string
  week_number?: number
  checkin_date: string
  created_at: string
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content?: string
  image_url?: string
  is_read: boolean
  read_at?: string
  created_at: string
  profiles?: Profile
}

export interface Conversation {
  id: string
  client_id: string
  trainer_id: string
  last_message_at: string
  client_unread_count: number
  trainer_unread_count: number
  created_at: string
  client_profile?: Profile
  trainer_profile?: Profile
  last_message?: Message
}

export interface Notification {
  id: string
  user_id: string
  type: string
  title: string
  body?: string
  data?: Record<string, unknown>
  is_read: boolean
  read_at?: string
  created_at: string
}

export interface PersonalRecord {
  id: string
  client_id: string
  exercise_id: string
  record_type: string
  value: number
  achieved_at: string
  session_id?: string
  previous_value?: number
  created_at: string
  exercises?: Exercise
}

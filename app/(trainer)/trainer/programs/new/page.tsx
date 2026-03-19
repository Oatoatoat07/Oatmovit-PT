import { createClient } from '@/lib/supabase/server'
import ProgramBuilder from './ProgramBuilder'

export default async function NewProgramPage({
  searchParams,
}: {
  searchParams: Promise<{ clientId?: string }>
}) {
  const { clientId } = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Load clients for the trainer
  const { data: clients } = await supabase
    .from('client_profiles')
    .select('user_id, profiles:user_id (full_name)')
    .eq('trainer_id', user?.id)
    .in('status', ['active', 'onboarding'])
    .order('created_at', { ascending: false })

  // Load exercises for workout builder
  const { data: exercises } = await supabase
    .from('exercises')
    .select('id, name_th, name_en, muscle_group, equipment')
    .order('name_th')

  // Pre-fill client data if clientId provided
  let clientProfile = null
  if (clientId) {
    const { data } = await supabase
      .from('client_profiles')
      .select('*, profiles:user_id (full_name)')
      .eq('user_id', clientId)
      .single()
    clientProfile = data
  }

  return (
    <ProgramBuilder
      trainerId={user?.id ?? ''}
      clients={clients ?? []}
      exercises={exercises ?? []}
      preselectedClientId={clientId}
      preselectedClient={clientProfile}
    />
  )
}

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dfdlrzcjipihpasyboni.supabase.co'
const supabaseAnonKey = 'sb_publishable_pYWUxKGPxdwj6ogx3PUeEA_lJ3Oa0lq'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
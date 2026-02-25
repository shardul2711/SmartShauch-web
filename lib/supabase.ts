
import { createClient } from '@supabase/supabase-js'

import { supabaseUrl, supabaseAnonKey } from '@/lib/env'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
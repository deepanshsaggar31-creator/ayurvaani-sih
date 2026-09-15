import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://xihifwpsyfstqcuvpmiu.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhpaGlmd3BzeWZzdHFjdXZwbWl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxMzY2MjIsImV4cCI6MjA4NTcxMjYyMn0.fXsox080WIwfw9sr6MGCRuPd93E3yTt1ivP2w2kPuCE'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

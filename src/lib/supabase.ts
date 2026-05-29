// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

// Ambil dari Settings > API di Supabase lo
const supabaseUrl = 'https://rjhobjtzuxkfrfvlefeb.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqaG9ianR6dXhrZnJmdmxlZmViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0ODM2NTMsImV4cCI6MjA5NDA1OTY1M30.fCTAZbQBn1uwbi9Cen3iRJqqevhKYa3RAN_hQkE2-ys'

export const supabase = createClient(supabaseUrl, supabaseKey)
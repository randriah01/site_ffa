import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

Crée `.env` à la racine :
```
SUPABASE_URL="https://xsdnobzfxwamxjmpaszm.supabase.co"
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhzZG5vYnpmeHdhbXhqbXBhc3ptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0ODg1OTgsImV4cCI6MjA4ODA2NDU5OH0.DaNUEnVgBv0kXlk0y832r6mWz6hj_qdYD3aQIBafnO8
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qqfsevvetzbgbznnbyqx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxZnNldnZldHpiZ2J6bm5ieXF4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMwMzExNDQsImV4cCI6MjA2ODYwNzE0NH0.b4cRcRtt_70mFLoU_wZkiQ7QptWZdJ8kpyFby1oEsMA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
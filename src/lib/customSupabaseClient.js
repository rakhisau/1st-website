import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://djirtuycyquthelhcgpq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRqaXJ0dXljeXF1dGhlbGhjZ3BxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3MzAxMTgsImV4cCI6MjA4NTMwNjExOH0.RqmS6I5tXeSn_n0SHSTvNeEnef8o-1wQ5pDDfZtI7y0';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};

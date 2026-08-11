import { createClient } from '@supabase/supabase-js';

// Supabase Environment Credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Initialize Supabase Client if credentials exist
export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Submit Membership Pass Application to Supabase `memberships` table
 * @param {Object} formData - { name, email, phone, program }
 */
export async function submitMembershipApplication(formData) {
  try {
    if (!supabase) {
      console.warn('Supabase credentials not found in environment. Simulated local submission:', formData);
      // Fallback local storage backup for demo/testing
      const existing = JSON.parse(localStorage.getItem('ronin_memberships') || '[]');
      existing.push({ ...formData, created_at: new Date().toISOString() });
      localStorage.setItem('ronin_memberships', JSON.stringify(existing));
      
      return { 
        success: true, 
        isDemo: true, 
        message: 'Application recorded locally! (Connect VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY to send directly to your database).' 
      };
    }

    const { data, error } = await supabase
      .from('memberships')
      .insert([
        {
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone || '',
          selected_program: formData.program || 'Bushido Strength',
          created_at: new Date().toISOString()
        }
      ])
      .select();

    if (error) {
      console.error('Supabase Insert Error:', error);
      throw error;
    }

    return { success: true, isDemo: false, data };
  } catch (err) {
    console.error('Membership submission failed:', err);
    return { success: false, error: err.message || 'Submission failed' };
  }
}

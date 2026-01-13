// supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,        // Keeps session in localStorage
    autoRefreshToken: true,      // Refreshes tokens automatically
    detectSessionInUrl: true,    // This is important for magic links
    flowType: 'pkce'             // This is the flow type
  },
})

// Add memberService exports
export const memberService = {
  sendOTP: async (email: string, type: string, additionalData?: any) => {
    try {
      console.log('=== SENDING MAGIC LINK ===');
      console.log('Email:', email);
      console.log('Type:', type);
      console.log('Additional Data:', additionalData);

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            action: type, // 'registration' or 'deregistration'
            ...(type === 'deregistration' && {
              id_number: additionalData?.id_number,
              reason: additionalData?.reason
            }),
            ...(type === 'registration' && {
              formData: additionalData
            })
          }
        }
      });

      if (error) {
        console.error('Error sending magic link:', error);
        return { success: false, error: error.message };
      }

      console.log('=== MAGIC LINK SENT SUCCESSFULLY ===');
      return { success: true, error: null };
    } catch (err) {
      console.error('Error in sendOTP:', err);
      return { success: false, error: 'Failed to send verification email' };
    }
  },

  registerMember: async (formData: any) => {
    try {
      // Validate required fields
      const requiredFields = [
        'id_number', 'phone_number', 'email', 'sur_name', 'other_names', 
        'date_of_birth', 'county', 'constituency', 'ward', 'religion', 'ethnicity'
      ];
      
      for (const field of requiredFields) {
        if (!formData[field]) {
          return { success: false, error: `Missing required field: ${field}` };
        }
      }

      // Check if member already exists
      const { data: existingMember, error: checkError } = await supabase
        .from('members')
        .select('id_number, phone_number, email')
        .or(`id_number.eq.${formData.id_number},phone_number.eq.${formData.phone_number},email.eq.${formData.email}`);

      if (checkError) {
        console.error('Error checking existing member:', checkError);
        return { success: false, error: 'Registration check failed' };
      }

      if (existingMember && existingMember.length > 0) {
        const conflict = existingMember[0];
        if (conflict.id_number === formData.id_number) {
          return { success: false, error: 'ID number already registered' };
        }
        if (conflict.phone_number === formData.phone_number) {
          return { success: false, error: 'Phone number already registered' };
        }
        if (conflict.email === formData.email) {
          return { success: false, error: 'Email already registered' };
        }
      }

      // Insert new member with CORRECT field names
      const { data, error } = await supabase
        .from('members')
        .insert([{
          sur_name: formData.sur_name,
          other_names: formData.other_names,
          id_number: formData.id_number,
          phone_number: formData.phone_number,
          email: formData.email,
          sex: formData.sex,
          date_of_birth: formData.date_of_birth.split('T')[0], // Extract date part
          member_category: formData.member_category || 'Ordinary',
          sig_category: formData.sig_category || '',
          ncpwd_number: formData.ncpwd_number || '',
          county: formData.county,
          constituency: formData.constituency,
          ward: formData.ward,
          religion: formData.religion,
          ethnicity: formData.ethnicity,
          terms_accepted: formData.terms_accepted || false,
          data_consent: formData.data_consent || false,
          status: 'active',
          registration_date: new Date().toISOString(),
          last_updated: new Date().toISOString()
        }])
        .select()
        .single();

      if (error) {
        console.error('Error registering member:', error);
        return { success: false, error: 'Registration failed: ' + error.message };
      }

      return { success: true, error: null, member: data };
    } catch (err) {
      console.error('Error in registerMember:', err);
      return { success: false, error: 'Registration failed' };
    }
  },

  deregisterMember: async (idNumber: string, email: string, reason: string) => {
    try {
      console.log('=== DEREGISTER MEMBER CALLED ===');
      console.log('Input:', { idNumber, email, reason });

      // Verify member exists and is active
      const { data: member, error: findError } = await supabase
        .from('members')
        .select('*')
        .eq('id_number', idNumber)
        .eq('email', email)
        .eq('status', 'active') // Only allow deregistration of active members
        .single();

      console.log('Member lookup result:', { member, findError });

      if (findError || !member) {
        const errorMsg = 'Member not found, credentials invalid, or member already deregistered';
        console.error(errorMsg, { idNumber, email });
        return { success: false, error: errorMsg };
      }

      // Update member status to deregistered
      const { error: updateError } = await supabase
        .from('members')
        .update({
          status: 'deregistered',
          deregistration_date: new Date().toISOString(),
          deregistration_reason: reason,
          last_updated: new Date().toISOString()
        })
        .eq('id', member.id);

      console.log('Member update result:', { updateError });

      if (updateError) {
        console.error('Error deregistering member:', updateError);
        return { success: false, error: 'Deregistration failed: ' + updateError.message };
      }

      // Create a deregistration record in your new table
      const { error: logError } = await supabase
        .from('deregistrations')
        .insert([{
          member_id: member.id,
          id_number: idNumber,
          email: email,
          phone_number: member.phone_number,
          reason: reason,
          status: 'approved',
          processed_at: new Date().toISOString(),
          verification_completed_at: new Date().toISOString()
        }]);

      console.log('Deregistration log result:', { logError });

      if (logError) {
        console.error('Error creating deregistration log:', logError);
        // Don't return error here as the main deregistration was successful
      }

      console.log('=== DEREGISTRATION SUCCESSFUL ===');
      return { success: true, error: null };
    } catch (err) {
      console.error('Error in deregisterMember:', err);
      return { success: false, error: 'Deregistration failed: ' + (err instanceof Error ? err.message : 'Unknown error') };
    }
  },

  verifyMemberAccess: async (email: string, idNumber: string) => {
    try {
      const { data, error } = await supabase
        .from('members')
        .select('*')
        .eq('email', email)
        .eq('id_number', idNumber)
        .single();

      if (error || !data) {
        return { success: false, error: 'Member not found or access denied' };
      }

      return { success: true, error: null, member: data };
    } catch (err) {
      console.error('Error verifying member access:', err);
      return { success: false, error: 'Access verification failed' };
    }
  },

  loginMember: async (id_number: string, phone_number: string) => {
    try {
      const { data, error } = await supabase
        .from('members')
        .select('*')
        .eq('id_number', id_number)
        .eq('phone_number', phone_number)
        .single();

      if (error) {
        return { member: null, error: 'Invalid credentials' };
      }

      if (!data) {
        return { member: null, error: 'Member not found' };
      }

      if (data.status !== 'active') {
        return { member: null, error: 'Account is not active' };
      }

      return { member: data, error: null };
    } catch (err) {
      console.error('Error in loginMember:', err);
      return { member: null, error: 'Login failed' };
    }
  }
} // This closing brace was missing

export default supabase;
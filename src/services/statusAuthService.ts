// import { supabase } from '../supabase';

// // Add this interface definition
// interface VerifyStatusResult {
//   success: boolean;
//   error?: string | null;
//   data?: {
//     email: string;
//     idNumber: string;
//   };
// }

// export const statusAuthService = {
//   // Send magic link for status verification
//   sendStatusVerification: async (email: string, idNumber: string) => {
//     try {
//       const { error } = await supabase.auth.signInWithOtp({
//         email,
//         options: {
//           emailRedirectTo: `${window.location.origin}/status-verify?id_number=${encodeURIComponent(idNumber)}&email=${encodeURIComponent(email)}`,
//           data: {
//             action: 'status_check',
//             timestamp: new Date().toISOString()
//           }
//         }
//       });

//       if (error) {
//         console.error('Error sending status verification:', error);
//         return { success: false, error: error.message };
//       }

//       return { success: true, error: null, data: { email, idNumber } };
//     } catch (err) {
//       console.error('Error in sendStatusVerification:', err);
//       return { success: false, error: 'Failed to send verification email' };
//     }
//   },

//   // Verify the status check session
//   verifyStatusSession: async (): Promise<VerifyStatusResult> => {
//     try {
//       // First, check if we need to process URL fragments
//       const hash = window.location.hash;
//       if (hash && hash.includes('access_token')) {
//         // Process URL fragments to establish session using the newer method
//         const { data: { session: urlSession }, error: urlError } = 
//           await supabase.auth.getSession();
        
//         if (urlError) {
//           console.error('URL session error:', urlError);
//           return { success: false, error: 'Failed to process verification link' };
//         }
        
//         if (!urlSession) {
//           return { success: false, error: 'No valid session found from URL' };
//         }
//       }

//       const { data: { session }, error } = await supabase.auth.getSession();
      
//       if (error || !session) {
//         return { success: false, error: 'No valid session found' };
//       }

//       // Get data from URL parameters (more reliable than metadata)
//       const urlParams = new URLSearchParams(window.location.search);
//       const idNumber = urlParams.get('id_number');
//       const emailFromUrl = urlParams.get('email');
      
//       // Fallback to session email if not in URL
//       const email = emailFromUrl || session.user.email;

//       if (!idNumber || !email) {
//         return { success: false, error: 'Invalid verification session - missing credentials' };
//       }

//       // Verify the session action
//       const action = session.user.app_metadata?.action || session.user.user_metadata?.action;
//       if (action !== 'status_check') {
//         return { success: false, error: 'Invalid verification session type' };
//       }

//       // Clean up the session
//       await supabase.auth.signOut();

//       return { 
//         success: true, 
//         error: null, 
//         data: { email, idNumber } 
//       };
//     } catch (err) {
//       console.error('Error verifying status session:', err);
//       return { success: false, error: 'Session verification failed' };
//     }
//   }
// };
// statusAuthService.ts

import { supabase } from '../supabase';

interface VerifyStatusResult {
  success: boolean;
  error?: string | null;
  data?: {
    email: string;
    idNumber: string;
  };
}

export const statusAuthService = {
  // Send magic link for status verification
  sendStatusVerification: async (email: string, idNumber: string) => {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/status-verify?id_number=${encodeURIComponent(
            idNumber
          )}&email=${encodeURIComponent(email)}&action=status_check`,
        },
      });

      if (error) {
        console.error('Error sending status verification:', error);
        return { success: false, error: error.message };
      }

      return { success: true, error: null, data: { email, idNumber } };
    } catch (err) {
      console.error('Error in sendStatusVerification:', err);
      return { success: false, error: 'Failed to send verification email' };
    }
  },

  // Verify the status check session
  verifyStatusSession: async (): Promise<VerifyStatusResult> => {
    try {
      // Process URL fragments (access_token etc.)
      const hash = window.location.hash;
      if (hash && hash.includes('access_token')) {
        const {
          data: { session: urlSession },
          error: urlError,
        } = await supabase.auth.getSession();

        if (urlError) {
          console.error('URL session error:', urlError);
          return { success: false, error: 'Failed to process verification link' };
        }

        if (!urlSession) {
          return { success: false, error: 'No valid session found from URL' };
        }
      }

      // Get session
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error || !session) {
        return { success: false, error: 'No valid session found' };
      }

      // ✅ Get values from URL instead of metadata
      const urlParams = new URLSearchParams(window.location.search);
      const idNumber = urlParams.get('id_number');
      const email = urlParams.get('email');
      const action = urlParams.get('action');

      if (!idNumber || !email) {
        return {
          success: false,
          error: 'Invalid verification session - missing credentials',
        };
      }

      if (action !== 'status_check') {
        return {
          success: false,
          error: 'Invalid verification session type',
        };
      }

      // Clean up the session after successful verification
      await supabase.auth.signOut();

      return {
        success: true,
        error: null,
        data: { email, idNumber },
      };
    } catch (err) {
      console.error('Error verifying status session:', err);
      return { success: false, error: 'Session verification failed' };
    }
  },
};

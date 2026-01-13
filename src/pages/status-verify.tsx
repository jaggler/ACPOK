// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { statusAuthService } from '../services/statusAuthService';
// import { memberService, supabase } from '../supabase';

// interface MemberData {
//   id: string;
//   member_number: string;
//   sur_name: string;
//   other_names: string;
//   id_number: string;
//   phone_number: string;
//   email: string;
//   sex: string;
//   date_of_birth: string;
//   member_category: string;
//   sig_category: string;
//   ncpwd_number: string;
//   county: string;
//   constituency: string;
//   ward: string;
//   religion: string;
//   ethnicity: string;
//   terms_accepted: boolean;
//   data_consent: boolean;
//   registration_date: string;
//   status: 'active' | 'pending' | 'deregistered' | 'suspended';
//   last_updated: string;
// }

// const StatusVerify = () => {
//   const [isVerifying, setIsVerifying] = useState(true);
//   const [error, setError] = useState('');
//   const [memberData, setMemberData] = useState<MemberData | null>(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const verifyAndFetchStatus = async () => {
//       try {
//         // First, check if we're in a callback scenario and need to process URL fragments
//         const hash = window.location.hash;
//         if (hash && hash.includes('access_token')) {
//           // This is a callback from magic link - we need to process the URL fragments
//           const { data: { session }, error: sessionError } = await supabase.auth.getSession();
          
//           if (sessionError) {
//             console.error('Session error:', sessionError);
//             setError('Failed to process authentication');
//             setIsVerifying(false);
//             return;
//           }

//           if (!session) {
//             setError('Invalid or expired verification link');
//             setIsVerifying(false);
//             return;
//           }
//         }

//         // Now verify the status session
//         const { success, error: verifyError, data } = await statusAuthService.verifyStatusSession();
        
//         if (!success) {
//           setError(verifyError || 'Verification failed');
//           setIsVerifying(false);
//           return;
//         }

//         // Check if data is defined before accessing its properties
//         if (!data || !data.email || !data.idNumber) {
//           setError('Invalid verification data received');
//           setIsVerifying(false);
//           return;
//         }

//         // Fetch member data using the verified credentials
//         const { success: memberSuccess, error: memberError, member } = 
//           await memberService.verifyMemberAccess(data.email, data.idNumber);

//         if (!memberSuccess || !member) {
//           setError(memberError || 'Failed to fetch member data');
//           setIsVerifying(false);
//           return;
//         }

//         setMemberData(member);
//         setIsVerifying(false);
        
//       } catch (err) {
//         console.error('Error in verification process:', err);
//         setError('An unexpected error occurred');
//         setIsVerifying(false);
//       }
//     };

//     verifyAndFetchStatus();
//   }, [navigate]);

//   if (isVerifying) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-acpok-yellow mx-auto mb-4"></div>
//           <p className="text-gray-600">Verifying your access...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="bg-red-100 p-4 rounded-lg mb-4">
//             <p className="text-red-800">{error}</p>
//           </div>
//           <button
//             onClick={() => navigate('/member-status')}
//             className="bg-acpok-yellow text-acpok-black px-6 py-2 rounded-md font-semibold hover:bg-acpok-gold"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-12">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {memberData && (
//           <div className="bg-white rounded-lg shadow-lg p-8">
//             <h2 className="text-2xl font-bold mb-6">Your Membership Status</h2>
//             <div className="space-y-4">
//               <div>
//                 <strong>Name:</strong> {memberData.sur_name} {memberData.other_names}
//               </div>
//               <div>
//                 <strong>Status:</strong> <span className="capitalize">{memberData.status}</span>
//               </div>
//               <div>
//                 <strong>Member Number:</strong> {memberData.member_number}
//               </div>
//               <div>
//                 <strong>ID Number:</strong> {memberData.id_number}
//               </div>
//               <div>
//                 <strong>Phone:</strong> {memberData.phone_number}
//               </div>
//               <div>
//                 <strong>Email:</strong> {memberData.email}
//               </div>
//               <div>
//                 <strong>County:</strong> {memberData.county}
//               </div>
//               <div>
//                 <strong>Constituency:</strong> {memberData.constituency}
//               </div>
//               <div>
//                 <strong>Ward:</strong> {memberData.ward}
//               </div>
//               <div>
//                 <strong>Registration Date:</strong> {new Date(memberData.registration_date).toLocaleDateString()}
//               </div>
//             </div>
//             <button
//               onClick={() => navigate('/member-status')}
//               className="mt-6 bg-acpok-yellow text-acpok-black px-6 py-2 rounded-md font-semibold hover:bg-acpok-gold"
//             >
//               Check Another Status
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StatusVerify;

// StatusVerify.tsx

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { statusAuthService } from '../services/statusAuthService';
import { memberService, supabase } from '../supabase';

interface MemberData {
  id: string;
  member_number: string;
  sur_name: string;
  other_names: string;
  id_number: string;
  phone_number: string;
  email: string;
  sex: string;
  date_of_birth: string;
  member_category: string;
  sig_category: string;
  ncpwd_number: string;
  county: string;
  constituency: string;
  ward: string;
  religion: string;
  ethnicity: string;
  terms_accepted: boolean;
  data_consent: boolean;
  registration_date: string;
  status: 'active' | 'pending' | 'deregistered' | 'suspended';
  last_updated: string;
}

const StatusVerify = () => {
  const [isVerifying, setIsVerifying] = useState(true);
  const [error, setError] = useState('');
  const [memberData, setMemberData] = useState<MemberData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyAndFetchStatus = async () => {
      try {
        const { success, error: verifyError, data } =
          await statusAuthService.verifyStatusSession();

        if (!success) {
          // More descriptive error messaging
          if (verifyError?.includes('Invalid verification session type')) {
            setError(
              'This link is not valid for checking your membership status. Please request a new verification link.'
            );
          } else if (verifyError?.includes('missing credentials')) {
            setError(
              'The verification link is missing important details (email or ID number). Please try again.'
            );
          } else {
            setError(verifyError || 'Verification failed. Please try again.');
          }
          setIsVerifying(false);
          return;
        }

        if (!data?.email || !data?.idNumber) {
          setError('Invalid verification data received');
          setIsVerifying(false);
          return;
        }

        // Fetch member data
        const {
          success: memberSuccess,
          error: memberError,
          member,
        } = await memberService.verifyMemberAccess(data.email, data.idNumber);

        if (!memberSuccess || !member) {
          setError(memberError || 'Failed to fetch member data');
          setIsVerifying(false);
          return;
        }

        setMemberData(member);
        setIsVerifying(false);
      } catch (err) {
        console.error('Error in verification process:', err);
        setError('An unexpected error occurred');
        setIsVerifying(false);
      }
    };

    verifyAndFetchStatus();
  }, [navigate]);

  if (isVerifying) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-acpok-yellow mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying your access...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="bg-red-100 p-4 rounded-lg mb-4">
            <p className="text-red-800">{error}</p>
          </div>
          <button
            onClick={() => navigate('/member-status')}
            className="bg-acpok-yellow text-acpok-black px-6 py-2 rounded-md font-semibold hover:bg-acpok-gold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {memberData && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Your Membership Status</h2>
            <div className="space-y-4">
              <div>
                <strong>Name:</strong> {memberData.sur_name}{' '}
                {memberData.other_names}
              </div>
              <div>
                <strong>Status:</strong>{' '}
                <span className="capitalize">{memberData.status}</span>
              </div>
              <div>
                <strong>Member Number:</strong> {memberData.member_number}
              </div>
              <div>
                <strong>ID Number:</strong> {memberData.id_number}
              </div>
              <div>
                <strong>Phone:</strong> {memberData.phone_number}
              </div>
              <div>
                <strong>Email:</strong> {memberData.email}
              </div>
              <div>
                <strong>County:</strong> {memberData.county}
              </div>
              <div>
                <strong>Constituency:</strong> {memberData.constituency}
              </div>
              <div>
                <strong>Ward:</strong> {memberData.ward}
              </div>
              <div>
                <strong>Registration Date:</strong>{' '}
                {new Date(memberData.registration_date).toLocaleDateString()}
              </div>
            </div>
            <button
              onClick={() => navigate('/member-status')}
              className="mt-6 bg-acpok-yellow text-acpok-black px-6 py-2 rounded-md font-semibold hover:bg-acpok-gold"
            >
              Check Another Status
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusVerify;

import React, { useState, useEffect } from 'react';
import { UserPlus, UserMinus, Shield, CheckCircle } from 'lucide-react';
import { kenyanCounties, County, Constituency, Ward } from '../data/kenyanLocations';
import { memberService, supabase } from '../supabase';
import { Link, useNavigate } from 'react-router-dom';

interface FormData {
  sur_name: string;
  other_names: string;
  id_number: string;
  phone_number: string;
  email: string;
  sex: string | '';
  date_of_birth: string;
  member_category: string; 
  sig_category: string;
  ncpwd_number: string; 
  county: string;
  constituency: string;
  ward: string;
  religion: string;
  ethnicity: string;
  terms_accepted:boolean;
  data_consent: boolean;
}

interface FormErrors {
  sur_name?: string;
  other_names?: string;
  id_number?: string;
  phone_number?: string;
  email?: string;
  sex?: string;
  date_of_birth?: string;
  member_category?: string;
  sig_category?: string;
  ncpwd_number?: string;
  county?: string;
  constituency?: string;
  ward?: string;
  religion?: string;
  ethnicity?: string;
  terms_accepted?: string;
  data_consent?: string;
}

const Registration = () => {
  const [activeTab, setActiveTab] = useState<'register' | 'deregister'>('register');
  const [formData, setFormData] = useState<FormData>({
    sur_name: '',
    other_names: '',
    id_number: '',
    phone_number: '',
    email: '',
    sex: '',
    date_of_birth: '', 
    member_category: 'Ordinary',
    sig_category: '',
    ncpwd_number: '', 
    county: 'Nairobi County',
    constituency: '',
    ward: '',
    religion: '',
    ethnicity: '',
    terms_accepted: false,
    data_consent: false,
  });

  const religions = [
    'Buddhism',
    'Christianity',
    'Hinduism',
    'Islam',
    'Judaism',
    'Traditional African Religion',
    'Other Religion',
    'No Religion'
  ];

  const ethnicities = [
    'Ajuran',
    'Bajun',
    'Basuba',
    'Boni-Sanye',
    'Boran',
    'Burji',
    'Dasnach-Shangil',
    'Degodia',
    'Dorobo',
    'Elmolo',
    'Embu',
    'Gabra',
    'Gosha',
    'Gureeh',
    'Hawiyah',
    'Kalenjin',
    'Kamba',
    'Kenya Arab',
    'Kenyan Asian',
    'Kenyan European',
    'Kikuyu',
    'Kisii',
    'Kuria',
    'Luhya',
    'Luo',
    'Maasai',
    'Mbere',
    'Meru',
    'Mijikenda',
    'Njemps',
    'Ogaden',
    'Orma',
    'Other Kenyan',
    'Pokomo',
    'Pokot',
    'Rendille',
    'Sakuye',
    'Samburu',
    'Somoli-So-State',
    'Swahili-Shirazi',
    'Taita',
    'Taveta',
    'Teso',
    'Tharaka',
    'Turkana',
  ];
  
  const [availableConstituencies, setAvailableConstituencies] = useState<Constituency[]>([]);
  const [availableWards, setAvailableWards] = useState<Ward[]>([]);
  const [otpStep, setOtpStep] = useState<'send' | 'verify' | 'complete'>('send');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [memberNumber, setMemberNumber] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const navigate = useNavigate();

  // Deregistration states
  const [deregData, setDeregData] = useState({
    idNumber: '',
    email: '',
    reason: ''
  });
  /*const [deregOtpStep, setDeregOtpStep] = useState<'send' | 'verify' | 'complete'>('send');
  const [deregOtp, setDeregOtp] = useState('');
  const [deregOtpError, setDeregOtpError] = useState('');
*/
  const sigCategories = [
    { value: '', label: 'Select SIG category (if applicable)' },
    { value: 'PWD', label: 'Person With Disability (PWD) (NCPWD)' },
    { value: 'Minority', label: 'Minority' },
    { value: 'Marginalized', label: 'Marginalized' },
  ];

  const memberCategories = [
    { value: 'Ordinary', label: 'Ordinary Membership' },
  ];

  useEffect(() => {
    const selectedCounty = kenyanCounties.find(county => county.name === formData.county);
    if (selectedCounty) {
      setAvailableConstituencies(selectedCounty.constituencies);
      setFormData(prev => ({ ...prev, constituency: '', ward: '' }));
    }
  }, [formData.county]);

  useEffect(() => {
    const selectedConstituency = availableConstituencies.find(
      constituency => constituency.name === formData.constituency
    );
    if (selectedConstituency) {
      setAvailableWards(selectedConstituency.wards);
      setFormData(prev => ({ ...prev, ward: '' }));
    }
  }, [formData.constituency, availableConstituencies]);

  useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  const success = urlParams.get('success');
  const error = urlParams.get('error');
  const memberNumberParam = urlParams.get('memberNumber');


  if (success === 'registered' && memberNumberParam) {
    setSubmitStatus('success');
    setMemberNumber(memberNumberParam);
    setActiveTab('register');
    
    // Clear the URL parameters without reloading
    const newUrl = window.location.pathname;
    window.history.replaceState({}, '', newUrl);
  } else if (success === 'deregistered') {
    setSubmitStatus('success');
    setActiveTab('deregister');
    
    // Clear the URL parameters without reloading
    const newUrl = window.location.pathname;
    window.history.replaceState({}, '', newUrl);
  } else if (error) {
    const message = urlParams.get('message');
    alert(`Operation failed: ${error}${message ? ` - ${message}` : ''}`);
    
    // Clear the URL parameters without reloading
    const newUrl = window.location.pathname;
    window.history.replaceState({}, '', newUrl);
  }
}, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.sur_name.trim()) newErrors.sur_name = 'Surname is required';
    if (!formData.other_names.trim()) newErrors.other_names = 'Other names are required';
    
    if (!formData.id_number.trim()) {
      newErrors.id_number = 'ID or Passport number is required';
    } else if (!/^(\d{7,8}|[A-Za-z]\d{7})$/.test(formData.id_number)) {
      newErrors.id_number = 'Enter valid ID (7-8 digits) or Passport (letter + 7 digits)';
    }
    
    if (!formData.phone_number.trim()) {
      newErrors.phone_number = 'Phone number is required';
    } else if (!/^(\+254|0)[17]\d{8}$/.test(formData.phone_number)) {
      newErrors.phone_number = 'Enter valid Kenyan phone number';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter valid email address';
    }
    
    if (!formData.sex) newErrors.sex = 'Please select sex';
    if (!formData.date_of_birth) newErrors.date_of_birth = 'Date of birth is required';
    if (!formData.member_category) newErrors.member_category = 'Please select membership category';
    if (!formData.county) newErrors.county = 'Please select county';
    if (!formData.constituency) newErrors.constituency = 'Please select constituency';
    if (!formData.ward) newErrors.ward = 'Please select ward';
    if (!formData.religion) newErrors.religion = 'Please select religion';
    if (!formData.ethnicity) newErrors.ethnicity = 'Please select ethnicity';
    if (!formData.terms_accepted) newErrors.terms_accepted = 'You must accept the terms and conditions';
    if (!formData.data_consent) newErrors.data_consent = 'You must consent to data usage';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegistration = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!validateForm()) return;
  
  setIsSubmitting(true);

  try {
    // First try to create the auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2), // Random password
      options: {
        data: {
          action: 'registration',
          formData: formData,
          id_number: formData.id_number
        },
        emailRedirectTo: `${window.location.origin}/auth/callback`
      }
    });

    if (authError) {
      console.error('Auth error:', authError);
      alert(`Registration failed: ${authError.message}`);
      return;
    }

    alert('A verification email has been sent. Please check your email to complete registration.');
    
    // Reset form
    setFormData({
      sur_name: '',
      other_names: '',
      id_number: '',
      phone_number: '',
      email: '',
      sex: '',
      date_of_birth: '',
      member_category: 'Ordinary',
      sig_category: '',
      ncpwd_number: '',
      county: 'Nairobi County',
      constituency: '',
      ward: '',
      religion: '',
      ethnicity: '',
      terms_accepted: false,
      data_consent: false,
    });
    
  } catch (err) {
    console.error('Unexpected error:', err);
    alert('An unexpected error occurred. Please try again.');
  } finally {
    setIsSubmitting(false);
  }
};


// In Registration.tsx - Update the deregistration part
// In Registration.tsx - updated handleDeregistration
const handleDeregistration = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!deregData.idNumber || !deregData.email) {
    alert('Please provide both ID number and email address');
    return;
  }

  setIsSubmitting(true);

  try {
    // ✅ Step 1: Clear any previous Supabase session (important to prevent stale "registration" metadata)
    await supabase.auth.signOut();

    // ✅ Step 2: Send OTP email with correct deregistration metadata
    const { error } = await supabase.auth.signInWithOtp({
      email: deregData.email,
     options: {
    emailRedirectTo: `${window.location.origin}/auth/callback?action=deregistration&id_number=${deregData.idNumber}&reason=${encodeURIComponent(deregData.reason)}`
  }
});

    if (error) {
      console.error('OTP Error:', error);
      alert(`Failed to send verification email: ${error.message}`);
      return;
    }

    alert('A verification email has been sent. Please check your email and click the link to complete deregistration.');

    // ✅ Step 3: Reset the deregistration form
    setDeregData({ idNumber: '', email: '', reason: '' });

  } catch (err) {
    console.error('Unexpected error:', err);
    alert('An unexpected error occurred. Please try again.');
  } finally {
    setIsSubmitting(false);
  }
};

/*const handleDeregistration = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!deregData.idNumber || !deregData.email) {
    alert('Please provide both ID number and email address');
    return;
  }

  setIsSubmitting(true);

  try {
    // Send magic link for deregistration with proper data
const { success, error: otpError } = await memberService.sendOTP(
  deregData.email, 
  'deregistration',
  { 
    id_number: deregData.idNumber,
    reason: deregData.reason,
    email: deregData.email 
  }
);
    
    if (success) {
      alert('A verification email has been sent. Please check your email and click the link to complete deregistration.');
      // Reset form
      setDeregData({ idNumber: '', email: '', reason: '' });
    } else {
      alert(`Failed to send verification email: ${otpError}`);
    }
  } catch (err) {
    console.error('Unexpected error:', err);
    alert('An unexpected error occurred. Please try again.');
  } finally {
    setIsSubmitting(false);
  }
};*/



  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
      if (errors[name as keyof FormErrors]) {
        setErrors(prev => ({ ...prev, [name]: undefined }));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-heading font-bold text-acpok-black mb-4">
            ACPOK Membership
          </h1>
          <p className="text-lg text-gray-600">
            Join the Achievement Party of Kenya or manage your membership
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab('register')}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'register'
                  ? 'bg-acpok-yellow text-acpok-black shadow-md'
                  : 'text-gray-600 hover:text-acpok-black'
              }`}
            >
              <UserPlus className="h-5 w-5" />
              <span>Register</span>
            </button>
            <button
              onClick={() => setActiveTab('deregister')}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'deregister'
                  ? 'bg-acpok-yellow text-acpok-black shadow-md'
                  : 'text-gray-600 hover:text-acpok-black'
              }`}
            >
              <UserMinus className="h-5 w-5" />
              <span>Deregister</span>
            </button>
          </div>
        </div>
        {/* Success Message */}

        {submitStatus === 'success' && activeTab === 'register' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="text-lg font-semibold text-green-800">
                  Registration Successful!
                </h3>
                {memberNumber && (
                  <p className="text-green-700">
                    Your member number is: <strong className="text-acpok-black">{memberNumber}</strong>
                  </p>
                )}
                <p className="text-green-700 text-sm mt-1">
                  Welcome to ACPOK! You will receive a confirmation email shortly.
                </p>
              </div>
            </div>
          </div>
        )}

        {submitStatus === 'success' && activeTab === 'deregister' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="text-lg font-semibold text-green-800">
                  Deregistration Successful!
                </h3>
                <p className="text-green-700 text-sm mt-1">
                  Your membership has been deactivated. Thank you for your past participation.
                </p>
              </div>
            </div>
          </div>
        )}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Aspirant?{' '}
            <Link
              to="/login"
              className="text-acpok-gold font-medium hover:text-acpok-yellow"
            >
              Login here
            </Link>
          </p>
        </div>

        {activeTab === 'register' ? (
          /* Registration Form */
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-acpok-yellow p-2 rounded-full">
                <Shield className="h-6 w-6 text-acpok-black" />
              </div>
              <h2 className="text-2xl font-heading font-bold text-acpok-black">
                Join ACPOK Today
              </h2>
            </div>

            <form onSubmit={handleRegistration} className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Surname *
                  </label>
                  <input
                    type="text"
                    name="sur_name"
                    value={formData.sur_name}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.sur_name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter surname"
                  />
                  {errors.sur_name && <p className="text-red-500 text-sm mt-1">{errors.sur_name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Other Names
                  </label>
                  <input
                    type="text"
                    name="other_names"
                    value={formData.other_names}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
                    placeholder="Enter other names (optional)"
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ID Number/Passport Number *
                  </label>
                  <input
                    type="text"
                    name="id_number"
                    value={formData.id_number}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.id_number ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter ID or Passport number"
                  />
                  {errors.id_number && <p className="text-red-500 text-sm mt-1">{errors.id_number}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.phone_number ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+254 or 07XX XXX XXX"
                  />
                  {errors.phone_number && <p className="text-red-500 text-sm mt-1">{errors.phone_number}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter email address"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sex *
                  </label>
                  <select
                    name="sex"
                    value={formData.sex}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.sex ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select sex</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.sex && <p className="text-red-500 text-sm mt-1">{errors.sex}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    name="date_of_birth"
                    value={formData.date_of_birth}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.date_of_birth ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.date_of_birth && <p className="text-red-500 text-sm mt-1">{errors.date_of_birth}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Membership Category *
                  </label>
                  <select
                    name="member_category"
                    value={formData.member_category}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.member_category ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    {memberCategories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                  {errors.member_category && <p className="text-red-500 text-sm mt-1">{errors.member_category}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Interest Group (SIG)
                  </label>
                  <select
                    name="sig_category"
                    value={formData.sig_category}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
                  >
                    {sigCategories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
                {formData.sig_category === 'PWD' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      NCPWD Number *
                    </label>
                    <input
                      type="text"
                      name="ncpwd_number"
                      value={formData.ncpwd_number}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
                      placeholder="Enter NCPWD registration number"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ethnicity *
                </label>
                <select
                  name="ethnicity"
                  value={formData.ethnicity}
                  onChange={handleInputChange}
                  className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                    errors.ethnicity ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select ethnicity</option>
                  {ethnicities.map((ethnicity) => (
                    <option key={ethnicity} value={ethnicity}>
                      {ethnicity}
                    </option>
                  ))}
                </select>
                {errors.ethnicity && <p className="text-red-500 text-sm mt-1">{errors.ethnicity}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Religion *
                  </label>
                  <select
                    name="religion"
                    value={formData.religion}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.religion ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select religion</option>
                    {religions.map((religion) => (
                      <option key={religion} value={religion}>
                        {religion}
                      </option>
                    ))}
                  </select>
                  {errors.religion && <p className="text-red-500 text-sm mt-1">{errors.religion}</p>}
                </div>
              </div>

              {/* Location Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    County *
                  </label>
                  <select
                    name="county"
                    value={formData.county}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.county ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    {kenyanCounties.map((county) => (
                      <option key={county.name} value={county.name}>
                        {county.name}
                      </option>
                    ))}
                  </select>
                  {errors.county && <p className="text-red-500 text-sm mt-1">{errors.county}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Constituency *
                  </label>
                  <select
                    name="constituency"
                    value={formData.constituency}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.constituency ? 'border-red-500' : 'border-gray-300'
                    }`}
                    disabled={!availableConstituencies.length}
                  >
                    <option value="">Select constituency</option>
                    {availableConstituencies.map((constituency) => (
                      <option key={constituency.name} value={constituency.name}>
                        {constituency.name}
                      </option>
                    ))}
                  </select>
                  {errors.constituency && <p className="text-red-500 text-sm mt-1">{errors.constituency}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ward *
                  </label>
                  <select
                    name="ward"
                    value={formData.ward}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent ${
                      errors.ward ? 'border-red-500' : 'border-gray-300'
                    }`}
                    disabled={!availableWards.length}
                  >
                    <option value="">Select ward</option>
                    {availableWards.map((ward) => (
                      <option key={ward.name} value={ward.name}>
                        {ward.name}
                      </option>
                    ))}
                  </select>
                  {errors.ward && <p className="text-red-500 text-sm mt-1">{errors.ward}</p>}
                </div>
              </div>

              {/* Consent Checkboxes */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="terms_accepted"
                  name="terms_accepted"
                  checked={formData.terms_accepted}
                  onChange={handleInputChange}
                  className="mt-1 h-4 w-4 text-acpok-yellow focus:ring-acpok-yellow border-gray-300 rounded"
                />
                <label htmlFor="termsAccepted" className="text-sm text-gray-700">
                  I agree to the{' '}
                  <Link 
                    to="/documents#terms-document" 
                    className="text-acpok-gold underline hover:text-acpok-yellow"
                  >
                    terms and conditions
                  </Link>
                  *
                </label>
              </div>
              {errors.terms_accepted && <p className="text-red-500 text-sm">{errors.terms_accepted}</p>}

              {/* Data Consent Section with WCNG Link */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="data_consent"
                  name="data_consent"
                  checked={formData.data_consent}
                  onChange={handleInputChange}
                  className="mt-1 h-4 w-4 text-acpok-yellow focus:ring-acpok-yellow border-gray-300 rounded"
                />
                <label htmlFor="dataConsent" className="text-sm text-gray-700">
                  I consent to my data being used in line with{' '}
                  <Link 
                    to="/documents#wcng-document" 
                    className="text-acpok-gold underline hover:text-acpok-yellow"
                  >
                    WCNG (World Civic Net Guidelines)
                  </Link>{' '}
                  for party communications and activities *
                </label>
              </div>
              {errors.data_consent && <p className="text-red-500 text-sm">{errors.data_consent}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-acpok-yellow text-acpok-black py-4 px-6 rounded-md font-semibold hover:bg-acpok-gold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting 
                  ? 'Processing...' 
                  : 'Send Verification Email'
                }
              </button>
            </form>
          </div>
        ) : (
          /* Deregistration Form */
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-red-100 p-2 rounded-full">
                <UserMinus className="h-6 w-6 text-red-600" />
              </div>
              <h2 className="text-2xl font-heading font-bold text-acpok-black">
                Deregister from ACPOK
              </h2>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 text-sm">
                <strong>Note:</strong> Deregistration will permanently remove your membership. 
                This action cannot be undone. You will need to re-register if you wish to join again.
              </p>
            </div>

<form onSubmit={handleDeregistration} className="space-y-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        ID Number/Passport Number *
      </label>
      <input
        type="text"
        value={deregData.idNumber}
        onChange={(e) => setDeregData(prev => ({...prev, idNumber: e.target.value}))}
        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
        placeholder="Enter your ID or Passport number"
        required
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Email Address *
      </label>
      <input
        type="email"
        value={deregData.email}
        onChange={(e) => setDeregData(prev => ({...prev, email: e.target.value}))}
        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
        placeholder="Enter your email address"
        required
      />
    </div>
  </div>

  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Reason for leaving (optional)
    </label>
    <textarea
      value={deregData.reason}
      onChange={(e) => setDeregData(prev => ({...prev, reason: e.target.value}))}
      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
      rows={4}
      placeholder="Please share why you're leaving ACPOK (optional)"
    />
  </div>

  <button
    type="submit"
    disabled={isSubmitting}
    className="w-full bg-red-600 text-white py-4 px-6 rounded-md font-semibold hover:bg-red-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
  >
    {isSubmitting ? 'Sending Verification Email...' : 'Send Verification Email'}
  </button>
</form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Registration;
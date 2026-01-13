import React, { useState } from 'react';
import { Search, User, CheckCircle, XCircle, Clock, AlertTriangle, Mail } from 'lucide-react';
import { statusAuthService } from '../services/statusAuthService';
import { memberService, supabase } from '../supabase';

const MemberStatus = () => {
  const [searchType, setSearchType] = useState<'id' | 'phone'>('id');
  const [searchValue, setSearchValue] = useState('');
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSendVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchValue.trim() || !email.trim()) {
      setError('Please fill in all fields');
      return;
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSending(true);
    setError('');
    setSendStatus('idle');

    try {
      // For ID search, use the ID number directly
      // For phone search, you might need to look up the ID number first
      let idNumber = searchValue;
      
      if (searchType === 'phone') {
        // Optional: Look up ID number from phone number
        // This requires additional database query
        const { data } = await supabase
          .from('members')
          .select('id_number')
          .eq('phone_number', searchValue)
          .single();
        
        if (!data) {
          setError('No member found with this phone number');
          setIsSending(false);
          return;
        }
        idNumber = data.id_number;
      }

      const { success, error: sendError } = await statusAuthService.sendStatusVerification(
        email,
        idNumber
      );

      if (success) {
        setSendStatus('success');
        alert('A verification email has been sent. Please check your email to view your membership status.');
      } else {
        setSendStatus('error');
        setError(sendError || 'Failed to send verification email');
      }
    } catch (err) {
      console.error('Error sending verification:', err);
      setSendStatus('error');
      setError('An unexpected error occurred');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-heading font-bold text-acpok-black mb-4">
            Check Membership Status
          </h1>
          <p className="text-lg text-gray-600">
            Verify your ACPOK membership status securely via email
          </p>
        </div>

        {/* Verification Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-acpok-yellow p-2 rounded-full">
              <Mail className="h-6 w-6 text-acpok-black" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-acpok-black">
              Secure Status Verification
            </h2>
          </div>

          <form onSubmit={handleSendVerification} className="space-y-6">
            {/* Search Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Verify using:
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="searchType"
                    value="id"
                    checked={searchType === 'id'}
                    onChange={(e) => setSearchType(e.target.value as 'id' | 'phone')}
                    className="h-4 w-4 text-acpok-yellow focus:ring-acpok-yellow border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">ID Number</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="searchType"
                    value="phone"
                    checked={searchType === 'phone'}
                    onChange={(e) => setSearchType(e.target.value as 'id' | 'phone')}
                    className="h-4 w-4 text-acpok-yellow focus:ring-acpok-yellow border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">Phone Number</span>
                </label>
              </div>
            </div>

            {/* Search Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {searchType === 'id' ? 'ID Number' : 'Phone Number'} *
              </label>
              <input
                type={searchType === 'id' ? 'text' : 'tel'}
                value={searchValue}
                onChange={(e) => {
                  setSearchValue(e.target.value);
                  setError('');
                }}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
                placeholder={
                  searchType === 'id' 
                    ? 'Enter your ID number' 
                    : 'Enter your phone number'
                }
                required
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
                placeholder="Enter your email address"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            {sendStatus === 'success' && (
              <div className="bg-green-50 border border-green-200 rounded-md p-3">
                <p className="text-green-800 text-sm">
                  Verification email sent! Please check your inbox.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-acpok-yellow text-acpok-black px-6 py-3 rounded-md font-semibold hover:bg-acpok-gold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-acpok-black"></div>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  <span>Send Verification Email</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Information Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">How It Works</h3>
          <ul className="text-blue-700 text-sm space-y-2">
            <li>• Enter your ID/phone number and registered email</li>
            <li>• We'll send a secure magic link to your email</li>
            <li>• Click the link to view your membership status</li>
            <li>• This ensures only you can access your information</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MemberStatus;
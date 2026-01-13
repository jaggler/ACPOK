import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, User, Shield } from 'lucide-react';
import { memberService } from '../supabase';

const Login = () => {
  const [credentials, setCredentials] = useState({
    id_number: '',
    phone_number: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const { member, error: loginError } = await memberService.loginMember(
        credentials.id_number,
        credentials.phone_number
      );

      if (loginError) {
        setError(loginError);
        return;
      }


      // Store member data in localStorage or context
      localStorage.setItem('acpokMember', JSON.stringify(member));
      
      // Redirect to profile page
      navigate('/profile');
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-acpok-yellow p-3 rounded-full">
              <Shield className="h-8 w-8 text-acpok-black" />
            </div>
            <h1 className="text-3xl font-heading font-bold text-acpok-black">
              Member Login
            </h1>
          </div>
          <p className="text-gray-600">
            Access your ACPOK member profile and details
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ID Number/Passport Number *
              </label>
              <input
                type="text"
                name="idNumber"
                value={credentials.id_number}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
                placeholder="Enter your ID or Passport number"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={credentials.phone_number}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-acpok-yellow focus:border-transparent"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-acpok-yellow text-acpok-black py-3 px-4 rounded-md font-semibold hover:bg-acpok-gold transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <LogIn className="h-5 w-5" />
              <span>{isSubmitting ? 'Logging in...' : 'Login'}</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Not a member yet?{' '}
              <Link
                to="/registration"
                className="text-acpok-gold font-medium hover:text-acpok-yellow"
              >
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
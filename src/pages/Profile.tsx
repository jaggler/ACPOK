import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Edit, LogOut, Shield, Mail, Phone, MapPin, FileText, Calendar, HelpCircle, Users } from 'lucide-react';

export interface Member {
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
  sig_category?: string;
  ncpwd_number?: string;
  county: string;
  constituency: string;
  ward: string;
  religion: string;
  ethnicity: string;
  created_at: string;
}

const Profile = () => {
  const [member, setMember] = useState<Member | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const memberData = localStorage.getItem('acpokMember');
    if (memberData) {
      setMember(JSON.parse(memberData));
    } else {
      // Redirect to login if no member data
      navigate('/login');
    }
    setIsLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('acpokMember');
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-acpok-yellow"></div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-acpok-black mb-4">Not Logged In</h2>
          <p className="text-gray-600 mb-6">Please log in to view your profile.</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-acpok-yellow text-acpok-black px-6 py-2 rounded-md font-semibold hover:bg-acpok-gold"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="bg-acpok-yellow p-3 rounded-full">
              <User className="h-8 w-8 text-acpok-black" />
            </div>
            <div>
              <h1 className="text-3xl font-heading font-bold text-acpok-black">
                Member Profile
              </h1>
              <p className="text-gray-600">Your ACPOK membership details</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 text-red-600 hover:text-red-800"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-acpok-black text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  {member.sur_name} {member.other_names}
                </h2>
                <p className="text-acpok-yellow">{member.member_number}</p>
              </div>
              <div className="bg-acpok-yellow p-2 rounded-full">
                <Shield className="h-6 w-6 text-acpok-black" />
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-semibold text-acpok-black mb-4 flex items-center">
                <User className="h-5 w-5 mr-2" />
                Personal Information
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">ID Number</p>
                  <p className="font-medium">{member.id_number}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Sex</p>
                  <p className="font-medium">{member.sex}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Religion</p>
                  <p className="font-medium">{member.religion}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Ethnicity</p>
                  <p className="font-medium">{member.ethnicity}</p>
                </div>
                {member.sig_category && (
                  <div>
                    <p className="text-sm text-gray-500">Special Interest Group</p>
                    <p className="font-medium">{member.sig_category}</p>
                  </div>
                )}
                {member.ncpwd_number && (
                  <div>
                    <p className="text-sm text-gray-500">NCPWD Number</p>
                    <p className="font-medium">{member.ncpwd_number}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-semibold text-acpok-black mb-4 flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                Contact Information
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="font-medium">{member.phone_number}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{member.email}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-acpok-black mb-4 flex items-center mt-6">
                    <MapPin className="h-5 w-5 mr-2" />
                    Location
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">County</p>
                      <p className="font-medium">{member.county}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Constituency</p>
                      <p className="font-medium">{member.constituency}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Ward</p>
                      <p className="font-medium">{member.ward}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Membership Date */}
          <div className="bg-gray-50 p-4 border-t">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2" />
                <span>Member since: {new Date(member.created_at).toLocaleDateString()}</span>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center text-acpok-gold hover:text-acpok-yellow"
              >
                <Edit className="h-4 w-4 mr-1" />
                <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/documents"
            className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow flex items-center space-x-3"
          >
            <FileText className="h-6 w-6 text-acpok-gold" />
            <div>
              <h3 className="font-semibold">Party Documents</h3>
              <p className="text-sm text-gray-600">Access official documents</p>
            </div>
          </a>
          <a
            href="/events"
            className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow flex items-center space-x-3"
          >
            <Calendar className="h-6 w-6 text-acpok-gold" />
            <div>
              <h3 className="font-semibold">Events</h3>
              <p className="text-sm text-gray-600">View upcoming events</p>
            </div>
          </a>
          <a
            href="/faqs"
            className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow flex items-center space-x-3"
          >
            <HelpCircle className="h-6 w-6 text-acpok-gold" />
            <div>
              <h3 className="font-semibold">FAQs</h3>
              <p className="text-sm text-gray-600">Get answers to common questions</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Profile;
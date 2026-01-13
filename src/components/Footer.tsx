import React from 'react';
import { Award, Mail, Phone, MapPin, Facebook, Twitter, Youtube, Instagram } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';
const Footer = () => {
  return (
    <footer className="bg-acpok-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-acpok-yellow p-2 rounded-full">
                <Award className="h-8 w-8 text-acpok-black" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold">ACPOK</h3>
                <p className="text-sm text-gray-300">Achievement Party of Kenya</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Building a better Kenya through unity, transparency, and progressive leadership. 
              Join us in our mission to create opportunities for all Kenyans and foster 
              sustainable development across the nation.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=61580091603410" className="bg-acpok-yellow p-2 rounded-full text-acpok-black hover:bg-acpok-gold transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://x.com/APOK_254" className="bg-acpok-yellow p-2 rounded-full text-acpok-black hover:bg-acpok-gold transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@APOK254" className="bg-acpok-yellow p-2 rounded-full text-acpok-black hover:bg-acpok-gold transition-colors duration-200">
                <Youtube className="h-5 w-5" />
              </a>
              {/* Instagram Link */}
              <a href="https://www.instagram.com/acpok_kenya/" className="bg-acpok-yellow p-2 rounded-full text-acpok-black hover:bg-acpok-gold transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
              {/* TikTok Link - You'll need to add a proper TikTok icon */}
              <a href="https://www.tiktok.com/@acpok5" className="bg-acpok-yellow p-2 rounded-full text-acpok-black hover:bg-acpok-gold transition-colors duration-200">
              <FaTiktok className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4 text-acpok-yellow">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-acpok-yellow" />
                <span className="text-gray-300">Nairobi, Kenya</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-acpok-yellow" />
                <span className="text-gray-300">+254 788 941 572</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-acpok-yellow" />
                <span className="text-gray-300">info@achievementpartyofkenya.co.ke</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4 text-acpok-yellow">Quick Links</h4>
            <div className="space-y-2">
              <a href="/about" className="block text-gray-300 hover:text-acpok-yellow transition-colors duration-200">About Us</a>
              <a href="/registration" className="block text-gray-300 hover:text-acpok-yellow transition-colors duration-200">Join ACPOK</a>
              <a href="/documents" className="block text-gray-300 hover:text-acpok-yellow transition-colors duration-200">Party Documents</a>
              <a href="/events" className="block text-gray-300 hover:text-acpok-yellow transition-colors duration-200">Upcoming Events</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Achievement Party of Kenya (ACPOK). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
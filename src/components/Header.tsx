import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoImage from '../assets/Achievement-Party-of-Kenya-Logo.jpg'; 
import Search from './Search';
import { useEffect,} from 'react';
import ConnectionStatus from './ConnectionStatus';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    // 🛑 LINKS TEMPORARILY DISABLED FOR MAINTENANCE/UPDATES 🛑
    // { name: 'Registration', href: '/registration' }, // Commented out
    // { name: 'Member Status', href: '/member-status' }, // Commented out
    { name: 'FAQs', href: '/faqs' },
    { name: 'Resource Center', href: '/documents' },
    { name: 'News & Events', href: '/events' },
  ];
  
  // The rest of the component logic (mapping over the 'navigation' array) 
  // automatically handles the removal of the links since they are now commented out.

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-lg fixed w-full top-0 z-50 border-b-4 border-acpok-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Left side: Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="flex-shrink-0">
                <img 
                  src={logoImage} 
                  alt="ACPOK Logo" 
                  className="h-16 w-16 object-contain"
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-heading font-bold text-acpok-black whitespace-nowrap">
                  ACPOK - Achievement Party of Kenya
                </h1>
              </div>
            </Link>
          </div>

          {/* Middle: Navigation */}
          {/* This section automatically updates based on the 'navigation' array above */}
          <nav className="hidden lg:flex flex-1 justify-center mx-4 gap-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-acpok-yellow text-acpok-black shadow-md'
                    : 'text-gray-700 hover:bg-acpok-yellow hover:text-acpok-black hover:shadow-md'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right side: Search */}
          <div className="flex items-center">
            <Search />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden ml-2">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="bg-acpok-yellow p-2 rounded-md text-acpok-black hover:bg-acpok-gold transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4 px-4">
            {/* This section also automatically updates based on the 'navigation' array */}
            <div className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive(item.href)
                      ? 'bg-acpok-yellow text-acpok-black shadow-md'
                      : 'text-gray-700 hover:bg-acpok-yellow hover:text-acpok-black hover:shadow-md'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, ExternalLink, Filter } from 'lucide-react';
import eventImg from '../assets/event.jpg';
import newsImg from '../assets/event.jpg'; // You can swap with a different image later

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  county: string;
  type: 'rally' | 'meeting' | 'training' | 'outreach' | 'conference';
  capacity: number;
  registered: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  image: string;
}

interface News {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  link: string;
}

const Events = () => {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'this-month'>('upcoming');
  const [selectedType, setSelectedType] = useState<string>('all');

  const events: Event[] = [
    {
      id: 1,
      title: "ACPOK Rally",
      description: "A Kickstart rally to support ACPOK's mission.",
      date: "2025-09-10",
      time: "09:00 AM",
      location: "Karen, Nairobi",
      county: "Nairobi County",
      type: 'conference',
      capacity: 500,
      registered: 120,
      status: 'upcoming',
      image: eventImg
    }
  ];

  const news: News[] = [
    {
      id: 1,
      title: "ACPOK Launches Youth Initiative",
      excerpt: "We have unveiled a new program to engage the youth in leadership and civic education.",
      date: "2025-08-15",
      author: "ACPOK Media",
      image: newsImg,
      link: "/news/youth-initiative"
    },
    {
      id: 2,
      title: "Community Outreach in Nairobi",
      excerpt: "Our outreach brought together over 300 residents to discuss development issues.",
      date: "2025-08-20",
      author: "ACPOK Media",
      image: newsImg,
      link: "/news/nairobi-outreach"
    },
    {
      id: 3,
      title: "Policy Conference 2025",
      excerpt: "Key leaders gathered to discuss Kenya’s political future at the ACPOK Policy Conference.",
      date: "2025-08-25",
      author: "ACPOK Media",
      image: newsImg,
      link: "/news/policy-conference"
    }
  ];

  const eventTypes = [
    { id: 'all', name: 'All Events', color: 'bg-gray-100 text-gray-800' },
    { id: 'rally', name: 'Political Rallies', color: 'bg-red-100 text-red-800' },
    { id: 'meeting', name: 'Meetings', color: 'bg-blue-100 text-blue-800' },
    { id: 'training', name: 'Training', color: 'bg-green-100 text-green-800' },
    { id: 'outreach', name: 'Community Outreach', color: 'bg-purple-100 text-purple-800' },
    { id: 'conference', name: 'Conferences', color: 'bg-yellow-100 text-yellow-800' }
  ];

  const getFilteredEvents = () => {
    let filtered = events;
    
    if (filter === 'upcoming') {
      filtered = filtered.filter(event => event.status === 'upcoming');
    } else if (filter === 'this-month') {
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear;
      });
    }
    
    if (selectedType !== 'all') {
      filtered = filtered.filter(event => event.type === selectedType);
    }
    
    return filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTypeColor = (type: string) => {
    const eventType = eventTypes.find(t => t.id === type);
    return eventType?.color || 'bg-gray-100 text-gray-800';
  };

  const getCapacityColor = (registered: number, capacity: number) => {
    const percentage = (registered / capacity) * 100;
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-green-600';
  };

  const filteredEvents = getFilteredEvents();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Events Section --- */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-acpok-yellow p-3 rounded-full">
              <Calendar className="h-8 w-8 text-acpok-black" />
            </div>
            <h1 className="text-4xl font-heading font-bold text-acpok-black">
              Upcoming Events
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join us at our upcoming events to engage with the community, learn about our policies, 
            and be part of Kenya's political transformation.
          </p>
        </div>

        {/* Filters */}
        {/* ... (your existing filters & events list stay as is) ... */}

        {/* Call to Action */}
        <div className="bg-acpok-black text-white rounded-lg p-8 mt-12">
          <div className="text-center">
            <h2 className="text-2xl font-heading font-bold mb-4">
              Want to Organize an Event?
            </h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              ACPOK members can propose and organize local events. Contact our events team 
              to discuss opportunities in your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:events@acpok.ke"
                className="bg-acpok-yellow text-acpok-black px-6 py-3 rounded-lg font-semibold hover:bg-acpok-gold transition-colors duration-200"
              >
                Propose an Event
              </a>
              <a
                href="/registration"
                className="bg-transparent border-2 border-acpok-yellow text-acpok-yellow px-6 py-3 rounded-lg font-semibold hover:bg-acpok-yellow hover:text-acpok-black transition-all duration-200"
              >
                Become a Member
              </a>
            </div>
          </div>
        </div>

        {/* --- News Preview Section --- */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-acpok-black">Latest News</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest initiatives, announcements, and activities from ACPOK.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {news.slice(0, 3).map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">
                    {new Date(item.date).toLocaleDateString('en-GB', {
                      year: 'numeric', month: 'long', day: 'numeric'
                    })} • {item.author}
                  </p>
                  <h3 className="text-lg font-heading font-bold text-acpok-black mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.excerpt}</p>
                  <a href={item.link} className="text-acpok-yellow font-semibold hover:underline">Read More →</a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="/news"
              className="bg-acpok-yellow text-acpok-black px-6 py-3 rounded-lg font-semibold hover:bg-acpok-gold transition-colors duration-200"
            >
              View All News
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;

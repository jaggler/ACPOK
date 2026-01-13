import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Phone, Mail, MapPin } from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: 'membership' | 'general' | 'voting' | 'contact';
}

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const faqs: FAQ[] = [
    {
      id: 1,
      question: "How do I join ACPOK?",
      answer: "To join ACPOK, visit our Registration page and fill out the membership form with your personal details, including your ID number, phone number, and location information. After submitting, you'll receive a unique member number and confirmation.",
      category: 'membership'
    },
    {
      id: 2,
      question: "What are the membership benefits?",
      answer: "ACPOK members enjoy voting rights in party elections, access to party events and training programs, networking opportunities with fellow members, and the ability to participate in policy discussions and decision-making processes.",
      category: 'membership'
    },
    {
      id: 3,
      question: "Is there a membership fee?",
      answer: "ACPOK membership is free for all Kenyan citizens. We believe that political participation should not be limited by financial barriers. However, voluntary contributions to support party activities are always welcome.",
      category: 'membership'
    },
    {
      id: 4,
      question: "How can I check my membership status?",
      answer: "Use our Member Status Check page to verify your membership. Simply enter your ID number or registered phone number to see your current status, member number, and registration details.",
      category: 'membership'
    },
    {
      id: 5,
      question: "What is ACPOK's main political agenda?",
      answer: "ACPOK focuses on transparency in governance, national unity, economic development, quality education and healthcare, youth empowerment, environmental protection, and strengthening democratic institutions.",
      category: 'general'
    },
    {
      id: 6,
      question: "Who are the founding members of ACPOK?",
      answer: "ACPOK was founded by Hon. Wilfred Kimathi M'Ikiugu (Party Leader), Hon. Protus Wanjala (Secretary General), and Hon. Joyce Nyambura Mwangi (Treasurer), along with other dedicated Kenyans committed to positive change.",
      category: 'general'
    },
    {
      id: 7,
      question: "When was ACPOK established?",
      answer: "The Achievement Party of Kenya (ACPOK) was officially established in 2024 by a group of visionary leaders who shared a commitment to transparent, accountable, and progressive governance.",
      category: 'general'
    },
    {
      id: 8,
      question: "How can I participate in party activities?",
      answer: "Active members can participate in local chapter meetings, policy forums, volunteer opportunities, and campaign activities. Check our Events page for upcoming activities in your area.",
      category: 'general'
    },
    {
      id: 9,
      question: "Can I vote in party primaries?",
      answer: "Yes, all active ACPOK members in good standing are eligible to vote in party primaries and internal elections. You must be registered at least 3 months before the voting date.",
      category: 'voting'
    },
    {
      id: 10,
      question: "How are party candidates selected?",
      answer: "ACPOK uses a democratic process including member nominations, primary elections, and consensus-building. All candidates must meet party values and eligibility requirements set by the Electoral Commission.",
      category: 'voting'
    },
    {
      id: 11,
      question: "Can I run for office as an ACPOK candidate?",
      answer: "Yes, eligible members can seek party nominations for various offices. Requirements include active membership for at least one year, endorsement from local chapters, and alignment with party principles.",
      category: 'voting'
    },
    {
      id: 12,
      question: "How can I contact ACPOK leadership?",
      answer: "You can reach us via email at info@acpok.ke, call +254 788 941 572, or visit our offices in Nairobi. We also maintain active social media channels for updates and communication.",
      category: 'contact'
    },
    {
      id: 13,
      question: "How do I report issues or make suggestions?",
      answer: "We welcome feedback! Contact us through our official channels, attend local meetings, or use our online feedback forms. All suggestions are reviewed by relevant committees.",
      category: 'contact'
    },
    {
      id: 14,
      question: "Can I deregister from ACPOK?",
      answer: "Yes, you can deregister at any time using our Registration page. Select the deregistration option and provide your ID number and phone number for verification. This action is permanent.",
      category: 'membership'
    },
    {
      id: 15,
      question: "How does ACPOK ensure transparency?",
      answer: "We publish annual financial reports, maintain open decision-making processes, livestream major meetings, and provide regular updates to members about party activities and resource allocation.",
      category: 'general'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Questions', count: faqs.length },
    { id: 'membership', name: 'Membership', count: faqs.filter(f => f.category === 'membership').length },
    { id: 'general', name: 'General Info', count: faqs.filter(f => f.category === 'general').length },
    { id: 'voting', name: 'Voting & Elections', count: faqs.filter(f => f.category === 'voting').length },
    { id: 'contact', name: 'Contact & Support', count: faqs.filter(f => f.category === 'contact').length }
  ];

  const filteredFAQs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-acpok-yellow p-3 rounded-full">
              <HelpCircle className="h-8 w-8 text-acpok-black" />
            </div>
            <h1 className="text-4xl font-heading font-bold text-acpok-black">
              Frequently Asked Questions
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about ACPOK membership, policies, and activities
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-200 flex items-center space-x-2 ${
                activeCategory === category.id
                  ? 'bg-acpok-yellow text-acpok-black shadow-md'
                  : 'bg-white text-gray-600 hover:bg-acpok-yellow hover:text-acpok-black shadow-sm'
              }`}
            >
              <span>{category.name}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeCategory === category.id 
                  ? 'bg-acpok-black text-acpok-yellow' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-4 mb-12">
          {filteredFAQs.map((faq) => (
            <div 
              key={faq.id} 
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 rounded-lg transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-acpok-black pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openFAQ === faq.id ? (
                    <ChevronUp className="h-5 w-5 text-acpok-gold" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-acpok-gold" />
                  )}
                </div>
              </button>
              
              {openFAQ === faq.id && (
                <div className="px-6 pb-4">
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="bg-acpok-black text-white rounded-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-heading font-bold mb-2">
              Still Have Questions?
            </h2>
            <p className="text-gray-300">
              Can't find what you're looking for? Get in touch with our team
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-acpok-yellow p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Phone className="h-8 w-8 text-acpok-black" />
              </div>
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-gray-300">+254 788 941 572</p>
            </div>
            
            <div className="text-center">
              <div className="bg-acpok-yellow p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Mail className="h-8 w-8 text-acpok-black" />
              </div>
              <h3 className="font-semibold mb-2">Email Us</h3>
              <p className="text-gray-300">Achievementparty2024@gmail.com</p>
            </div>
            
            <div className="text-center">
              <div className="bg-acpok-yellow p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-acpok-black" />
              </div>
              <h3 className="font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-300">Osiligi Building 1st FLOOR, ROOM 105A,105B Off Magadi Road P.O Box 168-00100 NAIROBI, KENYA</p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <a
              href="mailto:info@acpok.ke"
              className="bg-acpok-yellow text-acpok-black px-8 py-3 rounded-lg font-semibold hover:bg-acpok-gold transition-colors duration-200 inline-block"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
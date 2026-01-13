import React from 'react';
import { Calendar, Target, Eye, Users } from 'lucide-react';
import nairobiImg from '../assets/nairobi.jpg';

const About = () => {
  const manifestoPoints = [
    "Promote transparency and accountability in government",
    "Foster national unity and cohesion among all communities",
    "Champion sustainable economic development and job creation",
    "Ensure quality education and healthcare for all Kenyans",
    "Support youth empowerment and women's rights",
    "Protect the environment and natural resources",
    "Strengthen democratic institutions and the rule of law"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-acpok-yellow to-acpok-gold py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-acpok-black mb-6">
            About ACPOK
          </h1>
          <p className="text-xl text-acpok-black max-w-3xl mx-auto">
            The Achievement Party of Kenya - A political party dedicated to building 
            a prosperous, united, and democratic Kenya for all.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-heading font-bold text-acpok-black mb-6">
                Our History
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-acpok-yellow p-2 rounded-full">
                    <Calendar className="h-6 w-6 text-acpok-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-acpok-black mb-2">Founded in 2024</h3>
                    <p className="text-gray-600">
                      Founded in 2024, the Achievement Party of Kenya
                       was born from a collective aspiration to transform 
                       Kenya into a nation of shared prosperity, equity, and 
                       sustainability. Sparked by the determinati
                       on of ordinary Kenyans from diverse communities, the party
                        emerged as a response to economic disparities, centralized 
                        governance, and environmental challenges that hindered the 
                        nation's progress.

Our founders, a group of visionary citizens from across Kenya, united under 
a shared belief that every Kenyan deserves equal opportunities and a voice
 in shaping the nation's future. What started as local discussions in community
  centers and villages grew into a vibrant movement committed to economic revival,
   stronger devolution, and social justice.

Today, the Achievement Party of Kenya stands as 
a beacon of hope, with a growing presence across the country.
 Guided by our core principles of inclusivity, sustainability,
  and citizen empowerment, we strive to build a Kenya where every
   citizen takes pride in the shared responsibility of creating a 
   prosperous, equitable, and environmentally conscious nation.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-acpok-yellow p-2 rounded-full">
                    <Users className="h-6 w-6 text-acpok-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-acpok-black mb-2">Founding Principles</h3>
                    <p className="text-gray-600">
                      Built on the foundation of integrity, unity, transparency, and progress, 
                      with a commitment to serving all Kenyans regardless of background.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <img
                src={nairobiImg}
                alt="Kenya Parliament"
                className="w-full h-[500px] object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-acpok-yellow p-3 rounded-full">
                  <Target className="h-8 w-8 text-acpok-black" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-acpok-black">Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To foster inclusive economic growth, strengthen devolved governance,
                 and promote social justice and environmental sustainability, 
                 empowering all Kenyans to actively contribute to a prosperous
                  and equitable nation.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-acpok-yellow p-3 rounded-full">
                  <Eye className="h-8 w-8 text-acpok-black" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-acpok-black">Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                A thriving Kenya where every citizen enjoys equal
                 opportunities, sustainable development, and a shared 
                 sense of responsibility for national progress, aligned
                  with global and national development goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-acpok-black mb-4">
              Our Manifesto
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our commitment to the people of Kenya - the key areas we will focus on 
              to transform our nation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {manifestoPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="bg-acpok-yellow text-acpok-black rounded-full p-2 font-bold text-sm min-w-[2rem] h-8 flex items-center justify-center">
                  {index + 1}
                </div>
                <p className="text-gray-700 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-acpok-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">
            Join Our Movement
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
            Be part of the change Kenya needs. Together, we can build a better future for all.
          </p>
          <a
            href="/registration"
            className="bg-acpok-yellow text-acpok-black px-8 py-4 rounded-lg font-semibold hover:bg-acpok-gold transition-colors duration-200 inline-block"
          >
            Register as a Member
          </a>
        </div>
      </section>
    </div>
  );
}; 

export default About;
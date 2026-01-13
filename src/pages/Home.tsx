import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Target, Heart, Shield, X, Handshake } from 'lucide-react';

import protusImg from '../assets/Protus.jpg';
import kimathiImg from '../assets/Kimathinew.jpg';
import wanjalanewImg from '../assets/wanjalanew.png';
import backgroundImg from '../assets/pexels-mukula-igavinchi-443985808-15496542.jpg';
import peternew from '../assets/peternew.png';

// --- CONSTANT FOR EXTERNAL REGISTRATION ---
const EXTERNAL_REGISTRATION_LINK = "https://ippms.orpp.or.ke/register";

// --- Type Definitions (Remain Unchanged) ---
type Member = {
    name: string;
    role: string;
    image: string;
    bio: JSX.Element; // Changed type to JSX.Element to allow embedded links
};

type Value = {
    icon: JSX.Element;
    title: string;
    description: string;
};

// --- FLOATING REGISTRATION BUBBLE (UNCHANGED) ---
interface FloatingRegistrationBubbleProps {
    registrationLink: string;
}

const FloatingRegistrationBubble: React.FC<FloatingRegistrationBubbleProps> = ({ registrationLink }) => {
    // State to manage whether the bubble is visible/closed
    const [isVisible, setIsVisible] = useState(true);

    // OPTIONAL: Using localStorage to remember if the user has closed the bubble
    useEffect(() => {
        const closed = localStorage.getItem('acpok-reg-bubble-closed');
        if (closed === 'true') {
            setIsVisible(false);
        }
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        // Set a flag in local storage to keep it closed (e.g., for 24 hours, or permanently)
        // For simplicity, we'll set it to permanently closed unless the user clears local storage.
        localStorage.setItem('acpok-reg-bubble-closed', 'true');
    };

    if (!isVisible) return null;

    return (
        // Anchored to the bottom right of the screen (z-50 ensures it's on top)
        <div className="fixed bottom-8 right-8 z-50">
            <div className="flex items-center bg-acpok-black text-white p-2 rounded-full shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                
                {/* A tag used for external link */}
                <a
                    href={registrationLink} // <-- This already uses the correct external URL
                    target="_blank"        // <-- Opens in a new tab
                    rel="noopener noreferrer" // <-- Security best practice
                    className="flex items-center space-x-2 p-2"
                >
                    {/* The small "icon" look (ACPOK Gold/Yellow background) */}
                    <div className="bg-acpok-yellow p-3 rounded-full flex items-center justify-center">
                        <Handshake className="h-5 w-5 text-acpok-black" />
                    </div>

                    {/* The text prompt */}
                    <span className="text-sm font-semibold whitespace-nowrap hidden sm:block pr-2">
                        Click to Join Party
                    </span>
                </a>

                {/* Close button to dismiss the bubble, now with localStorage integration */}
                <button
                    onClick={handleClose}
                    className="p-1 text-gray-400 hover:text-white transition-colors ml-1"
                    aria-label="Close"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};
// --- END FLOATING REGISTRATION BUBBLE ---


const Home: React.FC = () => {
    
    // NOTE: The 'bio' type was changed from 'string' to 'JSX.Element' in the type definition above.

    const foundingMembers: Member[] = [
        {
            name: "Hon. Wilfred Kimathi M'Ikiugu",
            role: "Party Leader",
            image: kimathiImg,
            bio: (
                <p>
                    A seasoned financial expert with over 32 years of experience, Wilfred has dedicated his career to fiscal responsibility and ensuring transparency in service. Now as Chairman of the party, he is committed to fostering a government that is both accountable and responsive to the needs of all citizens.
                    <br /><br />
                    Contact: <a href="mailto:pl@achievementpartyofkenya.co.ke" className="text-acpok-gold hover:underline">pl@achievementpartyofkenya.co.ke</a>
                </p>
            ),
        },
        {
            name: "Hon. Protus Wanjala",
            role: "Secretary General",
            image: protusImg,
            bio: (
                <p>
                    Protus brings strategic thinking and data-driven decision making to the party's policy development.
                    <br /><br />
                    Contact: <a href="mailto:sg@achievementpartyofkenya.co.ke" className="text-acpok-gold hover:underline">sg@achievementpartyofkenya.co.ke</a>
                </p>
            ),
        },
        {
            name: "Hon. Joyce Nyambura Mwangi",
            role: "National Treasurer",
            image: wanjalanewImg,
            bio: (
                <p>
                    Youth advocate and community development specialist.
                    <br /><br />
                    Contact: <a href="mailto:nt@achievementpartyofkenya.co.ke" className="text-acpok-gold hover:underline">nt@achievementpartyofkenya.co.ke</a>
                </p>
            ),
        },
        {
            name: "Hon.Peter W. Mung'ang'a",
            role: "Executive Director",
            image: peternew,
            bio: (
                <p>
                    A strategic leader responsible for steering the organization's long-term planning and spearheading resource mobilization to fuel its mission.
                    <br /><br />
                    Contact: <a href="mailto:ed@achievementpartyofkenya.co.ke" className="text-acpok-gold hover:underline">ed@achievementpartyofkenya.co.ke</a>
                </p>
            ),
        },
    ];

    const coreValues: Value[] = [
        // ... (Core Values data remains unchanged)
        {
            icon: <Shield className="h-8 w-8" />,
            title: "Inclusivity",
            description:
                "Ensuring equitable economic and social opportunities for all Kenyans, with a focus on uplifting marginalized communities.",
        },
        {
            icon: <Users className="h-8 w-8" />,
            title: "Sustainability",
            description:
                "Prioritizing environmental conservation and sustainable practices to secure Kenya's natural resources for future generations.",
        },
        {
            icon: <Target className="h-8 w-8" />,
            title: "Citizen Empowerment",
            description:
                "Encouraging active citizen participation in governance and community development to foster accountability and ownership.",
        },
        {
            icon: <Heart className="h-8 w-8" />,
            title: "Integrity",
            description: "Ethical leadership and moral responsibility.",
        },
    ];

    return (
        <div className="min-h-screen">
            
            {/* --- FLOATING REGISTRATION BUBBLE COMPONENT --- */}
            <FloatingRegistrationBubble 
                registrationLink={EXTERNAL_REGISTRATION_LINK} // Updated to use the new constant
            />

            {/* Hero Section with Background Image */}
            <section
                className="relative py-20 lg:py-32 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImg})` }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-60"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl lg:text-6xl font-heading font-bold text-white mb-6">
                        Our commitment to an innovative Agenda
                    </h1>
                    <p className="text-xl lg:text-2xl text-white mb-8 max-w-3xl mx-auto">
                        Join the **Achievement Party of Kenya** in our mission to create a transparent, unified, and prosperous nation for all Kenyans.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        {/* 1. HERO SECTION BUTTON: Changed from <Link> to <a> */}
                        <a
                            href={EXTERNAL_REGISTRATION_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-acpok-yellow text-acpok-black px-8 py-4 rounded-lg font-semibold hover:bg-acpok-gold transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2"
                        >
                            <span>Join ACPOK Today</span>
                            <ArrowRight className="h-5 w-5" />
                        </a>
                        <Link
                            to="/about"
                            className="bg-white text-acpok-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 border-2 border-acpok-black"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* Core Values Section (unchanged) */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-heading font-bold text-acpok-black mb-4">
                            Our Core Values
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            The principles that guide our commitment to Kenya's development and progress
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {coreValues.map((value, index) => (
                            <div key={index} className="text-center group">
                                <div className="bg-acpok-yellow p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center group-hover:bg-acpok-gold transition-colors duration-200">
                                    <div className="text-acpok-black">{value.icon}</div>
                                </div>
                                <h3 className="text-xl font-heading font-semibold text-acpok-black mb-2">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founding Members Section */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-heading font-bold text-acpok-black mb-4">
                            Our Founding Members
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Meet the visionary leaders who established ACPOK to serve the people of Kenya
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {foundingMembers.map((member, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200"
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-64 object-cover"
                                />
                                <div className="p-6">
                                    <h3 className="text-xl font-heading font-semibold text-acpok-black mb-1">
                                        {member.name}
                                    </h3>
                                    <p className="text-acpok-gold font-medium mb-3">{member.role}</p>
                                    {/* We render the bio directly because we changed the data structure to include JSX (the <a> tag) 
                                        The original Tailwind CSS class text-gray-600 text-sm is maintained on the surrounding <p> 
                                    */}
                                    <p className="text-gray-600 text-sm">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-16 lg:py-24 bg-acpok-black text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
                        Ready to Make a Difference?
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
                        Join thousands of Kenyans who are already part of the movement for positive change.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        {/* 2. CALL TO ACTION BUTTON: Changed from <Link> to <a> */}
                        <a
                            href={EXTERNAL_REGISTRATION_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-acpok-yellow text-acpok-black px-8 py-4 rounded-lg font-semibold hover:bg-acpok-gold transition-all duration-200 transform hover:scale-105"
                        >
                            Become a Member
                        </a>
                        <Link
                            to="/member-status"
                            className="bg-transparent border-2 border-acpok-yellow text-acpok-yellow px-8 py-4 rounded-lg font-semibold hover:bg-acpok-yellow hover:text-acpok-black transition-all duration-200"
                        >
                            Check Membership Status
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
import React from 'react';
import { Download, FileText, Shield, BookOpen, Users, Gavel, ScrollText } from 'lucide-react';

interface Document {
  id: number;
  title: string;
  description: string;
  type: 'pdf' | 'docx';
  size: string;
  icon: React.ReactNode;
  downloadUrl: string;
  lastUpdated: string;
  category: 'legal' | 'governance' | 'membership' | 'policy';
}

const Documents = () => {
  const documents: Document[] = [
    {
      id: 1,
      title: "ACPOK Party IDEOLOGY",
      description: "The foundational document outlining party structure, principles, and governance procedures.",
      type: 'pdf',
      size: '2.4 MB',
      icon: <Shield className="h-6 w-6" />,
      downloadUrl: "https://drive.google.com/uc?export=download&id=122YWQwPf9sutgqLuuWlHHLML2eW1IEkb",
      lastUpdated: "December 2024",
      category: 'legal'
    },
    {
      id: 2,
      title: "Party Manifesto 2024",
      description: "Our comprehensive policy agenda and commitments to the people of Kenya.",
      type: 'pdf',
      size: '1.8 MB',
      icon: <BookOpen className="h-6 w-6" />,
      downloadUrl: "https://drive.google.com/uc?export=download&id=1hrliEB2pq9MqJnp0atefOKxbwWLRgXN6",
      lastUpdated: "November 2024",
      category: 'policy'
    },
    {
      id: 3,
      title: "Membership Application Form",
      description: "Complete guide to joining ACPOK.",
      type: 'pdf',
      size: '980 KB',
      icon: <Users className="h-6 w-6" />,
      downloadUrl: "https://drive.google.com/uc?export=download&id=1r0gYPYohiVEutOg8_v_gV9TBiV1DZRX7",
      lastUpdated: "December 2024",
      category: 'membership'
    },
    {
      id: 4,
      title: "ACPOK Resignation Form",
      description: "Resignation as a member of the party.",
      type: 'pdf',
      size: '2.4 MB',
      icon: <Gavel className="h-6 w-6" />,
      downloadUrl: "https://drive.google.com/uc?export=download&id=1176pNg1HNfX_vw9W163SU-pni7mHe_co",
      lastUpdated: "December 2024",
      category: 'legal'
    },

    {
    id: 5,
    title: "Terms and Conditions",
    description: "Official terms and conditions for ACPOK membership.",
    type: 'pdf',
    size: '1.2 MB',
    icon: <ScrollText className="h-6 w-6" />,
    downloadUrl: "https://drive.google.com/uc?export=download&id=1mRWpspR2yrbb5X8gsKnKfzY4o_PGti4Q",
    lastUpdated: "December 2024",
    category: 'legal'
    },

    {
    id: 6,
    title: "Data Protection Policy",
    description: "World Civic Net Guidelines for data usage.",
    type: 'pdf',
    size: '1.8 MB',
    icon: <Shield className="h-6 w-6" />,
    downloadUrl: "https://drive.google.com/uc?export=download&id=1v8CmaAJaDb25s3CI578_pPcuwzc7Y_N2",
    lastUpdated: "December 2024",
    category: 'policy'
   }

  ];



  /*
React.useEffect(() => {
  const hash = window.location.hash.substring(1);
  if (hash) {
    setTimeout(() => {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  }
}, []);
*/

  const categories = [
    { id: 'all', name: 'All Documents', color: 'bg-acpok-yellow' },
    { id: 'legal', name: 'Legal Documents', color: 'bg-blue-100 text-blue-800' },
    { id: 'governance', name: 'Governance', color: 'bg-green-100 text-green-800' },
    { id: 'membership', name: 'Membership', color: 'bg-purple-100 text-purple-800' },
    { id: 'policy', name: 'Policies', color: 'bg-orange-100 text-orange-800' }
  ];

  const [activeCategory, setActiveCategory] = React.useState('all');

  const filteredDocuments = activeCategory === 'all' 
    ? documents 
    : documents.filter(doc => doc.category === activeCategory);

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat?.color || 'bg-gray-100 text-gray-800';
  };

const [isDownloading, setIsDownloading] = React.useState(false);

const handleDownload = async (doc: Document) => {
  if (isDownloading) return;
  
  setIsDownloading(true);
  try {
    // Try direct download first
    const link = document.createElement('a');
    link.href = doc.downloadUrl;
    link.download = `${doc.title}.${doc.type}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Fallback to opening in new tab if download didn't work
    setTimeout(() => {
      const newWindow = window.open(doc.downloadUrl, '_blank');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        alert('For Google Drive files, please right-click the download button and select "Save link as"');
      }
    }, 500);
  } catch (error) {
    console.error('Download failed:', error);
    alert('Failed to download document. Please try again or contact support.');
  } finally {
    setIsDownloading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-acpok-yellow p-3 rounded-full">
              <FileText className="h-8 w-8 text-acpok-black" />
            </div>
            <h1 className="text-4xl font-heading font-bold text-acpok-black">
              Party Documents
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Access official ACPOK documents, policies, and resources. All documents are available 
            for download to ensure transparency and public access to information.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-acpok-yellow text-acpok-black shadow-md scale-105'
                  : 'bg-white text-gray-600 hover:bg-acpok-yellow hover:text-acpok-black shadow-sm hover:scale-105'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredDocuments.map((document) => (
            <div 
              key={document.id} 
                id={
                  document.title.includes("IDEOLOGY") ? "ideology-document" :
                  document.title.includes("Terms") ? "terms-document" :
                  document.title.includes("Application") ? "membership-form" :
                  document.title.includes("Resignation") ? "resignation-form" :
                  document.title.includes("WCNG") ? "wcng-document" :
                  document.title.includes("Manifesto") ? "manifesto-document" : ""
                }
              /*id={`document-${document.id}`}*/
              
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-200 p-6 group">
              
              {/* Document Header */}
              <div className="flex items-start space-x-4 mb-4">
                <div className="bg-acpok-yellow p-3 rounded-lg group-hover:scale-110 transition-transform duration-200">
                  <div className="text-acpok-black">
                    {document.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(document.category)}`}>
                      {document.category.charAt(0).toUpperCase() + document.category.slice(1)}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {document.type.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-acpok-black group-hover:text-acpok-gold transition-colors duration-200">
                    {document.title}
                  </h3>
                </div>
              </div>

              {/* Document Description */}
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {document.description}
              </p>

              {/* Document Details */}
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span>Size: {document.size}</span>
                <span>Updated: {document.lastUpdated}</span>
              </div>

              {/* Download Button */}
              <button
                onClick={() => handleDownload(document)}
                disabled={isDownloading}
                className={`w-full bg-acpok-yellow text-acpok-black py-3 px-4 rounded-lg font-semibold hover:bg-acpok-gold transition-all duration-200 flex items-center justify-center space-x-2 group-hover:scale-105 ${
                  isDownloading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isDownloading ? (
                  <span>Downloading...</span>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Information Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-heading font-bold text-acpok-black mb-4">
                Transparency Commitment
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                ACPOK is committed to full transparency in all our activities. These documents 
                represent our dedication to open governance and public accountability. We regularly 
                update our policies and procedures to reflect evolving needs and best practices.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-1 rounded-full">
                    <Shield className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700">All documents are legally compliant</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-1 rounded-full">
                    <FileText className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-sm text-gray-700">Regular updates and revisions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-1 rounded-full">
                    <Download className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="text-sm text-gray-700">Free public access to all materials</span>
                </div>
              </div>
            </div>
            
            <div className="bg-acpok-black text-white p-6 rounded-lg">
              <h3 className="text-xl font-heading font-bold mb-4">Need Help?</h3>
              <p className="text-gray-300 mb-4 text-sm">
                Having trouble accessing documents or need additional information? 
                Our support team is here to help.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <span>📧</span>
                  <span className="text-gray-300">Achievementparty2024@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>📞</span>
                  <span className="text-gray-300">0788941572</span>
                </div>
              </div>
              <a
                href="mailto:documents@acpok.ke"
                className="bg-acpok-yellow text-acpok-black px-4 py-2 rounded-md font-semibold hover:bg-acpok-gold transition-colors duration-200 inline-block mt-4 text-sm"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Legal Notice</h3>
          <p className="text-blue-700 text-sm">
            All documents provided are official ACPOK materials. By downloading these documents, 
            you acknowledge that they are for informational purposes and may be subject to updates. 
            For the most current versions, always check this page or contact our offices directly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Documents;
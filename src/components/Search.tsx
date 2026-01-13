import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import _ from 'lodash';



interface SearchResult {
  id: number;
  title: string;
  description: string;
  url: string;
  type: 'page' | 'document' | 'member';
}

// Create a local search index (you might want to move this to a separate file)
const localSearchIndex: SearchResult[] = [
  {
    id: 1,
    title: 'Party Registration',
    description: 'Register as a member of ACPOK',
    url: '/registration',
    type: 'page'
  },
  {
    id: 2,
    title: 'ACPOK Party IDEOLOGY',
    description: 'Foundational document outlining party structure',
    url: '/documents#ideology-document',
    type: 'document'
  },
  {
    id: 3,
    title: 'Membership Terms',
    description: 'Terms and conditions for ACPOK membership',
    url: '/documents#terms-document',
    type: 'document'
  },
  {
    id: 4,
    title: 'ACPOK Membership Application Form',
    description: 'Complete guide to joining ACPOK',
    url: '/documents#membership-form',
    type: 'document'
  },
  {
    id: 5,
    title: 'ACPOK Membership Resignation Form',
    description: 'Complete guide to resigning from ACPOK',
    url: '/documents#resignation-form',
    type: 'document'
  },
  {
    id: 6,
    title: 'WCNG Data Consent Policy',
    description: 'World Civic Net Guidelines for data usage',
    url: '/documents#wcng-document',
    type: 'document'
  },
  {
    id: 7,
    title: 'Party Manifesto 2024',
    description: 'ACPOK Policy Agenda & Commitments',
    url: "/documents#manifesto-document",
    type: 'document'
  }
];


const Search = () => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [localResults, setLocalResults] = useState<SearchResult[]>([]);
  const [apiResults, setApiResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const performLocalSearch = (query: string) => {
    const results = localSearchIndex.filter((item: SearchResult) => 
      item.title.toLowerCase().includes(query.toLowerCase()) || 
      item.description.toLowerCase().includes(query.toLowerCase())
    );
    setLocalResults(results);
  };

  const performApiSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('Search failed');
      const data: SearchResult[] = await response.json();
      setApiResults(data);
    } catch (error) {
      console.error('API search failed:', error);
      setError('Failed to perform search. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const debouncedApiSearch = useRef(
    _.debounce((query: string) => performApiSearch(query), 500)
  ).current;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      performLocalSearch(query);
      debouncedApiSearch(query);
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setIsOpen(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    // Always perform local search immediately
    performLocalSearch(value);
    
    // Only perform API search for longer queries
    if (value.length > 2) {
      debouncedApiSearch(value);
    } else {
      setApiResults([]);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setLocalResults([]);
    setApiResults([]);
    setIsOpen(false);
  };

    const handleResultClick = (result: SearchResult) => {
    setIsOpen(false);
    
    if (result.url.includes('#')) {
      // For anchor links, navigate to the page first
      const [path, hash] = result.url.split('#');
      navigate(path);
      
      // Then scroll to the element after a short delay
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Regular navigation for non-anchor links
      navigate(result.url);
    }
  };

  const combinedResults = [...localResults, ...apiResults];

  return (
    <div className="relative" ref={dropdownRef}>
      <form onSubmit={handleSearch} className="flex items-center">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={handleChange}
            onFocus={() => setIsOpen(true)}
            placeholder="Search ACPOK..."
            className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-acpok-yellow focus:border-transparent w-48 md:w-64 transition-all duration-200"
          />
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {isOpen && (
        <div className="absolute z-50 mt-2 right-0 w-72 md:w-96 bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto">
          <div className="py-2">
            {isLoading && (
              <div className="px-4 py-2 text-sm text-gray-500">Searching...</div>
            )}
            {error && (
              <div className="px-4 py-2 text-sm text-red-500">{error}</div>
            )}
            {combinedResults.length === 0 && !isLoading && query.length > 0 && (
              <div className="px-4 py-2 text-sm text-gray-500">No results found</div>
            )}
            {combinedResults.map((result) => (
              <button
                key={result.id}
                onClick={() => handleResultClick(result)}
                className="block w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors search-result"
              >
                <div className="flex items-start">
                  <div className="bg-acpok-yellow p-2 rounded-full mr-3">
                    <SearchIcon className="h-4 w-4 text-acpok-black" />
                  </div>
                  <div>
                    <h3 className="font-medium text-acpok-black">{result.title}</h3>
                    <p className="text-sm text-gray-600 truncate">{result.description}</p>
                    <span className="text-xs text-acpok-gold mt-1 block">
                      {result.type === 'document' ? 'Document' : 
                       result.type === 'member' ? 'Member' : 'Page'}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
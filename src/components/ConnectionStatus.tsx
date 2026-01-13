// components/ConnectionStatus.tsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase';

const ConnectionStatus: React.FC = () => {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      const {error } = await supabase
        .from('members')
        .select('id')
        .limit(1);
      
      if (error) {
        console.error('Connection error:', error);
        setIsConnected(false);
      } else {
        console.log('Connected successfully');
        setIsConnected(true);
      }
    } catch (err) {
      console.error('Connection test failed:', err);
      setIsConnected(false);
    }
  };

  const handleConnect = async () => {
    setIsLoading(true);
    await checkConnection();
    setIsLoading(false);
  };

  return (
    <div className="flex items-center gap-2 p-4 bg-gray-100 rounded-lg">
      <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
      <span>{isConnected ? 'Connected to Database' : 'Disconnected from Database'}</span>
      <button
        onClick={handleConnect}
        disabled={isLoading}
        className="ml-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {isLoading ? 'Connecting...' : 'Connect'}
      </button>
    </div>
  );
};

export default ConnectionStatus;
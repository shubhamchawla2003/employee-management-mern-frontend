import React from 'react';

const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        <div className="text-white text-sm font-medium">{message}</div>
      </div>
    </div>
  );
};

export default Loader;
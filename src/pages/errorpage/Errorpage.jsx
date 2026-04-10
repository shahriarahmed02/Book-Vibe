import React from 'react';
// 1. Correct Icon Import (Requires: npm install lucide-react)
import { Home, ArrowLeft } from 'lucide-react'; 
// 2. Import from 'react-router' as per your mentor's setup
import { Link, useNavigate } from 'react-router'; 

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        
        <div className="relative mb-8">
          <h1 className="text-[12rem] font-black text-slate-300 select-none">
            404
          </h1>
          <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-slate-800 w-full">
            Oops! Page missing.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Lost in the clouds?
          </h2>
          <p className="text-slate-500 text-lg">
            The page you're looking for doesn't exist or has been moved to a new galaxy.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
          
          <Link 
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
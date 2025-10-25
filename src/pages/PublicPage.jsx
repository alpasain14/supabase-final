import React from 'react';
import AuthForm from '../components/AuthForm';

function PublicPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          Welcome to Supabase 
        </h2>
        <AuthForm />
      </div>
    </div>
  );
}

export default PublicPage;
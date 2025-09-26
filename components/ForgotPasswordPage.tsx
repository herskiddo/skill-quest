import React, { useState } from 'react';
import type { View } from '../types';

interface ForgotPasswordPageProps {
  setView: (view: View) => void;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ setView }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending email
    setMessage('If an account with that email exists, a password reset link has been sent.');
    setEmail('');
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4"
      style={{
        background: 'linear-gradient(135deg, #000000 0%, #0033cc 100%)',
      }}
    >
      <div className="w-full max-w-md p-8 space-y-8 bg-gray-900 rounded-2xl shadow-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Forgot Password</h1>
          <p className="mt-2 text-gray-300">Enter your email to receive a reset link.</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="appearance-none rounded-md relative block w-full px-4 py-3 bg-gray-800 border border-gray-600 placeholder-gray-400 text-white font-medium focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {message && (
            <p className="text-green-400 text-sm text-center">{message}</p>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            >
              Send Reset Link
            </button>
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-sm">
              Remember your password?{' '}
              <button
                type="button"
                className="text-blue-400 hover:underline focus:outline-none"
                onClick={() => setView('login')}
              >
                Back to Login
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
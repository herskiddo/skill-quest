import React, { useState } from 'react';
import { playSound } from '../utils/sound';
import type { View } from '../types';

type Role = 'student' | 'teacher' | 'management';
type Designation = 'Principal' | 'HOD' | 'Vice Principal';

interface LoginPageProps {
  onLogin: (role: Role, details: { name: string; email: string; designation?: Designation }) => void;
  setView: (view: View) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, setView }) => {
  const [role, setRole] = useState<Role>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [designation, setDesignation] = useState<Designation>('Principal');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const credentials = {
    student: { email: 'abcd@gmail.com', password: 'abc@123' },
    teacher: { email: 'staff@gmail.com', password: 'staff@123' },
    management: { email: 'admin@gmail.com', password: 'admin@123' },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validEmail = credentials[role].email;
    const validPassword = credentials[role].password;

    if (email === validEmail && password === validPassword) {
      if (!name.trim()) {
        setLoginError('Please enter your name.');
        return;
      }
      playSound('login');
      setLoginError('');
      onLogin(role, { name, email, designation: role === 'management' ? designation : undefined });
    } else {
      setLoginError('Incorrect email or password. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4"
      style={{
        background: 'linear-gradient(135deg, #000000 0%, #0033cc 100%)',
      }}
    >
      <div className="w-full max-w-md p-8 space-y-8 bg-gray-900 rounded-2xl shadow-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Welcome to Skill Quest!</h1>
          <p className="mt-2 text-gray-300">Please log in to continue.</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {(['student', 'teacher', 'management'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`py-3 rounded-lg font-semibold text-white transition-colors
                ${
                  role === r
                    ? 'bg-blue-600 shadow-lg shadow-blue-700'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <form className="space-y-6" onSubmit={handleSubmit} autoComplete="off">
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="appearance-none rounded-none relative block w-full px-4 py-3 bg-gray-800 border border-gray-600 placeholder-gray-400 text-white font-medium rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
             {role === 'management' && (
              <div>
                <select
                  id="designation"
                  name="designation"
                  required
                  className="appearance-none rounded-none relative block w-full px-4 py-3 bg-gray-800 border border-gray-600 placeholder-gray-400 text-white font-medium focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value as Designation)}
                >
                  <option>Principal</option>
                  <option>HOD</option>
                  <option>Vice Principal</option>
                </select>
              </div>
            )}
            <div>
              <input
                id={`${role}Email`}
                name={`${role}Email`}
                type="email"
                autoComplete="off"
                required
                className="appearance-none rounded-none relative block w-full px-4 py-3 bg-gray-800 border border-gray-600 placeholder-gray-400 text-white font-medium focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Email ID"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <input
                id={`${role}Password`}
                name={`${role}Password`}
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                className="appearance-none rounded-none relative block w-full px-4 py-3 bg-gray-800 border border-gray-600 placeholder-gray-400 text-white font-medium rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="inline-flex items-center text-sm text-gray-400">
              <input
                type="checkbox"
                className="form-checkbox text-blue-500"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              <span className="ml-2">Show Password</span>
            </label>

            <button
              type="button"
              className="text-sm text-blue-400 hover:underline focus:outline-none"
              onClick={() => setView('forgot_password')}
            >
              Forgot Password?
            </button>
          </div>

          {loginError && (
            <p className="text-red-500 text-sm text-center">{loginError}</p>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            >
              Log In
            </button>
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-sm">
              New User?{' '}
              <button
                type="button"
                className="text-blue-400 hover:underline focus:outline-none"
                onClick={() => alert('Redirect to signup page (not implemented).')}
              >
                Sign Up
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
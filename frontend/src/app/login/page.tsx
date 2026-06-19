'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GraduationCap, ShieldAlert, KeyRound, Sparkles, User, Users, ClipboardCheck } from 'lucide-react';
import db from '../../services/db';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'STUDENT' | 'FACULTY' | 'ADMIN' | 'SUPERADMIN'>('STUDENT');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all credential fields.');
      return;
    }

    // Direct match check in virtual DB
    const users = db.getUsers();
    const foundUser = users.find(u => u.email === email && u.role === role);

    if (!foundUser) {
      setError('Invalid email or role selection.');
      return;
    }

    // Pre-seeded passwords simulation:
    // student@psgcas.ac.in -> student123
    // faculty@psgcas.ac.in -> faculty123
    // admin@psgcas.ac.in -> admin123
    // superadmin@psgcas.ac.in -> superadmin123
    const expectedPassword = role.toLowerCase() + '123';
    if (password !== expectedPassword) {
      setError('Incorrect password. (Try using the demo auto-fill buttons below).');
      return;
    }

    // Success! Save session
    localStorage.setItem('psgcas_logged_in_user', JSON.stringify(foundUser));

    // Redirect
    if (role === 'STUDENT') router.push('/student');
    else if (role === 'FACULTY') router.push('/faculty');
    else router.push('/admin');
  };

  const triggerDemoLogin = (demoRole: 'STUDENT' | 'FACULTY' | 'ADMIN' | 'SUPERADMIN') => {
    const emailMap = {
      STUDENT: 'student@psgcas.ac.in',
      FACULTY: 'faculty@psgcas.ac.in',
      ADMIN: 'admin@psgcas.ac.in',
      SUPERADMIN: 'superadmin@psgcas.ac.in'
    };

    setEmail(emailMap[demoRole]);
    setPassword(demoRole.toLowerCase() + '123');
    setRole(demoRole);

    // Timeout to simulate field population then execute login
    setTimeout(() => {
      // Execute login manually since fields are updated
      const users = db.getUsers();
      const foundUser = users.find(u => u.email === emailMap[demoRole] && u.role === demoRole);
      if (foundUser) {
        localStorage.setItem('psgcas_logged_in_user', JSON.stringify(foundUser));
        if (demoRole === 'STUDENT') router.push('/student');
        else if (demoRole === 'FACULTY') router.push('/faculty');
        else router.push('/admin');
      }
    }, 150);
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-neutral-bg relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-psg-blue/5 blur-3xl" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gold/5 blur-3xl" />

      {/* Main card */}
      <div className="max-w-md w-full space-y-8 glass-panel p-8 sm:p-10 rounded-3xl shadow-xl border border-white/50 relative z-10">
        <div className="flex flex-col items-center">
          <div className="h-16 w-16 rounded-2xl bg-psg-blue text-gold flex items-center justify-center shadow-lg animate-bounce">
            <GraduationCap className="h-10 w-10" />
          </div>
          <h2 className="mt-4 text-center text-3xl font-extrabold text-psg-blue tracking-tight">
            E-Governance Portal
          </h2>
          <p className="mt-1 text-center text-sm text-dark-navy/60 font-medium">
            PSG College of Arts and Science
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-lg flex items-center gap-2 text-red-700 text-sm font-semibold">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            {/* Role dropdown */}
            <div>
              <label htmlFor="role" className="block text-xs font-bold text-dark-navy/70 uppercase tracking-wider mb-2">
                Login Persona
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="block w-full border border-gray-200 bg-white text-dark-navy px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 font-semibold"
              >
                <option value="STUDENT">Student ERP</option>
                <option value="FACULTY">Faculty Dashboard</option>
                <option value="ADMIN">Administrator Portal</option>
                <option value="SUPERADMIN">Super Admin (Principal)</option>
              </select>
            </div>

            {/* Email input */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-dark-navy/70 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@psgcas.ac.in"
                className="block w-full border border-gray-200 bg-white text-dark-navy px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-sm font-medium"
              />
            </div>

            {/* Password input */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-dark-navy/70 uppercase tracking-wider mb-2">
                Secret Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full border border-gray-200 bg-white text-dark-navy pl-4 pr-10 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-sm font-medium"
                />
                <KeyRound className="h-4 w-4 text-gray-400 absolute right-3.5 top-3.5" />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-psg-blue hover:bg-royal-blue focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-psg-blue shadow-md transition-all duration-300 glow-accent"
            >
              Access Account
            </button>
          </div>
        </form>

        {/* Demo Fast Login Buttons */}
        <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
          <div className="flex items-center gap-1.5 justify-center text-xs font-bold text-gold uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            <span>Developer Sandbox Quick Login</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => triggerDemoLogin('STUDENT')}
              className="flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-200 px-3 py-2.5 text-xs font-bold text-psg-blue hover:bg-psg-blue/5 transition-colors"
            >
              <User className="h-3.5 w-3.5 text-gold" />
              Student Profile
            </button>

            <button
              onClick={() => triggerDemoLogin('FACULTY')}
              className="flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-200 px-3 py-2.5 text-xs font-bold text-psg-blue hover:bg-psg-blue/5 transition-colors"
            >
              <Users className="h-3.5 w-3.5 text-gold" />
              Faculty Board
            </button>

            <button
              onClick={() => triggerDemoLogin('ADMIN')}
              className="flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-200 px-3 py-2.5 text-xs font-bold text-psg-blue hover:bg-psg-blue/5 transition-colors col-span-1"
            >
              <ClipboardCheck className="h-3.5 w-3.5 text-gold" />
              Admin
            </button>

            <button
              onClick={() => triggerDemoLogin('SUPERADMIN')}
              className="flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-200 px-3 py-2.5 text-xs font-bold text-psg-blue hover:bg-psg-blue/5 transition-colors col-span-1"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold animate-pulse" />
              Super Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

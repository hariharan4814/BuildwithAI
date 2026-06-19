'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, GraduationCap, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('psgcas_logged_in_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [pathname]); // Update state on page changes

  const handleLogout = () => {
    localStorage.removeItem('psgcas_logged_in_user');
    setUser(null);
    router.push('/');
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Placements', href: '/placements' },
    { name: 'Research', href: '/research' },
    { name: 'Campus Tour', href: '/tour' },
  ];

  const getDashboardLink = (role: string) => {
    if (role === 'STUDENT') return '/student';
    if (role === 'FACULTY') return '/faculty';
    return '/admin';
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass-nav transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo / Branding */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-psg-blue text-gold shadow-md transition-all duration-300 group-hover:scale-105">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <div className="text-lg font-bold tracking-tight text-psg-blue sm:text-xl">
                PSGCAS
              </div>
              <div className="hidden text-[10px] font-semibold uppercase tracking-wider text-dark-navy/60 sm:block">
                College of Arts & Science • Coimbatore
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-royal-blue ${
                  pathname === link.href ? 'text-psg-blue font-bold border-b-2 border-gold pb-1' : 'text-dark-navy/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Button & Auth */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  href={getDashboardLink(user.role)}
                  className="flex items-center gap-2 rounded-lg bg-psg-blue/5 px-4 py-2 text-sm font-semibold text-psg-blue border border-psg-blue/10 hover:bg-psg-blue/10 transition-colors"
                >
                  <User className="h-4 w-4 text-gold" />
                  <span>{user.name.split(' ')[0]} ({user.role})</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-lg p-2 text-dark-navy/70 hover:bg-red-50 hover:text-red-600 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="rounded-xl bg-psg-blue px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:bg-royal-blue hover:shadow-lg glow-accent"
              >
                Portal Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-dark-navy hover:bg-psg-blue/5 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-psg-blue/10 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                pathname === link.href ? 'bg-psg-blue/10 text-psg-blue font-semibold' : 'text-dark-navy/80 hover:bg-psg-blue/5'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <hr className="border-dark-navy/10" />
          {user ? (
            <div className="space-y-2">
              <Link
                href={getDashboardLink(user.role)}
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center gap-2 rounded-lg bg-psg-blue/10 px-3 py-2 text-base font-semibold text-psg-blue"
              >
                <User className="h-5 w-5 text-gold" />
                <span>{user.name} ({user.role})</span>
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-base font-semibold text-red-600 hover:bg-red-100 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block text-center rounded-xl bg-psg-blue px-3 py-3 text-base font-bold text-white shadow-md hover:bg-royal-blue"
            >
              Portal Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

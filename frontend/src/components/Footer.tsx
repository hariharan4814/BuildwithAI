import React from 'react';
import Link from 'next/link';
import { GraduationCap, MapPin, Phone, Mail, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-navy text-white mt-auto border-t-4 border-gold">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand & Accreditation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold text-psg-blue">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-wider">PSGCAS</span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              PSG College of Arts and Science, one of India’s premier autonomous institutions. Shaping future leaders through knowledge, research, and ethics since 1947.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-1 text-[11px] font-bold text-gold">
                <Award className="h-3 w-3" /> NAAC A++ (4th Cycle)
              </span>
              <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-1 text-[11px] font-bold text-white">
                NIRF Ranked
              </span>
              <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-1 text-[11px] font-bold text-white font-mono">
                ISO 9001:2015
              </span>
            </div>
          </div>

          {/* Col 2: Academics Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">Portals</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/login" className="hover:text-gold transition-colors">Student ERP</Link></li>
              <li><Link href="/login" className="hover:text-gold transition-colors">Faculty Portal</Link></li>
              <li><Link href="/admissions" className="hover:text-gold transition-colors">Admission Portal</Link></li>
              <li><Link href="/placements" className="hover:text-gold transition-colors">Placement Hub</Link></li>
              <li><Link href="/research" className="hover:text-gold transition-colors">Research Catalog</Link></li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/tour" className="hover:text-gold transition-colors">3D Campus Tour</Link></li>
              <li><Link href="/" className="hover:text-gold transition-colors">Rankings & Awards</Link></li>
              <li><Link href="/" className="hover:text-gold transition-colors">Upcoming Symposiums</Link></li>
              <li><Link href="/" className="hover:text-gold transition-colors">Careers at PSGCAS</Link></li>
              <li><Link href="/admin" className="hover:text-gold transition-colors">Admin Console</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">Contact us</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <span>Avinashi Road, Civil Aerodrome Post, Coimbatore - 641 014, Tamil Nadu, India.</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <span>+91-422-4397701, 4397702</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <span>principal@psgcas.ac.in</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-8 border-white/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© 2026 PSG College of Arts and Science. All Rights Reserved. Built with Premium Educational Standards.</p>
          <div className="flex gap-4">
            <Link href="/" className="hover:underline">Privacy Policy</Link>
            <Link href="/" className="hover:underline">Terms & Conditions</Link>
            <Link href="/" className="hover:underline">Accessibility Statement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

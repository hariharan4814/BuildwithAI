'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { GraduationCap, Award, ClipboardCheck, Sparkles, Send, CheckCircle, Search, Clock } from 'lucide-react';
import db, { Application } from '../../services/db';

function AdmissionsContent() {
  const searchParams = useSearchParams();
  const initialCourse = searchParams.get('course') || '';

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('B.Sc. Artificial Intelligence & Machine Learning');
  const [marks, setMarks] = useState('');
  const [submittedApp, setSubmittedApp] = useState<Application | null>(null);
  
  // Status check states
  const [searchId, setSearchId] = useState('');
  const [searchedApp, setSearchedApp] = useState<Application | null>(null);
  const [searchErr, setSearchErr] = useState('');
  
  // Merit list
  const [meritList, setMeritList] = useState<Application[]>([]);

  useEffect(() => {
    if (initialCourse) {
      setCourse(initialCourse);
    }
    loadMeritList();
  }, [initialCourse]);

  const loadMeritList = () => {
    // Sort applications by marks descending to represent a merit listing pool
    const list = [...db.getApplications()].sort((a, b) => b.marksPercentage - a.marksPercentage);
    setMeritList(list);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !marks) return;

    const newApp = db.addApplication({
      fullName,
      email,
      phone,
      course,
      marksPercentage: parseFloat(marks)
    });

    setSubmittedApp(newApp);
    
    // Reset form
    setFullName('');
    setEmail('');
    setPhone('');
    setMarks('');

    // Reload merit pool
    loadMeritList();
  };

  const handleCheckStatus = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchErr('');
    setSearchedApp(null);

    if (!searchId.trim()) return;

    const apps = db.getApplications();
    const match = apps.find(a => a.id.toLowerCase() === searchId.trim().toLowerCase());

    if (match) {
      setSearchedApp(match);
    } else {
      setSearchErr('Reference ID not found. Verify the code and try again.');
    }
  };

  return (
    <div className="flex-grow max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8 bg-neutral-bg">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
        <div>
          <span className="text-xs font-bold text-gold uppercase tracking-wider font-mono">Academic Enrollment</span>
          <h1 className="text-3xl font-extrabold text-psg-blue mt-1">Admissions & Merit Portal</h1>
          <p className="text-xs text-dark-navy/60 font-medium">Apply online, track registration status, and explore merit pool lists.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Minimum Eligibility</span>
            <span className="text-xl font-bold text-psg-blue font-mono">80% Marks</span>
          </div>
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Avg Registration</span>
            <span className="text-xl font-bold text-psg-blue font-mono">15,000+ Yearly</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Apply Form */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="font-extrabold text-base text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-3 border-b border-gray-100">
              <GraduationCap className="h-5 w-5 text-gold" />
              <span>Apply Online for UG/PG Admission</span>
            </h3>

            {submittedApp && (
              <div className="bg-green-50 border border-green-200 p-5 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-green-800 font-extrabold text-sm">
                  <CheckCircle className="h-5 w-5 text-green-600 shrink-0 animate-bounce" />
                  <span>Application Submitted Successfully!</span>
                </div>
                <p className="text-xs text-green-700 leading-relaxed font-semibold">
                  Your application has been registered. You can track your status using the reference code below.
                </p>
                <div className="bg-white border border-green-150 p-3 rounded-xl flex items-center justify-between text-xs font-mono font-bold text-psg-blue">
                  <span>Application Tracking Code:</span>
                  <span>{submittedApp.id}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleApply} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Full Legal Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Vikram Raghavan"
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Active Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. name@gmail.com"
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Contact Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">HSC/UG Marks Score Percentage</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  placeholder="e.g. 94.20"
                  max="100"
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-mono"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Select Program Track</label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-semibold"
                >
                  <option value="B.Sc. Artificial Intelligence & Machine Learning">B.Sc. Artificial Intelligence & Machine Learning</option>
                  <option value="B.Sc. Data Science">B.Sc. Data Science</option>
                  <option value="B.Com. Professional Accounting">B.Com. Professional Accounting</option>
                  <option value="B.Sc. Computer Science">B.Sc. Computer Science</option>
                  <option value="B.Sc. Psychology">B.Sc. Psychology</option>
                  <option value="B.A. Media & Communication">B.A. Media & Communication</option>
                  <option value="M.B.A. (Master of Business Administration)">M.B.A. (Master of Business Administration)</option>
                  <option value="M.Sc. Biotechnology">M.Sc. Biotechnology</option>
                </select>
              </div>

              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-psg-blue py-3.5 font-bold text-white hover:bg-royal-blue transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-psg-blue/15"
                >
                  <Send className="h-4.5 w-4.5 text-gold" />
                  Submit Admission Request
                </button>
              </div>
            </form>
          </div>

          {/* Merit List Pool */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              <Award className="h-5 w-5 text-gold" />
              <span>Active Admissions Merit Pool Bulletin</span>
            </h3>

            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2">
              {meritList.map((app, idx) => (
                <div key={app.id} className="bg-neutral-bg border border-gray-200/50 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-psg-blue font-mono">Rank #{idx + 1}</span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Ref: {app.id}</span>
                    </div>
                    <h4 className="text-sm font-extrabold text-dark-navy leading-snug">{app.fullName}</h4>
                    <p className="text-[10px] text-dark-navy/60 font-semibold">{app.course}</p>
                  </div>
                  <div className="shrink-0 flex items-start sm:items-end flex-col gap-1.5 text-right">
                    <span className="text-sm font-black text-psg-blue font-mono">{app.marksPercentage}% Marks</span>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                      app.status === 'SELECTED'
                        ? 'bg-green-50 border-green-200 text-green-700 font-bold'
                        : app.status === 'VERIFIED'
                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                        : app.status === 'REJECTED'
                        ? 'bg-red-50 border-red-200 text-red-700'
                        : 'bg-yellow-50 border-yellow-200 text-yellow-700'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Track Status form */}
        <div className="space-y-6">
          
          {/* Status Check card */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              <Search className="h-4.5 w-4.5 text-gold" />
              <span>Track Application status</span>
            </h3>

            <p className="text-xs text-dark-navy/60 leading-relaxed font-semibold">
              Enter your 9-character alphanumeric reference ID code to inspect your document verification and merit selection status in real-time.
            </p>

            <form onSubmit={handleCheckStatus} className="space-y-3">
              <input
                type="text"
                required
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="e.g. app-8xfk392"
                className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-mono"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-psg-blue py-2.5 font-bold text-white hover:bg-royal-blue transition-colors text-xs shadow-sm"
              >
                Query Database Record
              </button>
            </form>

            {searchErr && (
              <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-lg text-red-700 text-xs font-semibold">
                {searchErr}
              </div>
            )}

            {searchedApp && (
              <div className="bg-neutral-bg border border-gray-200/50 rounded-2xl p-4 space-y-3 animate-float">
                <div className="pb-2 border-b border-gray-200">
                  <span className="text-[9px] font-black text-gold uppercase tracking-wider block">Query Return</span>
                  <h4 className="font-extrabold text-sm text-psg-blue">{searchedApp.fullName}</h4>
                  <span className="text-[10px] text-dark-navy/60 font-semibold">{searchedApp.course}</span>
                </div>
                
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-dark-navy/60">Marks Score:</span>
                  <span className="font-mono text-psg-blue font-bold">{searchedApp.marksPercentage}%</span>
                </div>

                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-dark-navy/60">Admissions status:</span>
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                    searchedApp.status === 'SELECTED'
                      ? 'bg-green-50 border-green-200 text-green-700'
                      : searchedApp.status === 'VERIFIED'
                      ? 'bg-blue-50 border-blue-200 text-blue-700'
                      : searchedApp.status === 'REJECTED'
                      ? 'bg-red-50 border-red-200 text-red-700'
                      : 'bg-yellow-50 border-yellow-200 text-yellow-700'
                  }`}>
                    {searchedApp.status}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[9px] text-gray-400 font-bold pt-1">
                  <Clock className="h-3 w-3" />
                  <span>Last update: {new Date(searchedApp.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>

          {/* Admission help desk */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-3">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              <ClipboardCheck className="h-4.5 w-4.5 text-gold" />
              <span>Selection Guidelines</span>
            </h3>
            <ul className="space-y-2 text-xs text-dark-navy/70 leading-relaxed font-semibold">
              <li className="flex items-start gap-1.5">
                <span className="text-gold shrink-0">1.</span>
                <span>Document verification requires scanning of authentic 10th and 12th mark statements.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-gold shrink-0">2.</span>
                <span>Merit listings are calculated according to academic core subject marks percentages.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-gold shrink-0">3.</span>
                <span>Selected candidates will receive notifications containing online fee payment options.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function AdmissionsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-gray-400">Loading admissions content...</div>}>
      <AdmissionsContent />
    </Suspense>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { Briefcase, Landmark, Trophy, FileBadge, Calendar, Layers, MapPin } from 'lucide-react';
import db, { PlacementDrive } from '../../services/db';

export default function PlacementsPage() {
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [selectedDrive, setSelectedDrive] = useState<PlacementDrive | null>(null);
  const [registeredList, setRegisteredList] = useState<string[]>([]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    // Load active placement drives
    setDrives(db.getPlacements().filter(d => d.active));
  }, []);

  const registerForDrive = (driveId: string) => {
    if (registeredList.includes(driveId)) return;
    setRegisteredList([...registeredList, driveId]);
    setMsg('Application registered successfully! Timetable details sent to your registered email.');
    setTimeout(() => setMsg(''), 4000);
  };

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8 bg-neutral-bg">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
        <div>
          <span className="text-xs font-bold text-gold uppercase tracking-wider font-mono">Academic Placement Portal</span>
          <h1 className="text-3xl font-extrabold text-psg-blue mt-1">Placement & Career Hub</h1>
          <p className="text-xs text-dark-navy/60 font-medium">Connecting PSGCAS scholars with global recruitment leaders.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Placement Rate</span>
            <span className="text-xl font-bold text-psg-blue font-mono">94.2%</span>
          </div>
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Active Drives</span>
            <span className="text-xl font-bold text-psg-blue font-mono">12 Scheduled</span>
          </div>
        </div>
      </div>

      {/* SVG Analytics Portal (Fills requested requirements: Placement trends, Package details, Recruiters, Skill demand) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Salary trends & hiring numbers chart */}
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5">
              <Trophy className="h-4.5 w-4.5 text-gold" />
              <span>Historical Package Growth (LPA)</span>
            </h3>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">LPA vs Year</span>
          </div>

          {/* SVG Line Graph */}
          <div className="relative w-full aspect-[2/1] min-h-[220px]">
            <svg viewBox="0 0 500 220" className="w-full h-full stroke-psg-blue fill-none">
              {/* Grid Lines */}
              <line x1="50" y1="20" x2="480" y2="20" stroke="#f3f4f6" strokeWidth="1" />
              <line x1="50" y1="70" x2="480" y2="70" stroke="#f3f4f6" strokeWidth="1" />
              <line x1="50" y1="120" x2="480" y2="120" stroke="#f3f4f6" strokeWidth="1" />
              <line x1="50" y1="170" x2="480" y2="170" stroke="#f3f4f6" strokeWidth="1" />
              
              {/* Y Axis text labels */}
              <text x="40" y="25" fill="#9ca3af" fontSize="9" textAnchor="end" className="font-bold">25 LPA</text>
              <text x="40" y="75" fill="#9ca3af" fontSize="9" textAnchor="end" className="font-bold">18 LPA</text>
              <text x="40" y="125" fill="#9ca3af" fontSize="9" textAnchor="end" className="font-bold">10 LPA</text>
              <text x="40" y="175" fill="#9ca3af" fontSize="9" textAnchor="end" className="font-bold">4 LPA</text>

              {/* X Axis text labels */}
              <text x="70" y="195" fill="#4b5563" fontSize="10" textAnchor="middle" className="font-extrabold">2022</text>
              <text x="170" y="195" fill="#4b5563" fontSize="10" textAnchor="middle" className="font-extrabold">2023</text>
              <text x="270" y="195" fill="#4b5563" fontSize="10" textAnchor="middle" className="font-extrabold">2024</text>
              <text x="370" y="195" fill="#4b5563" fontSize="10" textAnchor="middle" className="font-extrabold">2025</text>
              <text x="450" y="195" fill="#003E7E" fontSize="10" textAnchor="middle" className="font-extrabold">2026 (Est)</text>

              {/* Highest Package Line */}
              <path
                d="M 70 140 L 170 120 L 270 90 L 370 40 L 450 30"
                stroke="#F4B400"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="drop-shadow-md"
              />
              {/* Average Package Line */}
              <path
                d="M 70 170 L 170 162 L 270 155 L 370 148 L 450 140"
                stroke="#003E7E"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Legend Circles */}
              <circle cx="70" cy="140" r="4.5" fill="#F4B400" stroke="#fff" strokeWidth="1.5" />
              <circle cx="170" cy="120" r="4.5" fill="#F4B400" stroke="#fff" strokeWidth="1.5" />
              <circle cx="270" cy="90" r="4.5" fill="#F4B400" stroke="#fff" strokeWidth="1.5" />
              <circle cx="370" cy="40" r="4.5" fill="#F4B400" stroke="#fff" strokeWidth="1.5" />
              <circle cx="450" cy="30" r="5.5" fill="#F4B400" stroke="#fff" strokeWidth="2" />

              <circle cx="70" cy="170" r="4" fill="#003E7E" stroke="#fff" strokeWidth="1" />
              <circle cx="170" cy="162" r="4" fill="#003E7E" stroke="#fff" strokeWidth="1" />
              <circle cx="270" cy="155" r="4" fill="#003E7E" stroke="#fff" strokeWidth="1" />
              <circle cx="370" cy="148" r="4" fill="#003E7E" stroke="#fff" strokeWidth="1" />
              <circle cx="450" cy="140" r="4" fill="#003E7E" stroke="#fff" strokeWidth="1" />
            </svg>
          </div>

          <div className="flex justify-center gap-6 text-[10px] uppercase font-bold tracking-widest pt-2">
            <span className="flex items-center gap-1.5 text-gold">
              <span className="h-2.5 w-2.5 rounded-full bg-gold inline-block" /> Highest (Peak 24.0 LPA)
            </span>
            <span className="flex items-center gap-1.5 text-psg-blue">
              <span className="h-2.5 w-2.5 rounded-full bg-psg-blue inline-block" /> Average (Avg 4.8 LPA)
            </span>
          </div>
        </div>

        {/* Skill demand insights */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="h-4.5 w-4.5 text-gold" />
              <span>Skill Demand Analysis</span>
            </h3>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Hiring Share</span>
          </div>

          <div className="space-y-4">
            {[
              { skill: 'Data Structures & Algorithms', share: 92, color: 'bg-psg-blue' },
              { skill: 'Cloud Architectures (AWS/Azure)', share: 78, color: 'bg-royal-blue' },
              { skill: 'Full Stack React / Node JS', share: 85, color: 'bg-psg-blue' },
              { skill: 'Machine Learning & Python', share: 64, color: 'bg-royal-blue' },
              { skill: 'Aptitude & Logical Reasoning', share: 88, color: 'bg-gold' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-dark-navy/80">
                  <span>{item.skill}</span>
                  <span className="font-mono text-psg-blue">{item.share}%</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.share}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* active Placement Drives */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Drive List */}
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
          <h3 className="font-extrabold text-base text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-3 border-b border-gray-100">
            <Briefcase className="h-5 w-5 text-gold" />
            <span>Active Placement Drives & Schedules</span>
          </h3>

          {msg && (
            <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-lg flex items-center gap-2 text-green-700 text-sm font-semibold">
              <span className="h-1.5 w-1.5 bg-green-600 rounded-full animate-ping" />
              <span>{msg}</span>
            </div>
          )}

          <div className="space-y-4">
            {drives.map((drive) => (
              <div
                key={drive.id}
                onClick={() => setSelectedDrive(drive)}
                className={`border rounded-2xl p-5 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-psg-blue/30 hover:bg-psg-blue/[0.01] ${
                  selectedDrive?.id === drive.id
                    ? 'border-psg-blue/40 bg-psg-blue/[0.02]'
                    : 'border-gray-200'
                }`}
              >
                <div className="space-y-1">
                  <h4 className="font-extrabold text-base text-dark-navy">{drive.companyName}</h4>
                  <p className="text-xs text-psg-blue font-bold tracking-wide">{drive.jobTitle}</p>
                  <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(drive.driveDate).toLocaleDateString()}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Landmark className="h-3 w-3" /> Package: {drive.packageLPA} LPA</span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      registerForDrive(drive.id);
                    }}
                    disabled={registeredList.includes(drive.id)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all shadow-sm ${
                      registeredList.includes(drive.id)
                        ? 'bg-green-50 text-green-700 border border-green-200 cursor-default'
                        : 'bg-psg-blue text-white hover:bg-royal-blue'
                    }`}
                  >
                    {registeredList.includes(drive.id) ? 'Registered' : 'Apply Drive'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Drive Details Sidebar */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[300px]">
          {selectedDrive ? (
            <div className="space-y-5 animate-float flex-grow flex flex-col justify-between">
              <div className="space-y-3">
                <div className="pb-3 border-b border-gray-100">
                  <span className="text-[9px] font-black text-gold uppercase tracking-wider block">Drive Specifics</span>
                  <h4 className="font-extrabold text-lg text-psg-blue leading-snug">{selectedDrive.companyName}</h4>
                  <span className="text-xs font-bold text-dark-navy/70">{selectedDrive.jobTitle}</span>
                </div>

                <div className="space-y-2">
                  <span className="block text-[9px] font-bold text-dark-navy/40 uppercase">Eligibility Criteria</span>
                  <p className="text-xs text-dark-navy/80 font-semibold bg-neutral-bg p-3 rounded-xl border border-gray-200/50 leading-relaxed">
                    {selectedDrive.eligibility}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="block text-[9px] font-bold text-dark-navy/40 uppercase">Job Description</span>
                  <p className="text-xs text-dark-navy/70 leading-relaxed">
                    {selectedDrive.description}
                  </p>
                </div>
              </div>

              {/* Historical statistics dashboard */}
              <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl p-4 space-y-2 text-[11px] font-semibold text-dark-navy">
                <span className="block text-[9px] font-black text-gold uppercase tracking-widest mb-1">Previous Hiring Statistics</span>
                <div className="flex justify-between">
                  <span className="text-dark-navy/60">Registered Candidates:</span>
                  <span className="font-bold">{selectedDrive.stats.registered}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-navy/60">Offers Extended:</span>
                  <span className="font-bold text-green-700">{selectedDrive.stats.selected} Selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-navy/60">Historical Salary Avg:</span>
                  <span className="font-bold font-mono">{selectedDrive.stats.avgPackage} LPA</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 text-gray-400 space-y-2">
              <FileBadge className="h-10 w-10 text-gray-300" />
              <p className="text-xs font-medium">Click on a registered placement drive to examine detailed job roles and eligibility reports.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

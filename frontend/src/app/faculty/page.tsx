'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, User, Calendar, PlusCircle, CheckCircle, Award, FileText, BadgePlus } from 'lucide-react';
import db, { FacultyProfile, ResearchPaper } from '../../services/db';

export default function FacultyDashboard() {
  const [profile, setProfile] = useState<FacultyProfile | null>(null);
  const [user, setUser] = useState<any>(null);
  const [papers, setPapers] = useState<ResearchPaper[]>([]);
  
  // Submit research form states
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [journal, setJournal] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [type, setType] = useState<ResearchPaper['type']>('PAPER');
  const [grantAmount, setGrantAmount] = useState('0');
  
  const [successMsg, setSuccessMsg] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Check auth
    const storedUser = localStorage.getItem('psgcas_logged_in_user');
    if (!storedUser) {
      router.push('/login');
      return;
    }

    const currUser = JSON.parse(storedUser);
    if (currUser.role !== 'FACULTY') {
      router.push('/login');
      return;
    }

    setUser(currUser);
    const facProf = db.getFacultyProfileByUserId(currUser.id);
    if (facProf) {
      setProfile(facProf);
      loadPapers(currUser.name, facProf.department);
    }
  }, [router]);

  const loadPapers = (facultyName: string, dept: string) => {
    // Fetch papers containing author name or department matching
    const list = db.getResearchPapers().filter(
      r => r.authors.includes(facultyName) || r.department === dept
    );
    setPapers(list);
  };

  const handleAddResearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !authors) return;

    db.addResearchPaper({
      title,
      authors,
      department: profile?.department || 'Computer Science & IT',
      journal: journal || 'N/A',
      publicationYear: Number(year),
      type,
      grantAmount: Number(grantAmount)
    });

    setSuccessMsg('Research work submitted successfully! Pending approval from Principal office.');
    
    // Reset form
    setTitle('');
    setAuthors('');
    setJournal('');
    setGrantAmount('0');

    // Reload list
    if (user && profile) {
      loadPapers(user.name, profile.department);
    }

    setTimeout(() => setSuccessMsg(''), 4000);
  };

  if (!user || !profile) {
    return (
      <div className="flex-grow flex items-center justify-center p-12 text-sm text-gray-400">
        Authenticating Faculty ERP access...
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8 bg-neutral-bg">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
        <div>
          <span className="text-xs font-bold text-gold uppercase tracking-wider font-mono">Academic Board Access</span>
          <h1 className="text-3xl font-extrabold text-psg-blue mt-1">{user.name}</h1>
          <p className="text-xs text-dark-navy/60 font-medium">Department of {profile.department} • Employee ID: {profile.employeeId}</p>
        </div>
        <div className="flex items-center gap-6 bg-neutral-bg rounded-2xl px-5 py-3 border border-gray-200/40">
          <div className="text-center">
            <span className="block text-[9px] uppercase font-bold text-dark-navy/40">Weekly Workload</span>
            <span className="text-xl font-bold text-psg-blue font-mono">{profile.workloadHours} Hours</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Schedule & Workload */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-3 border-b border-gray-100">
              <Calendar className="h-4.5 w-4.5 text-gold" />
              <span>Teaching Schedule</span>
            </h3>
            
            <div className="space-y-4">
              {profile.timetable.map((item, idx) => (
                <div key={idx} className="space-y-2 py-2 border-b border-gray-50 last:border-none">
                  <span className="text-xs font-bold text-gold uppercase font-mono">{item.day}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.periods.map((p, i) => (
                      <span
                        key={i}
                        className={`text-[9px] font-bold px-2 py-1 rounded-lg border ${
                          p === 'Free' || p.includes('Meeting')
                            ? 'bg-gray-50 border-gray-200 text-gray-400'
                            : 'bg-psg-blue/5 border-psg-blue/15 text-psg-blue'
                        }`}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-3">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              <Award className="h-4.5 w-4.5 text-gold" />
              <span>Faculty Metrics</span>
            </h3>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-dark-navy/60">Research Index (h-index):</span>
              <span className="text-psg-blue font-bold font-mono">14 Citations</span>
            </div>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-dark-navy/60">Guided Scholars (Ph.D):</span>
              <span className="text-dark-navy font-bold font-mono">3 Registered</span>
            </div>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-dark-navy/60">Syllabus Boards:</span>
              <span className="text-dark-navy font-bold">2 Autonomous Panels</span>
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Publications catalog & Add research form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Add Research paper form */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-3 border-b border-gray-100">
              <PlusCircle className="h-5 w-5 text-gold" />
              <span>Submit Research, Project or Patent</span>
            </h3>

            {successMsg && (
              <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-lg flex items-center gap-2 text-green-700 text-sm font-semibold">
                <CheckCircle className="h-5 w-5 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleAddResearch} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. A Novel Deep Learning Approach for Tamil OCR Character Recognition"
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Authors (Semi-colon separated)</label>
                <input
                  type="text"
                  required
                  value={authors}
                  onChange={(e) => setAuthors(e.target.value)}
                  placeholder="e.g. Dr. R. Nandhini; M. Adithya Kumar"
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Journal / Publisher</label>
                <input
                  type="text"
                  value={journal}
                  onChange={(e) => setJournal(e.target.value)}
                  placeholder="e.g. IEEE Transactions, Indian Patent Office"
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Submission Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-semibold"
                >
                  <option value="PAPER">Research Paper Journal</option>
                  <option value="PATENT">Patent Application</option>
                  <option value="GRANT">Research Grant Proposal</option>
                  <option value="PROJECT">Innovation Project Project</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Publication Year</label>
                <input
                  type="number"
                  required
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-navy/60 uppercase mb-1">Research Grant Funding (₹ if any)</label>
                <input
                  type="number"
                  value={grantAmount}
                  onChange={(e) => setGrantAmount(e.target.value)}
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-mono"
                />
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-psg-blue py-3 font-bold text-white hover:bg-royal-blue transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-psg-blue/15"
                >
                  <BadgePlus className="h-4.5 w-4.5 text-gold" />
                  Submit Academic Record
                </button>
              </div>
            </form>
          </div>

          {/* Research Publications Board */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              <FileText className="h-4.5 w-4.5 text-gold" />
              <span>Affiliated Department Research Catalog ({papers.length})</span>
            </h3>

            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
              {papers.map((paper) => (
                <div key={paper.id} className="bg-neutral-bg border border-gray-200/50 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-flex rounded bg-gold/15 px-2 py-0.5 text-[8px] font-bold text-psg-blue uppercase tracking-widest font-mono">
                      {paper.type}
                    </span>
                    <h4 className="text-sm font-extrabold text-dark-navy leading-snug">{paper.title}</h4>
                    <div className="text-[10px] text-dark-navy/60 font-semibold">{paper.authors}</div>
                    <p className="text-[10px] text-gray-400 font-medium">Published: {paper.journal} • {paper.publicationYear}</p>
                  </div>
                  <div className="shrink-0 flex flex-col items-start sm:items-end gap-1.5 text-right">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                      paper.status === 'APPROVED'
                        ? 'bg-green-50 border-green-200 text-green-700'
                        : 'bg-yellow-50 border-yellow-200 text-yellow-700'
                    }`}>
                      {paper.status}
                    </span>
                    {paper.grantAmount > 0 && (
                      <span className="text-[10px] text-psg-blue font-bold font-mono">Grant: ₹{paper.grantAmount.toLocaleString()}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

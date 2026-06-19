'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, QrCode, BookOpen, CreditCard, Sparkles, TrendingUp, Calendar, ChevronRight, GraduationCap } from 'lucide-react';
import db, { StudentProfile } from '../../services/db';
import { getCareerRecommendations } from '../../services/ai';

export default function StudentDashboard() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [user, setUser] = useState<any>(null);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [interests, setInterests] = useState<string[]>(['Web Development', 'Cloud Computing']);
  const [interestInput, setInterestInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [careerTips, setCareerTips] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // Check auth
    const storedUser = localStorage.getItem('psgcas_logged_in_user');
    if (!storedUser) {
      router.push('/login');
      return;
    }

    const currUser = JSON.parse(storedUser);
    if (currUser.role !== 'STUDENT') {
      router.push('/login');
      return;
    }

    setUser(currUser);
    const studProf = db.getStudentProfileByUserId(currUser.id);
    if (studProf) {
      setProfile(studProf);
    }
  }, [router]);

  const handleAddInterest = (e: React.FormEvent) => {
    e.preventDefault();
    if (interestInput.trim() && !interests.includes(interestInput.trim())) {
      setInterests([...interests, interestInput.trim()]);
      setInterestInput('');
    }
  };

  const removeInterest = (item: string) => {
    setInterests(interests.filter(i => i !== item));
  };

  const generateRecommendations = async () => {
    if (!profile) return;
    setAiLoading(true);
    try {
      const recs = await getCareerRecommendations(profile.department, profile.cgpa, interests);
      setCareerTips(recs);
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(false);
    }
  };

  if (!user || !profile) {
    return (
      <div className="flex-grow flex items-center justify-center p-12 text-sm text-gray-400">
        Authenticating Student ERP access...
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8 bg-neutral-bg">
      {/* Header banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
        <div>
          <span className="text-xs font-bold text-gold uppercase tracking-wider font-mono">Welcome back, Student</span>
          <h1 className="text-3xl font-extrabold text-psg-blue mt-1">{user.name}</h1>
          <p className="text-xs text-dark-navy/60 font-medium">Department of {profile.department} • Batch 2022-2025</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="block text-[10px] uppercase font-bold text-dark-navy/40">Portal Status</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">
              <span className="h-1.5 w-1.5 bg-green-600 rounded-full animate-pulse" />
              Connected
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Digital ID Card & Academic Quick Specs */}
        <div className="space-y-6">
          
          {/* Flip Digital ID Card */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-dark-navy/50 uppercase tracking-wider px-1">
              <span>Digital QR Identity Card</span>
              <button
                onClick={() => setCardFlipped(!cardFlipped)}
                className="text-psg-blue hover:text-royal-blue hover:underline"
              >
                Flip Card
              </button>
            </div>
            
            {/* Card Shell */}
            <div
              onClick={() => setCardFlipped(!cardFlipped)}
              className="relative w-full h-[220px] rounded-3xl cursor-pointer shadow-xl select-none transition-all duration-500 [transform-style:preserve-3d]"
              style={{ transform: cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
            >
              {/* Card FRONT */}
              <div className="absolute inset-0 h-full w-full rounded-3xl p-6 bg-gradient-to-br from-psg-blue to-dark-navy border border-white/20 text-white flex flex-col justify-between [backface-visibility:hidden]">
                {/* ID Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-black tracking-wider text-base text-gold">PSGCAS</h3>
                    <span className="text-[8px] uppercase tracking-widest text-gray-300 font-medium block">Autonomous Institution</span>
                  </div>
                  <GraduationCap className="h-8 w-8 text-gold stroke-[1.5]" />
                </div>

                {/* ID Body */}
                <div className="flex gap-4 items-center">
                  <div className="h-16 w-16 rounded-xl bg-white/10 flex items-center justify-center border border-white/25 shrink-0 text-white font-bold text-xl uppercase font-mono">
                    {user.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-sm tracking-wide">{user.name}</h4>
                    <div className="text-[10px] font-bold text-gold font-mono">{profile.rollNo}</div>
                    <div className="text-[9px] text-gray-300 font-semibold">{profile.department}</div>
                  </div>
                </div>

                {/* ID Footer */}
                <div className="flex justify-between items-end border-t border-white/10 pt-2 text-[8px] uppercase text-gray-400 font-bold tracking-widest">
                  <span>Valid: 2022 - 2025</span>
                  <span className="text-gold font-mono">LIBRARY ID ACTIVE</span>
                </div>
              </div>

              {/* Card BACK */}
              <div className="absolute inset-0 h-full w-full rounded-3xl p-6 bg-gradient-to-br from-dark-navy to-black border border-white/10 text-white flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Emergency Info & QR Check</span>
                  <QrCode className="h-7 w-7 text-white" />
                </div>

                <div className="space-y-2 text-[10px] text-gray-300 leading-normal font-semibold">
                  <div><span className="text-gold font-bold">Blood Group:</span> O+ Positive</div>
                  <div><span className="text-gold font-bold">Hostel:</span> Block B, Room 304</div>
                  <div><span className="text-gold font-bold">Guardian Mob:</span> +91 98765 43210</div>
                  <div><span className="text-gold font-bold">Emergency Call:</span> +91 422 4397701</div>
                </div>

                {/* Simulated barcode */}
                <div className="flex flex-col items-center border-t border-white/10 pt-2 gap-1">
                  <div className="h-6 w-full bg-[repeating-linear-gradient(90deg,white,white_2px,transparent_2px,transparent_6px)] opacity-85" />
                  <span className="text-[8px] tracking-[6px] text-gray-400 font-mono">22BIT042L</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats: Attendance Ring & GPA */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-center flex flex-col items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-dark-navy/40">Attendance</span>
              
              {/* Radial Circle */}
              <div className="relative h-24 w-24 flex items-center justify-center my-2">
                <svg className="h-full w-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#f3f4f6" strokeWidth="3" />
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="none"
                    stroke="#003E7E"
                    strokeWidth="3"
                    strokeDasharray="100"
                    strokeDashoffset={100 - profile.attendancePercent}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute font-black text-sm text-psg-blue font-mono">
                  {profile.attendancePercent}%
                </div>
              </div>
              
              <span className="inline-flex rounded-full bg-green-50 px-2 py-0.5 text-[9px] font-bold text-green-700">
                Regular Status
              </span>
            </div>

            <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-center flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-dark-navy/40">Current CGPA</span>
              
              <div className="my-4 space-y-1">
                <div className="text-4xl font-black text-psg-blue count-up-font">{profile.cgpa}</div>
                <div className="text-[10px] text-dark-navy/50 font-bold uppercase tracking-wider">Out of 10.00</div>
              </div>

              <div className="text-[10px] text-psg-blue bg-psg-blue/5 border border-psg-blue/10 py-1 rounded-lg font-bold">
                1st Class with Distinction
              </div>
            </div>
          </div>

          {/* Academic Logins details */}
          <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-3">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="h-4.5 w-4.5 text-gold" />
              <span>Library Access</span>
            </h3>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-dark-navy/60">Library card status:</span>
              <span className="text-green-600 font-bold uppercase">{profile.libraryAccessStatus}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-dark-navy/60">Books Currently Issued:</span>
              <span className="text-dark-navy font-bold font-mono">2 / 4 Limits</span>
            </div>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-dark-navy/60">Overdue Fines:</span>
              <span className="text-red-500 font-bold font-mono">₹ 0.00</span>
            </div>
          </div>

          {/* Fees status */}
          <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-3">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5">
              <CreditCard className="h-4.5 w-4.5 text-gold" />
              <span>Fee Details</span>
            </h3>
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-psg-blue h-full rounded-full"
                style={{ width: `${(profile.feePaid / profile.feeTotal) * 100}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-dark-navy/60">Fees Paid:</span>
              <span className="text-dark-navy font-bold font-mono">₹ {profile.feePaid.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-dark-navy/60">Total Tuition:</span>
              <span className="text-dark-navy font-bold font-mono">₹ {profile.feeTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Middle and Right: ERP Marks & Timetable & AI Career advisor */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Timetable and Grades tabs */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
              <Calendar className="h-5 w-5 text-gold" />
              <h3 className="font-extrabold text-lg text-psg-blue">Weekly Timetable Schedule</h3>
            </div>
            <div className="grid grid-cols-5 gap-2 overflow-x-auto min-w-[500px]">
              {profile.timetable.map((t, idx) => (
                <div key={idx} className="bg-neutral-bg rounded-2xl p-4 space-y-3 border border-gray-200/40 text-center">
                  <span className="block text-[11px] font-black text-gold uppercase font-mono">{t.day.slice(0, 3)}</span>
                  <div className="space-y-1.5">
                    {t.periods.map((p, i) => (
                      <div
                        key={i}
                        className={`text-[10px] font-bold py-1.5 rounded-xl border ${
                          p === 'Free' || p === 'Library' || p === 'Sports'
                            ? 'bg-gray-50 border-gray-200 text-gray-400'
                            : 'bg-psg-blue/5 border-psg-blue/15 text-psg-blue'
                        }`}
                      >
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Grades Card */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
              <TrendingUp className="h-5 w-5 text-gold" />
              <h3 className="font-extrabold text-lg text-psg-blue">Internal Assessment Marks Report</h3>
            </div>
            <div className="space-y-3">
              {profile.internalMarks.map((mark, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 py-2 border-b border-gray-50 last:border-none">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-black text-gold font-mono uppercase">{mark.courseCode}</span>
                    <h4 className="text-sm font-bold text-dark-navy leading-snug">{mark.courseName}</h4>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
                    <div className="w-[120px] bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-psg-blue h-full rounded-full"
                        style={{ width: `${(mark.internalMarks / mark.maxMarks) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-psg-blue font-mono whitespace-nowrap">
                      {mark.internalMarks} / {mark.maxMarks}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Career Recommendation Engine */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100 justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-gold animate-pulse" />
                <h3 className="font-extrabold text-lg text-psg-blue">AI Career Recommendation Engine</h3>
              </div>
              <span className="rounded bg-gold/15 px-2 py-0.5 text-[9px] font-bold text-psg-blue uppercase tracking-widest">
                Powered by Gemini
              </span>
            </div>

            <p className="text-xs text-dark-navy/60 leading-relaxed font-semibold">
              Input your primary professional interests. Our engine will cross-analyze your academic department ({profile.department}) and GPA ({profile.cgpa}) to recommend career tracks, professional certifications, and targeted internships.
            </p>

            {/* Interest Inputs Tags */}
            <form onSubmit={handleAddInterest} className="flex gap-2">
              <input
                type="text"
                placeholder="Type and add interest (e.g. Artificial Intelligence, Marketing, Auditing)..."
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                className="flex-grow text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
              />
              <button
                type="submit"
                className="bg-psg-blue text-white hover:bg-royal-blue text-xs font-bold px-4 py-2.5 rounded-xl transition-colors shrink-0"
              >
                Add Tag
              </button>
            </form>

            <div className="flex flex-wrap gap-2">
              {interests.map((item, idx) => (
                <span
                  key={idx}
                  onClick={() => removeInterest(item)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-psg-blue/5 border border-psg-blue/10 px-3 py-1 text-xs font-bold text-psg-blue cursor-pointer hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-colors"
                  title="Click to remove"
                >
                  {item}
                  <span className="text-[10px]">×</span>
                </span>
              ))}
            </div>

            <button
              onClick={generateRecommendations}
              disabled={interests.length === 0 || aiLoading}
              className="w-full rounded-xl bg-gold py-3.5 text-center text-sm font-bold text-dark-navy hover:bg-yellow-500 disabled:opacity-50 transition-colors shadow-md shadow-gold/20 flex items-center justify-center gap-2"
            >
              {aiLoading ? (
                <>
                  <span className="h-4 w-4 border-2 border-dark-navy border-t-transparent rounded-full animate-spin" />
                  Generating Custom Report...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Analyze Career Options
                </>
              )}
            </button>

            {/* Recommendations Report Panel */}
            {careerTips && (
              <div className="border-t border-gray-100 pt-6 space-y-6 animate-float">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Career paths */}
                  <div className="bg-neutral-bg rounded-2xl p-5 border border-gray-200/40">
                    <h4 className="text-xs font-bold uppercase text-psg-blue tracking-wider mb-3">Suitable Career Paths</h4>
                    <ul className="space-y-2">
                      {careerTips.paths.map((p: string, i: number) => (
                        <li key={i} className="text-xs text-dark-navy/85 font-semibold flex items-center gap-2">
                          <span className="h-1.5 w-1.5 bg-gold rounded-full" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Certifications */}
                  <div className="bg-neutral-bg rounded-2xl p-5 border border-gray-200/40">
                    <h4 className="text-xs font-bold uppercase text-psg-blue tracking-wider mb-3">Valued Certifications</h4>
                    <ul className="space-y-2">
                      {careerTips.certifications.map((c: string, i: number) => (
                        <li key={i} className="text-xs text-dark-navy/85 font-semibold flex items-center gap-2">
                          <BookOpen className="h-3.5 w-3.5 text-gold shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Internships */}
                  <div className="bg-neutral-bg rounded-2xl p-5 border border-gray-200/40">
                    <h4 className="text-xs font-bold uppercase text-psg-blue tracking-wider mb-3">Recommended Internships</h4>
                    <ul className="space-y-2">
                      {careerTips.internships.map((int: string, i: number) => (
                        <li key={i} className="text-xs text-dark-navy/85 font-semibold flex items-center gap-2">
                          <ChevronRight className="h-3.5 w-3.5 text-gold shrink-0" />
                          {int}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prep Tips */}
                  <div className="bg-neutral-bg rounded-2xl p-5 border border-gray-200/40">
                    <h4 className="text-xs font-bold uppercase text-psg-blue tracking-wider mb-3">Placement Prep Tips</h4>
                    <ul className="space-y-2">
                      {careerTips.preparationTips.map((tip: string, i: number) => (
                        <li key={i} className="text-xs text-dark-navy/85 font-semibold flex items-start gap-1.5">
                          <span className="text-gold shrink-0 mt-0.5">✓</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

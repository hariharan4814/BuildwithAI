'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Calendar, BookOpen, Award, ArrowRight, TrendingUp, Compass, AwardIcon } from 'lucide-react';
import db, { NoticeEvent } from '../services/db';

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [notices, setNotices] = useState<NoticeEvent[]>([]);
  const [stats, setStats] = useState({
    programs: 0,
    students: 0,
    faculty: 0,
    recruiters: 0,
    years: 0,
    ranking: 100
  });

  // Pull dynamic announcements
  useEffect(() => {
    setNotices(db.getNotices().slice(0, 3)); // show top 3 announcements
    
    // Animate stats counter
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        programs: Math.floor((75 / steps) * step),
        students: Math.floor((15000 / steps) * step),
        faculty: Math.floor((600 / steps) * step),
        recruiters: Math.floor((1000 / steps) * step),
        years: Math.floor((79 / steps) * step),
        ranking: Math.max(10, Math.floor(100 - ((90 / steps) * step)))
      });

      if (step >= steps) {
        clearInterval(timer);
        // set final precise stats
        setStats({
          programs: 75,
          students: 15000,
          faculty: 600,
          recruiters: 1000,
          years: 79,
          ranking: 10
        });
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const academicPrograms = [
    { title: 'B.Sc. Artificial Intelligence & Machine Learning', dept: 'Science', duration: '3 Years', eligibility: '12th Standard with Mathematics', careers: 'AI Engineer, Data Scientist, ML Analyst' },
    { title: 'B.Sc. Data Science', dept: 'Science', duration: '3 Years', eligibility: '12th Standard with Mathematics/Computer Science', careers: 'Data Analyst, Business Analyst, Data Engineer' },
    { title: 'B.Com. Professional Accounting', dept: 'Commerce', duration: '3 Years', eligibility: '12th Standard with Accountancy/Commerce', careers: 'Chartered Accountant, Financial Consultant' },
    { title: 'B.Sc. Computer Science', dept: 'Computer Science', duration: '3 Years', eligibility: '12th Standard with Computer Science/Maths', careers: 'Software Developer, Systems Engineer' },
    { title: 'B.Sc. Psychology', dept: 'Psychology', duration: '3 Years', eligibility: '12th Standard (Any stream)', careers: 'Clinical Counselor, HR Recruiter, Counselor' },
    { title: 'B.A. Media & Communication', dept: 'Arts', duration: '3 Years', eligibility: '12th Standard (Any stream)', careers: 'Journalist, Digital Marketer, Media Planner' },
    { title: 'M.B.A. (Master of Business Administration)', dept: 'Management', duration: '2 Years', eligibility: 'Any Undergraduate Degree with 50% marks', careers: 'Business Manager, Marketing Consultant, Product Lead' },
    { title: 'M.Sc. Biotechnology', dept: 'Science', duration: '2 Years', eligibility: 'B.Sc in Biotech/Biology streams', careers: 'Research Scientist, Lab Technician, Biotech Consultant' }
  ];

  const filteredPrograms = activeFilter === 'ALL'
    ? academicPrograms
    : academicPrograms.filter(p => p.dept.toUpperCase() === activeFilter.toUpperCase() || (activeFilter === 'COMP_DS' && (p.dept === 'Computer Science' || p.dept === 'Science' && p.title.includes('Data'))));

  const timelineMilestones = [
    { year: '1947', title: 'Founding Year', desc: 'PSG College of Arts and Science established under PSG Sons & Charities trust.' },
    { year: '1978', title: 'Autonomous Status', desc: 'Granted autonomous designation by UGC, one of the first in Tamil Nadu.' },
    { year: '2004', title: 'ISO Certifications', desc: 'Recognized for top quality management systems, obtaining ISO status.' },
    { year: '2019', title: 'NAAC A++', desc: 'Awarded highest grade A++ in the 4th cycle accreditation by NAAC.' },
    { year: '2025', title: 'Top 10 NIRF', desc: 'Ranked in the top 10 Arts and Science Colleges in India by Ministry of Education.' }
  ];

  const recruiterLogos = [
    { name: 'TCS', class: 'bg-blue-600 text-white font-black' },
    { name: 'Infosys', class: 'bg-sky-600 text-white font-bold' },
    { name: 'Wipro', class: 'bg-indigo-600 text-white font-bold' },
    { name: 'Cognizant', class: 'bg-teal-700 text-white font-bold' },
    { name: 'Accenture', class: 'bg-purple-700 text-white font-bold' },
    { name: 'Capgemini', class: 'bg-cyan-600 text-white font-bold' },
    { name: 'Zoho', class: 'bg-red-500 text-white font-extrabold' },
    { name: 'HCL', class: 'bg-blue-800 text-white font-bold' }
  ];

  return (
    <div className="w-full flex flex-col bg-neutral-bg">
      {/* 1. Hero Section */}
      <section className="relative h-[85vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Drone Picture */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/campus_hero.png"
            alt="PSG College Campus"
            fill
            priority
            className="object-cover brightness-[0.4] scale-105 transition-transform duration-1000"
          />
          {/* Blue Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-psg-blue/60 to-dark-navy/80 mix-blend-multiply" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white space-y-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 px-4 py-1.5 text-xs sm:text-sm font-bold text-gold border border-gold/30 animate-pulse">
            <Sparkles className="h-4 w-4" />
            <span>Empowering Excellence Since 1947</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            Shaping Future Leaders Through <span className="text-gold">Knowledge & Innovation</span>
          </h1>

          <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto font-medium">
            One of India&apos;s Premier Autonomous Institutions. Providing an ecosystem of academic rigor, research brilliance, and global placement options.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/admissions"
              className="w-full sm:w-auto rounded-xl bg-gold px-8 py-3.5 text-base font-bold text-dark-navy hover:bg-yellow-500 transition-all shadow-lg glow-accent"
            >
              Apply Now
            </Link>
            <a
              href="#programs"
              className="w-full sm:w-auto rounded-xl bg-white/10 px-8 py-3.5 text-base font-bold text-white border border-white/20 hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              Explore Programs
            </a>
            <Link
              href="/tour"
              className="w-full sm:w-auto rounded-xl bg-transparent px-8 py-3.5 text-base font-bold text-gold hover:text-white border border-gold hover:border-white transition-all"
            >
              Virtual Campus Tour
            </Link>
          </div>
        </div>

        {/* Diagonal Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-neutral-bg clip-path-wave" />
      </section>

      {/* 2. Dynamic Counters */}
      <section className="relative z-20 -mt-12 max-w-6xl mx-auto w-full px-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 bg-white/95 backdrop-blur-md border border-gray-100 rounded-3xl p-6 shadow-xl">
          <div className="text-center p-3 border-r border-gray-100 last:border-none">
            <div className="text-2xl sm:text-3xl font-extrabold text-psg-blue count-up-font">{stats.programs}+</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-dark-navy/60 mt-1">Academic Programs</div>
          </div>
          <div className="text-center p-3 border-r border-gray-100 last:border-none">
            <div className="text-2xl sm:text-3xl font-extrabold text-psg-blue count-up-font">{stats.students.toLocaleString()}+</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-dark-navy/60 mt-1">Active Students</div>
          </div>
          <div className="text-center p-3 border-r border-gray-100 last:border-none">
            <div className="text-2xl sm:text-3xl font-extrabold text-psg-blue count-up-font">{stats.faculty}+</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-dark-navy/60 mt-1">Faculty Experts</div>
          </div>
          <div className="text-center p-3 border-r border-gray-100 last:border-none">
            <div className="text-2xl sm:text-3xl font-extrabold text-psg-blue count-up-font">{stats.recruiters}+</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-dark-navy/60 mt-1">Hiring Partners</div>
          </div>
          <div className="text-center p-3 border-r border-gray-100 last:border-none">
            <div className="text-2xl sm:text-3xl font-extrabold text-psg-blue count-up-font">{stats.years}+</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-dark-navy/60 mt-1">Years Legacy</div>
          </div>
          <div className="text-center p-3 last:border-none">
            <div className="text-2xl sm:text-3xl font-extrabold text-gold count-up-font">Top {stats.ranking}</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-dark-navy/60 mt-1">NIRF India Rank</div>
          </div>
        </div>
      </section>

      {/* 3. Rankings & Accreditations (Accreditation cards + interactive timeline) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-16">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-psg-blue tracking-tight">Accreditations & Historical Milestones</h2>
          <p className="text-dark-navy/60 font-semibold text-sm max-w-xl mx-auto">PSG College holds highest tiers of awards and historical academic excellence designations in India.</p>
        </div>

        {/* Accreditations Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-gold shadow-md flex items-start gap-4">
            <Award className="h-10 w-10 text-psg-blue shrink-0" />
            <div>
              <h4 className="font-bold text-dark-navy text-lg">NAAC A++ Grade</h4>
              <p className="text-xs text-dark-navy/70 leading-relaxed mt-1">Highest tier of assessment with CGPA of 3.62/4.0 during the 4th cycle evaluation.</p>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-gold shadow-md flex items-start gap-4">
            <BookOpen className="h-10 w-10 text-psg-blue shrink-0" />
            <div>
              <h4 className="font-bold text-dark-navy text-lg">Autonomous Legacy</h4>
              <p className="text-xs text-dark-navy/70 leading-relaxed mt-1">One of the first select institutions in India granted academic syllabus freedom since 1978.</p>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-gold shadow-md flex items-start gap-4">
            <TrendingUp className="h-10 w-10 text-psg-blue shrink-0" />
            <div>
              <h4 className="font-bold text-dark-navy text-lg">Research Grant Center</h4>
              <p className="text-xs text-dark-navy/70 leading-relaxed mt-1">Millions in funding from UGC, DST-FIST, DBT, and industry sponsors.</p>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-gold shadow-md flex items-start gap-4">
            <Compass className="h-10 w-10 text-psg-blue shrink-0" />
            <div>
              <h4 className="font-bold text-dark-navy text-lg">UGC Recognition</h4>
              <p className="text-xs text-dark-navy/70 leading-relaxed mt-1">Fully recognized under Section 2(f) & 12(B) of the UGC Act with national grants eligibility.</p>
            </div>
          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="bg-white/80 border border-gray-100 rounded-3xl p-8 shadow-lg">
          <h3 className="text-lg font-bold text-psg-blue mb-8 text-center uppercase tracking-wider flex items-center justify-center gap-2">
            <Calendar className="h-5 w-5 text-gold" />
            <span>Interactive Timeline</span>
          </h3>
          <div className="relative border-t-2 border-psg-blue/15 pt-8 flex flex-col md:flex-row gap-6 md:justify-between items-start">
            {timelineMilestones.map((item, idx) => (
              <div key={idx} className="relative md:w-1/5 space-y-2 group">
                {/* Timeline knot */}
                <div className="hidden md:block absolute top-[-41px] left-0 h-4 w-4 rounded-full border-2 border-gold bg-psg-blue transition-transform duration-300 group-hover:scale-125 group-hover:bg-gold" />
                <span className="text-xs font-black text-gold font-mono">{item.year}</span>
                <h4 className="font-bold text-dark-navy text-base">{item.title}</h4>
                <p className="text-xs text-dark-navy/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Programs Offered Section */}
      <section id="programs" className="py-20 bg-neutral-bg border-t border-b border-gray-100 w-full scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-psg-blue tracking-tight">Filterable Program Catalogue</h2>
              <p className="text-dark-navy/60 font-semibold text-sm">Find your path from over 75 courses across multiple departments.</p>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {['ALL', 'SCIENCE', 'COMMERCE', 'COMPUTER SCIENCE', 'ARTS'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                    activeFilter === filter
                      ? 'bg-psg-blue text-white shadow-md'
                      : 'bg-white text-dark-navy/80 hover:bg-gray-50 border border-gray-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Program Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredPrograms.map((course, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col p-6 hover:-translate-y-1">
                <span className="self-start rounded bg-gold/15 px-2.5 py-1 text-[10px] font-bold text-psg-blue uppercase tracking-wider mb-4">
                  {course.dept}
                </span>
                <h4 className="text-base font-bold text-dark-navy leading-snug flex-grow mb-3">
                  {course.title}
                </h4>
                
                <div className="space-y-2 text-xs text-dark-navy/70 border-t border-gray-50 pt-4 mb-4">
                  <div><span className="font-bold text-dark-navy">Duration:</span> {course.duration}</div>
                  <div><span className="font-bold text-dark-navy">Eligibility:</span> {course.eligibility}</div>
                  <div><span className="font-bold text-dark-navy">Opportunities:</span> {course.careers}</div>
                </div>

                <Link
                  href={`/admissions?course=${encodeURIComponent(course.title)}`}
                  className="mt-auto w-full rounded-xl bg-psg-blue/5 py-2.5 text-center text-xs font-bold text-psg-blue border border-psg-blue/10 hover:bg-psg-blue hover:text-white hover:border-psg-blue transition-all"
                >
                  Apply Online
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Industry Connect (Logo wall + stats) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-psg-blue tracking-tight">Industry Connect & Placements</h2>
          <p className="text-dark-navy/60 font-semibold text-sm max-w-md mx-auto">PSGCAS graduates are recruited by global top-tier companies at high package offerings.</p>
        </div>

        {/* Recruiters Logos Wall */}
        <div className="grid grid-cols-2 sm:grid-cols-8 gap-4">
          {recruiterLogos.map((logo, index) => (
            <div
              key={index}
              className={`h-16 rounded-2xl flex items-center justify-center text-sm shadow-sm border border-gray-100 hover:scale-105 transition-transform cursor-default ${logo.class}`}
            >
              {logo.name}
            </div>
          ))}
        </div>

        {/* Placement statistics cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white/70 border border-gray-100 rounded-3xl p-8 shadow-md">
          <div className="text-center p-4 border-r border-gray-100 last:border-none">
            <div className="text-5xl font-black text-psg-blue">24.0 <span className="text-xl text-gold">LPA</span></div>
            <div className="text-xs font-bold uppercase tracking-wider text-dark-navy/50 mt-2">Highest Package Offered</div>
            <p className="text-[11px] text-gray-400 mt-1">Secured in Computer Science by Goldman Sachs</p>
          </div>
          <div className="text-center p-4 border-r border-gray-100 last:border-none">
            <div className="text-5xl font-black text-psg-blue">4.8 <span className="text-xl text-gold">LPA</span></div>
            <div className="text-xs font-bold uppercase tracking-wider text-dark-navy/50 mt-2">Average Annual Package</div>
            <p className="text-[11px] text-gray-400 mt-1">Across all undergraduate streams</p>
          </div>
          <div className="text-center p-4 last:border-none">
            <div className="text-5xl font-black text-gold">94.2%</div>
            <div className="text-xs font-bold uppercase tracking-wider text-dark-navy/50 mt-2">Overall Placement Rate</div>
            <p className="text-[11px] text-gray-400 mt-1">Registered students placing in 2025 batch</p>
          </div>
        </div>
      </section>

      {/* 6. Campus Life (Video reels, clubs, entrepreneurship, sports grid) */}
      <section className="py-20 bg-dark-navy text-white w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-gold">Beyond the Classroom</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Vibrant Campus Life</h2>
            <p className="text-gray-300 font-semibold text-sm max-w-xl mx-auto">Providing a nurturing landscape for sports, culture, innovation and leadership development.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel-dark p-8 rounded-3xl flex flex-col justify-between h-[300px]">
              <div>
                <span className="text-gold font-bold text-xs uppercase tracking-widest">Innovation Labs</span>
                <h4 className="text-xl font-bold mt-2">PSG Tech-Incubator & E-Cell</h4>
                <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                  Funding for student startups, mentoring from alumni entrepreneurs, and workspace tools to build and launch prototypes.
                </p>
              </div>
              <Link href="/tour" className="text-gold text-xs font-bold flex items-center gap-1 hover:underline mt-4">
                Explore Innovation Hubs <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="glass-panel-dark p-8 rounded-3xl flex flex-col justify-between h-[300px]">
              <div>
                <span className="text-gold font-bold text-xs uppercase tracking-widest">Sports Achievements</span>
                <h4 className="text-xl font-bold mt-2">Championship Athletics</h4>
                <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                  Excellent sporting grounds, synthetic track, basketball arenas, and dedicated coaching staff creating university champions.
                </p>
              </div>
              <span className="text-xs text-gray-400">12+ State Trophy Wins In 2025</span>
            </div>

            <div className="glass-panel-dark p-8 rounded-3xl flex flex-col justify-between h-[300px]">
              <div>
                <span className="text-gold font-bold text-xs uppercase tracking-widest">Cultural Clubs</span>
                <h4 className="text-xl font-bold mt-2">Cascadence Annual Festival</h4>
                <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                  25+ active student-run clubs covering literature, drama, photography, robotics, coding, fine arts, and musical bands.
                </p>
              </div>
              <span className="text-xs text-gray-400">Join Clubs at Student ERP Dashboard</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Student Success Stories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-psg-blue tracking-tight">Success Stories</h2>
          <p className="text-dark-navy/60 font-semibold text-sm max-w-md mx-auto">Meet the innovators, leaders, and researchers shaping industries globally.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between">
            <p className="text-xs italic text-dark-navy/80 leading-relaxed mb-6">
              &quot;The guidance from faculty and placement cell at PSGCAS enabled me to land a role at Goldman Sachs with 22 LPA package. The technical labs here are at par with top tier engineering institutes.&quot;
            </p>
            <div>
              <div className="font-bold text-sm text-dark-navy">Karthikeyan Srinivasan</div>
              <div className="text-[11px] text-gold font-bold uppercase tracking-wider">Software Engineer, Goldman Sachs (Alumni 2025)</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between">
            <p className="text-xs italic text-dark-navy/80 leading-relaxed mb-6">
              &quot;PSGCAS E-Cell funded my prototype and introduced me to angel investors. Today, my agri-tech startup has registered over 100 farmers and is scaling across Tamil Nadu. Highly grateful!&quot;
            </p>
            <div>
              <div className="font-bold text-sm text-dark-navy">Meera Jasmine</div>
              <div className="text-[11px] text-gold font-bold uppercase tracking-wider">Founder, Agrogreen Solutions (B.Sc Tech Alumni)</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between">
            <p className="text-xs italic text-dark-navy/80 leading-relaxed mb-6">
              &quot;Co-authoring two research papers on OCR systems and presenting at international symposiums during my final year was highly rewarding. PSGCAS offers top-class research opportunities.&quot;
            </p>
            <div>
              <div className="font-bold text-sm text-dark-navy">Adithya Kumar</div>
              <div className="text-[11px] text-gold font-bold uppercase tracking-wider">Research Scholar (Currently at NUS Singapore)</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Live Announcements Bulletin (Dynamic notices update board) */}
      <section className="py-12 bg-white/70 border-t border-gray-100 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
            <h3 className="font-bold text-lg text-psg-blue flex items-center gap-1.5 uppercase tracking-wider">
              <Calendar className="h-4 w-4 text-gold" />
              <span>Live Notices & Event Bulletin</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {notices.map((notice) => (
              <div key={notice.id} className="bg-neutral-bg border border-gray-200/60 rounded-2xl p-5 space-y-3">
                <div className="flex justify-between items-center text-[10px] font-black tracking-widest text-gold uppercase font-mono">
                  <span>{notice.type}</span>
                  <span>{new Date(notice.date).toLocaleDateString()}</span>
                </div>
                <h4 className="font-bold text-sm text-dark-navy leading-snug">{notice.title}</h4>
                <p className="text-xs text-dark-navy/60 leading-relaxed line-clamp-3">{notice.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

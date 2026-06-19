'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, Award, FileText, Landmark, FileCheck, Compass, Send, CheckCircle } from 'lucide-react';
import db, { ResearchPaper } from '../../services/db';

export default function ResearchPage() {
  const [papers, setPapers] = useState<ResearchPaper[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'PAPER' | 'PATENT' | 'PROJECT' | 'GRANT'>('ALL');
  
  // Collaboration form states
  const [collabTitle, setCollabTitle] = useState('');
  const [collabDept, setCollabDept] = useState('Information Technology');
  const [collabDesc, setCollabDesc] = useState('');
  const [proposalSuccess, setProposalSuccess] = useState('');

  useEffect(() => {
    // Fetch only approved papers for public catalog
    setPapers(db.getResearchPapers().filter(r => r.status === 'APPROVED'));
  }, []);

  const handleCollabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabTitle || !collabDesc) return;

    // Simulate logging notification to database and giving feedback
    db.logNotification({
      recipient: 'Research Dean Office',
      message: `New Inter-Departmental proposal submitted: "${collabTitle}" from Dept of ${collabDept}`,
      channel: 'PUSH'
    });

    setProposalSuccess('Your research proposal has been successfully dispatched to the Dean of Research Board. Review status will update on Faculty portal.');
    setCollabTitle('');
    setCollabDesc('');
    setTimeout(() => setProposalSuccess(''), 5000);
  };

  const filteredPapers = filter === 'ALL'
    ? papers
    : papers.filter(p => p.type === filter);

  // Compute metrics
  const totalPapers = papers.filter(p => p.type === 'PAPER').length;
  const totalPatents = papers.filter(p => p.type === 'PATENT').length;
  const totalGrants = papers.reduce((sum, p) => sum + p.grantAmount, 0);

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8 bg-neutral-bg">
      {/* Header Board */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
        <div>
          <span className="text-xs font-bold text-gold uppercase tracking-wider font-mono">Academic Excellence Hub</span>
          <h1 className="text-3xl font-extrabold text-psg-blue mt-1">Research & Innovation Portal</h1>
          <p className="text-xs text-dark-navy/60 font-medium">Tracking patents, peer-reviewed journals, and dynamic academic sponsorships.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Total Papers</span>
            <span className="text-xl font-bold text-psg-blue font-mono">{totalPapers}</span>
          </div>
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Patents Published</span>
            <span className="text-xl font-bold text-psg-blue font-mono">{totalPatents}</span>
          </div>
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Grants Received</span>
            <span className="text-xl font-bold text-gold font-mono">₹ {(totalGrants / 100000).toFixed(1)}L</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left is Publications catalog, Right is Proposal submissions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: publications list */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-base text-psg-blue uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="h-5 w-5 text-gold" />
                <span>Academic Registry Catalog</span>
              </h3>
              
              {/* Filter Tabs */}
              <div className="flex gap-1.5 flex-wrap">
                {['ALL', 'PAPER', 'PATENT', 'PROJECT'].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item as any)}
                    className={`rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase transition-colors ${
                      filter === item
                        ? 'bg-psg-blue text-white shadow-sm'
                        : 'bg-neutral-bg text-dark-navy/80 hover:bg-gray-100 border border-gray-200/50'
                    }`}
                  >
                    {item}s
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {filteredPapers.map((paper) => (
                <div key={paper.id} className="bg-neutral-bg border border-gray-200/50 rounded-2xl p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="rounded bg-gold/15 px-2 py-0.5 text-[9px] font-bold text-psg-blue uppercase tracking-widest font-mono">
                      {paper.type}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold font-mono">Citations: {paper.citations}</span>
                  </div>

                  <h4 className="font-extrabold text-sm text-dark-navy leading-snug">{paper.title}</h4>
                  
                  <div className="text-[11px] text-dark-navy/70 font-semibold">{paper.authors}</div>
                  
                  <div className="flex justify-between items-end text-[10px] text-gray-400 font-bold">
                    <span>Journal: {paper.journal} • Year {paper.publicationYear}</span>
                    {paper.grantAmount > 0 && (
                      <span className="text-psg-blue bg-psg-blue/5 border border-psg-blue/10 px-2 py-0.5 rounded text-[9px] font-bold">
                        Grant: ₹{paper.grantAmount.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {filteredPapers.length === 0 && (
                <div className="text-center text-xs text-gray-400 py-12">
                  No publication records matched the filter selection.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Apply for inter-department collaboration proposals */}
        <div className="space-y-6">
          
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              <Compass className="h-4.5 w-4.5 text-gold" />
              <span>Inter-Dept Collaboration</span>
            </h3>
            
            <p className="text-xs text-dark-navy/60 leading-relaxed font-semibold">
              Faculty members and postgraduate scholars can submit joint research proposals here. The Dean of Research will route approvals to collaborating chairs.
            </p>

            {proposalSuccess && (
              <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-lg flex items-center gap-2 text-green-700 text-xs font-semibold leading-normal">
                <CheckCircle className="h-4 w-4 shrink-0" />
                <span>{proposalSuccess}</span>
              </div>
            )}

            <form onSubmit={handleCollabSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-dark-navy/55 uppercase mb-1">Proposal Title</label>
                <input
                  type="text"
                  required
                  value={collabTitle}
                  onChange={(e) => setCollabTitle(e.target.value)}
                  placeholder="e.g. AI-driven Smart Grid Load Balancing"
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-dark-navy/55 uppercase mb-1">Collaborating Target Department</label>
                <select
                  value={collabDept}
                  onChange={(e) => setCollabDept(e.target.value)}
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-semibold"
                >
                  <option value="Information Technology">Information Technology</option>
                  <option value="Biotechnology">Biotechnology</option>
                  <option value="Psychology">Psychology</option>
                  <option value="Commerce">Commerce & Accounting</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-dark-navy/55 uppercase mb-1">Brief Abstract / Objectives</label>
                <textarea
                  required
                  rows={4}
                  value={collabDesc}
                  onChange={(e) => setCollabDesc(e.target.value)}
                  placeholder="Summarize the core hypothesis, required lab tools, and project milestones..."
                  className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-psg-blue py-3 font-bold text-white hover:bg-royal-blue transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-psg-blue/15"
              >
                <Send className="h-4 w-4" />
                Submit Research Proposal
              </button>
            </form>
          </div>

          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-3">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              <Landmark className="h-4.5 w-4.5 text-gold" />
              <span>Sponsor Support</span>
            </h3>
            <p className="text-xs text-dark-navy/60 leading-relaxed font-semibold">
              PSGCAS accommodates research collaborations with organizations like:
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-dark-navy/80 font-bold">
              <div className="bg-neutral-bg border border-gray-200/50 px-2 py-1.5 rounded-lg text-center">DST - India</div>
              <div className="bg-neutral-bg border border-gray-200/50 px-2 py-1.5 rounded-lg text-center">DBT Star Scheme</div>
              <div className="bg-neutral-bg border border-gray-200/50 px-2 py-1.5 rounded-lg text-center">UGC Major Grants</div>
              <div className="bg-neutral-bg border border-gray-200/50 px-2 py-1.5 rounded-lg text-center">CSIR New Delhi</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

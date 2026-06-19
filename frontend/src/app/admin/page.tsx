'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, BarChart3, GraduationCap, Briefcase, FileClock, Send, Trash2, Plus, Users, Sparkles, Bell, CheckCircle } from 'lucide-react';
import db, { Application, PlacementDrive, NoticeEvent, NotificationLog } from '../../services/db';

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'admissions' | 'placements' | 'cms' | 'notifications'>('admissions');
  const router = useRouter();

  // Load DB lists
  const [applications, setApplications] = useState<Application[]>([]);
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [notices, setNotices] = useState<NoticeEvent[]>([]);
  const [notificationLogs, setNotificationLogs] = useState<NotificationLog[]>([]);

  // Placement Form States
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [packageLPA, setPackageLPA] = useState('');
  const [driveDate, setDriveDate] = useState('');
  const [eligibility, setEligibility] = useState('');
  const [jobDesc, setJobDesc] = useState('');

  // CMS Notice Form States
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeType, setNoticeType] = useState<NoticeEvent['type']>('NOTICE');

  // Notification form states
  const [notifyRecipient, setNotifyRecipient] = useState('All Students');
  const [notifyChannel, setNotifyChannel] = useState<NotificationLog['channel']>('PUSH');
  const [notifyMessage, setNotifyMessage] = useState('');

  const [alertSuccess, setAlertSuccess] = useState('');

  useEffect(() => {
    // Check auth
    const storedUser = localStorage.getItem('psgcas_logged_in_user');
    if (!storedUser) {
      router.push('/login');
      return;
    }

    const currUser = JSON.parse(storedUser);
    if (currUser.role !== 'ADMIN' && currUser.role !== 'SUPERADMIN') {
      router.push('/login');
      return;
    }

    setUser(currUser);
    loadAllData();
  }, [router]);

  const loadAllData = () => {
    setApplications(db.getApplications());
    setDrives(db.getPlacements());
    setNotices(db.getNotices());
    setNotificationLogs(db.getNotificationLogs());
  };

  // --- Admissions handlers ---
  const changeAppStatus = (id: string, status: Application['status']) => {
    db.updateApplicationStatus(id, status);
    setAlertSuccess(`Application status successfully modified to ${status}.`);
    loadAllData();
    setTimeout(() => setAlertSuccess(''), 3000);
  };

  // --- Placements handlers ---
  const handleAddPlacement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !jobTitle || !packageLPA || !driveDate) return;

    db.addPlacement({
      companyName,
      jobTitle,
      packageLPA: parseFloat(packageLPA),
      driveDate,
      eligibility: eligibility || 'CGPA > 6.0',
      description: jobDesc,
      active: true
    });

    setAlertSuccess(`New recruitment drive for ${companyName} registered.`);
    setCompanyName('');
    setJobTitle('');
    setPackageLPA('');
    setDriveDate('');
    setEligibility('');
    setJobDesc('');
    
    loadAllData();
    setTimeout(() => setAlertSuccess(''), 3000);
  };

  const handleDeletePlacement = (id: string) => {
    db.deletePlacement(id);
    setAlertSuccess('Placement drive listing deleted.');
    loadAllData();
    setTimeout(() => setAlertSuccess(''), 3000);
  };

  // --- CMS Notice handlers ---
  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle || !noticeContent) return;

    db.addNotice({
      title: noticeTitle,
      content: noticeContent,
      type: noticeType,
      date: new Date().toISOString().split('T')[0],
      isPublished: true
    });

    setAlertSuccess(`Announcement bulletin published dynamically.`);
    setNoticeTitle('');
    setNoticeContent('');
    
    loadAllData();
    setTimeout(() => setAlertSuccess(''), 3000);
  };

  const handleDeleteNotice = (id: string) => {
    db.deleteNotice(id);
    setAlertSuccess('Announcement bulletin listing deleted.');
    loadAllData();
    setTimeout(() => setAlertSuccess(''), 3000);
  };

  // --- Notifications Dispatcher ---
  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyMessage) return;

    db.logNotification({
      recipient: notifyRecipient,
      message: notifyMessage,
      channel: notifyChannel
    });

    setAlertSuccess(`Simulated SMS/WhatsApp/Push dispatched to: ${notifyRecipient}`);
    setNotifyMessage('');
    
    loadAllData();
    setTimeout(() => setAlertSuccess(''), 4000);
  };

  if (!user) {
    return (
      <div className="flex-grow flex items-center justify-center p-12 text-sm text-gray-400">
        Verifying Administrative Credentials...
      </div>
    );
  }

  // Aggregate counts
  const pendingCount = applications.filter(a => a.status === 'PENDING').length;
  const verifiedCount = applications.filter(a => a.status === 'VERIFIED').length;
  const selectedCount = applications.filter(a => a.status === 'SELECTED').length;

  return (
    <div className="flex-grow max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8 bg-neutral-bg">
      
      {/* Header Board */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-psg-blue text-gold flex items-center justify-center border border-psg-blue/15 shadow-sm">
            <ShieldCheck className="h-6 w-6 shrink-0" />
          </div>
          <div>
            <span className="text-xs font-bold text-gold uppercase tracking-wider font-mono">System Command Center</span>
            <h1 className="text-2xl font-extrabold text-psg-blue">{user.name}</h1>
            <p className="text-xs text-dark-navy/60 font-semibold">ERP Role: {user.role} (Autonomous Principal Office)</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Open Enrolls</span>
            <span className="text-xl font-bold text-psg-blue font-mono">{applications.length} Files</span>
          </div>
          <div className="bg-psg-blue/5 border border-psg-blue/10 rounded-2xl px-5 py-3 text-center">
            <span className="block text-[8px] uppercase font-bold text-dark-navy/40">Total Bulletins</span>
            <span className="text-xl font-bold text-psg-blue font-mono">{notices.length} Logs</span>
          </div>
        </div>
      </div>

      {alertSuccess && (
        <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-lg flex items-center gap-2 text-green-700 text-sm font-semibold animate-float">
          <CheckCircle className="h-5 w-5 shrink-0" />
          <span>{alertSuccess}</span>
        </div>
      )}

      {/* Admin Visual Metrics Chart */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric counts */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <h3 className="font-extrabold text-xs text-psg-blue uppercase tracking-widest flex items-center gap-1.5 pb-2 border-b border-gray-100">
            <Users className="h-4.5 w-4.5 text-gold" />
            <span>Campus Registration Totals</span>
          </h3>
          <div className="py-4 grid grid-cols-2 gap-4 text-center">
            <div>
              <span className="text-2xl font-black text-psg-blue font-mono">15,420</span>
              <span className="block text-[10px] text-dark-navy/55 font-bold uppercase tracking-wider mt-1">Students enrolled</span>
            </div>
            <div>
              <span className="text-2xl font-black text-psg-blue font-mono">682</span>
              <span className="block text-[10px] text-dark-navy/55 font-bold uppercase tracking-wider mt-1">Faculty chairs</span>
            </div>
          </div>
          <div className="text-[10px] text-gray-400 text-center font-bold font-mono">Last Database sync: Active</div>
        </div>

        {/* Admissions Distribution Pie (drawn using SVG) */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <h3 className="font-extrabold text-xs text-psg-blue uppercase tracking-widest flex items-center gap-1.5 pb-2 border-b border-gray-100">
            <BarChart3 className="h-4.5 w-4.5 text-gold" />
            <span>Admissions status Pool</span>
          </h3>

          <div className="flex items-center gap-4 py-4">
            {/* SVG circle */}
            <svg viewBox="0 0 36 36" className="h-20 w-20 transform -rotate-90 shrink-0">
              <circle cx="18" cy="18" r="16" fill="none" stroke="#f3f4f6" strokeWidth="4" />
              {/* Selected Portion */}
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                stroke="#10b981"
                strokeWidth="4"
                strokeDasharray="100"
                strokeDashoffset={100 - (selectedCount / (applications.length || 1)) * 100}
              />
            </svg>
            <div className="space-y-1 text-[11px] font-semibold text-dark-navy/80">
              <div className="flex justify-between w-[120px]">
                <span className="text-yellow-600 font-bold">Pending:</span>
                <span className="font-mono">{pendingCount}</span>
              </div>
              <div className="flex justify-between w-[120px]">
                <span className="text-blue-600 font-bold">Verified:</span>
                <span className="font-mono">{verifiedCount}</span>
              </div>
              <div className="flex justify-between w-[120px]">
                <span className="text-green-600 font-bold">Selected:</span>
                <span className="font-mono">{selectedCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Website Traffic charts (drawn using SVG) */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <h3 className="font-extrabold text-xs text-psg-blue uppercase tracking-widest flex items-center gap-1.5 pb-2 border-b border-gray-100">
            <Sparkles className="h-4.5 w-4.5 text-gold" />
            <span>Weekly portal Visitors</span>
          </h3>
          
          <div className="py-2 flex items-end justify-between gap-1 h-[80px]">
            {/* SVG columns representing bars */}
            {[24, 45, 68, 52, 79, 94, 88].map((val, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-psg-blue/15 hover:bg-psg-blue rounded-t transition-colors" style={{ height: `${val}%` }} title={`${val * 150} Hits`} />
                <span className="text-[8px] text-gray-400 font-bold uppercase font-mono">D{idx+1}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Workspace Area Tabs */}
      <div className="space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-2">
          {[
            { id: 'admissions', label: 'Admissions Evaluation', icon: GraduationCap },
            { id: 'placements', label: 'Placement Drives', icon: Briefcase },
            { id: 'cms', label: 'CMS Notices Editor', icon: FileClock },
            { id: 'notifications', label: 'Notification Hub', icon: Bell }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-psg-blue text-white shadow-sm'
                    : 'bg-white text-dark-navy/80 hover:bg-gray-50 border border-gray-150'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Admissions applications manager */}
        {activeTab === 'admissions' && (
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              <GraduationCap className="h-4.5 w-4.5 text-gold" />
              <span>Student Application Files Catalog ({applications.length})</span>
            </h3>

            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="bg-neutral-bg border border-gray-200/50 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-psg-blue font-mono">{app.marksPercentage}% Score</span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Ref ID: {app.id}</span>
                    </div>
                    <h4 className="text-sm font-extrabold text-dark-navy leading-snug">{app.fullName}</h4>
                    <p className="text-[10px] text-dark-navy/60 font-semibold">{app.course}</p>
                    <p className="text-[9px] text-gray-400 font-medium">Contact: {app.phone} | {app.email}</p>
                  </div>
                  
                  <div className="flex flex-col sm:items-end gap-2.5">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border self-start sm:self-auto ${
                      app.status === 'SELECTED'
                        ? 'bg-green-50 border-green-200 text-green-700'
                        : app.status === 'VERIFIED'
                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                        : app.status === 'REJECTED'
                        ? 'bg-red-50 border-red-200 text-red-700'
                        : 'bg-yellow-50 border-yellow-200 text-yellow-700'
                    }`}>
                      {app.status}
                    </span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => changeAppStatus(app.id, 'VERIFIED')}
                        disabled={app.status === 'VERIFIED' || app.status === 'SELECTED'}
                        className="rounded-lg bg-white border border-gray-200 px-2.5 py-1.5 text-[10px] font-bold text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50"
                      >
                        Verify
                      </button>
                      <button
                        onClick={() => changeAppStatus(app.id, 'SELECTED')}
                        disabled={app.status === 'SELECTED'}
                        className="rounded-lg bg-white border border-gray-200 px-2.5 py-1.5 text-[10px] font-bold text-green-600 hover:bg-green-50 transition-colors disabled:opacity-50"
                      >
                        Select
                      </button>
                      <button
                        onClick={() => changeAppStatus(app.id, 'REJECTED')}
                        disabled={app.status === 'REJECTED' || app.status === 'SELECTED'}
                        className="rounded-lg bg-white border border-gray-200 px-2.5 py-1.5 text-[10px] font-bold text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Placement scheduler */}
        {activeTab === 'placements' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5">
              <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Plus className="h-4.5 w-4.5 text-gold" />
                <span>Add Recruitment Drive</span>
              </h3>
              
              <form onSubmit={handleAddPlacement} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Goldman Sachs"
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Job Designation Role</label>
                  <input
                    type="text"
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Systems Analyst"
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Salary Package (Annual LPA)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={packageLPA}
                    onChange={(e) => setPackageLPA(e.target.value)}
                    placeholder="e.g. 14.5"
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Recruitment Drive Date</label>
                  <input
                    type="date"
                    required
                    value={driveDate}
                    onChange={(e) => setDriveDate(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Eligibility Criteria</label>
                  <input
                    type="text"
                    value={eligibility}
                    onChange={(e) => setEligibility(e.target.value)}
                    placeholder="e.g. CGPA > 8.0, No active backlogs"
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Brief Job Description</label>
                  <textarea
                    rows={3}
                    value={jobDesc}
                    onChange={(e) => setJobDesc(e.target.value)}
                    placeholder="Provide overview of duties and technologies..."
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-psg-blue py-3 font-bold text-white hover:bg-royal-blue transition-colors flex items-center justify-center gap-1 text-xs"
                >
                  <Plus className="h-4 w-4" /> Create Drive Scheduled
                </button>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Briefcase className="h-4.5 w-4.5 text-gold" />
                <span>Current Drives Scheduled ({drives.length})</span>
              </h3>

              <div className="space-y-3">
                {drives.map((drive) => (
                  <div key={drive.id} className="bg-neutral-bg border border-gray-200/50 rounded-2xl p-4 flex justify-between items-center gap-4">
                    <div>
                      <h4 className="font-extrabold text-sm text-dark-navy">{drive.companyName}</h4>
                      <p className="text-xs text-psg-blue font-bold tracking-wide">{drive.jobTitle}</p>
                      <p className="text-[10px] text-gray-400 font-mono">Date: {drive.driveDate} | Package: {drive.packageLPA} LPA</p>
                    </div>
                    <button
                      onClick={() => handleDeletePlacement(drive.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50 hover:text-red-800 transition-colors"
                      title="Delete Drive"
                    >
                      <Trash2 className="h-5 w-5 shrink-0" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: CMS notices editor */}
        {activeTab === 'cms' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5">
              <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Plus className="h-4.5 w-4.5 text-gold" />
                <span>Write Notices/Events</span>
              </h3>
              
              <form onSubmit={handleAddNotice} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Announcement Title</label>
                  <input
                    type="text"
                    required
                    value={noticeTitle}
                    onChange={(e) => setNoticeTitle(e.target.value)}
                    placeholder="e.g. Examinations Timetables Released"
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Notice Type Category</label>
                  <select
                    value={noticeType}
                    onChange={(e) => setNoticeType(e.target.value as any)}
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-semibold"
                  >
                    <option value="NOTICE">Official Notice</option>
                    <option value="EVENT">Cultural/Campus Event</option>
                    <option value="SYMPOSIUM">Research Symposium</option>
                    <option value="WORKSHOP">Faculty/Student Workshop</option>
                    <option value="DRIVE">Hiring Placement Drive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Bulletin Content</label>
                  <textarea
                    required
                    rows={5}
                    value={noticeContent}
                    onChange={(e) => setNoticeContent(e.target.value)}
                    placeholder="Type official details or symposium registration links here..."
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-psg-blue py-3 font-bold text-white hover:bg-royal-blue transition-colors flex items-center justify-center gap-1 text-xs"
                >
                  <Plus className="h-4 w-4" /> Publish Announcement
                </button>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <FileClock className="h-4.5 w-4.5 text-gold" />
                <span>Announcements Bulletins Published ({notices.length})</span>
              </h3>

              <div className="space-y-3">
                {notices.map((notice) => (
                  <div key={notice.id} className="bg-neutral-bg border border-gray-200/50 rounded-2xl p-4 flex justify-between items-start gap-4">
                    <div>
                      <div className="flex gap-2 items-center mb-1">
                        <span className="rounded bg-gold/15 px-2 py-0.5 text-[8px] font-bold text-psg-blue font-mono uppercase tracking-widest">{notice.type}</span>
                        <span className="text-[9px] text-gray-400 font-mono font-bold">{new Date(notice.date).toLocaleDateString()}</span>
                      </div>
                      <h4 className="font-extrabold text-sm text-dark-navy">{notice.title}</h4>
                      <p className="text-xs text-dark-navy/60 leading-relaxed mt-1 line-clamp-2">{notice.content}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteNotice(notice.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50 hover:text-red-800 transition-colors shrink-0"
                      title="Delete Notice"
                    >
                      <Trash2 className="h-5 w-5 shrink-0" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Dispatch notifications hub */}
        {activeTab === 'notifications' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Dispatch panel */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5">
              <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Send className="h-4.5 w-4.5 text-gold" />
                <span>Send Emergency Alerts</span>
              </h3>

              <form onSubmit={handleSendNotification} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Recipient Class Group</label>
                  <select
                    value={notifyRecipient}
                    onChange={(e) => setNotifyRecipient(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-semibold"
                  >
                    <option value="All Students">All Enrolled Students</option>
                    <option value="All Faculty">All Faculty Members</option>
                    <option value="IT Department">Information Technology Department</option>
                    <option value="Goldman Sachs Drive Applicants">Goldman Sachs Applicants</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Dispatch Channel</label>
                  <select
                    value={notifyChannel}
                    onChange={(e) => setNotifyChannel(e.target.value as any)}
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy font-semibold"
                  >
                    <option value="PUSH">System Push Notification</option>
                    <option value="SMS">Simulated Mobile SMS Text</option>
                    <option value="EMAIL">Simulated Academic Email</option>
                    <option value="WHATSAPP">WhatsApp Alert Service</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark-navy/65 uppercase mb-1">Notification Message</label>
                  <textarea
                    required
                    rows={4}
                    value={notifyMessage}
                    onChange={(e) => setNotifyMessage(e.target.value)}
                    placeholder="Type urgent announcements or scheduling changes..."
                    className="w-full text-xs border border-gray-200 bg-neutral-bg px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-psg-blue py-3 font-bold text-white hover:bg-royal-blue transition-colors flex items-center justify-center gap-1.5 text-xs shadow-md"
                >
                  <Send className="h-4 w-4" /> Dispatch Alerts Group
                </button>
              </form>
            </div>

            {/* Notification logs list */}
            <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-psg-blue uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Bell className="h-4.5 w-4.5 text-gold" />
                <span>Dispatched Logs Feed ({notificationLogs.length})</span>
              </h3>

              <div className="space-y-3 max-h-[450px] overflow-y-auto pr-2">
                {notificationLogs.map((log) => (
                  <div key={log.id} className="bg-neutral-bg border border-gray-200/50 rounded-2xl p-4 space-y-1.5">
                    <div className="flex justify-between items-center text-[9px] font-black text-gold uppercase font-mono">
                      <span>Channel: {log.channel}</span>
                      <span>{new Date(log.sentAt).toLocaleString()}</span>
                    </div>
                    <div className="text-xs font-bold text-dark-navy">
                      Target: <span className="text-psg-blue">{log.recipient}</span>
                    </div>
                    <p className="text-xs text-dark-navy/60 leading-relaxed font-semibold">{log.message}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

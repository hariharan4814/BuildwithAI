export interface User {
  id: string;
  email: string;
  name: string;
  role: 'STUDENT' | 'FACULTY' | 'ADMIN' | 'SUPERADMIN';
}

export interface StudentProfile {
  id: string;
  userId: string;
  rollNo: string;
  department: string;
  attendancePercent: number;
  cgpa: number;
  internalMarks: Array<{
    courseCode: string;
    courseName: string;
    internalMarks: number;
    maxMarks: number;
  }>;
  timetable: Array<{
    day: string;
    periods: string[];
  }>;
  feePaid: number;
  feeTotal: number;
  libraryAccessStatus: 'ACTIVE' | 'SUSPENDED';
}

export interface FacultyProfile {
  id: string;
  userId: string;
  employeeId: string;
  department: string;
  workloadHours: number;
  timetable: Array<{
    day: string;
    periods: string[];
  }>;
}

export interface Application {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  course: string;
  marksPercentage: number;
  status: 'PENDING' | 'VERIFIED' | 'SELECTED' | 'REJECTED';
  createdAt: string;
}

export interface PlacementDrive {
  id: string;
  companyName: string;
  jobTitle: string;
  packageLPA: number;
  driveDate: string;
  eligibility: string;
  description: string;
  active: boolean;
  stats: {
    registered: number;
    selected: number;
    avgPackage: number;
    highestPackage: number;
  };
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  department: string;
  journal?: string;
  publicationYear: number;
  citations: number;
  type: 'PAPER' | 'PATENT' | 'GRANT' | 'PROJECT';
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED';
  grantAmount: number;
  createdAt: string;
}

export interface NoticeEvent {
  id: string;
  title: string;
  content: string;
  type: 'NOTICE' | 'EVENT' | 'SYMPOSIUM' | 'WORKSHOP' | 'DRIVE';
  date: string;
  isPublished: boolean;
}

export interface NotificationLog {
  id: string;
  recipient: string;
  message: string;
  channel: 'SMS' | 'EMAIL' | 'PUSH' | 'WHATSAPP';
  sentAt: string;
}

// Initial JSON Database
const INITIAL_DATABASE = {
  users: [
    { id: 'usr-stud-01', email: 'student@psgcas.ac.in', name: 'Adithya Kumar', role: 'STUDENT' },
    { id: 'usr-fac-01', email: 'faculty@psgcas.ac.in', name: 'Dr. R. Nandhini', role: 'FACULTY' },
    { id: 'usr-adm-01', email: 'admin@psgcas.ac.in', name: 'Sridhar Sekar', role: 'ADMIN' },
    { id: 'usr-sadm-01', email: 'superadmin@psgcas.ac.in', name: 'Dr. D. Brindha (Principal)', role: 'SUPERADMIN' }
  ],
  studentProfiles: [
    {
      id: 'sp-01',
      userId: 'usr-stud-01',
      rollNo: '22BIT042',
      department: 'Information Technology',
      attendancePercent: 88.5,
      cgpa: 9.12,
      internalMarks: [
        { courseCode: '24CSC01', courseName: 'Artificial Intelligence', internalMarks: 23, maxMarks: 25 },
        { courseCode: '24CSC02', courseName: 'Design & Analysis of Algorithms', internalMarks: 21, maxMarks: 25 },
        { courseCode: '24CSC03', courseName: 'Database Management Systems', internalMarks: 24, maxMarks: 25 },
        { courseCode: '24CSC04', courseName: 'Computer Networks', internalMarks: 19, maxMarks: 25 },
        { courseCode: '24ENG01', courseName: 'Professional Communication', internalMarks: 25, maxMarks: 25 }
      ],
      timetable: [
        { day: 'Monday', periods: ['DBMS', 'Algorithms', 'AI Lab', 'AI Lab', 'Library'] },
        { day: 'Tuesday', periods: ['Networks', 'Professional Comm', 'DBMS', 'Algorithms', 'Sports'] },
        { day: 'Wednesday', periods: ['AI', 'DBMS Lab', 'DBMS Lab', 'Networks', 'Seminar'] },
        { day: 'Thursday', periods: ['Algorithms', 'AI', 'Networks', 'Professional Comm', 'Mentoring'] },
        { day: 'Friday', periods: ['DBMS', 'Networks Lab', 'Networks Lab', 'AI', 'Club Activity'] }
      ],
      feePaid: 45000,
      feeTotal: 65000,
      libraryAccessStatus: 'ACTIVE'
    }
  ],
  facultyProfiles: [
    {
      id: 'fp-01',
      userId: 'usr-fac-01',
      employeeId: 'EMP-CS-384',
      department: 'Computer Science & IT',
      workloadHours: 16,
      timetable: [
        { day: 'Monday', periods: ['B.Sc IT (DBMS)', 'M.Sc CS (Advanced AI)', 'Free', 'Workload Meeting', 'Free'] },
        { day: 'Tuesday', periods: ['Free', 'B.Sc IT (DBMS)', 'M.Sc CS (Advanced AI) Lab', 'M.Sc CS (Advanced AI) Lab', 'Free'] },
        { day: 'Wednesday', periods: ['B.Sc IT (DBMS) Lab', 'B.Sc IT (DBMS) Lab', 'Free', 'M.Sc CS (Advanced AI)', 'Free'] },
        { day: 'Thursday', periods: ['Free', 'B.Sc IT (DBMS)', 'Research Supervision', 'Free', 'Seminar'] },
        { day: 'Friday', periods: ['M.Sc CS (Advanced AI)', 'Free', 'B.Sc IT (DBMS) Lab', 'B.Sc IT (DBMS) Lab', 'Mentoring'] }
      ]
    }
  ],
  placements: [
    {
      id: 'pd-01',
      companyName: 'Zoho Corporation',
      jobTitle: 'Software Developer',
      packageLPA: 8.5,
      driveDate: '2026-07-15',
      eligibility: 'CGPA >= 7.5, No active history of backlogs, open to Science & Computer streams',
      description: 'Role involves designing, developing, and deploying enterprise-level SaaS solutions using Java, JS, and Python.',
      active: true,
      stats: { registered: 320, selected: 18, avgPackage: 8.5, highestPackage: 12.0 }
    },
    {
      id: 'pd-02',
      companyName: 'Cognizant (CTS)',
      jobTitle: 'Programmer Analyst',
      packageLPA: 4.5,
      driveDate: '2026-08-01',
      eligibility: 'CGPA >= 6.5, All degrees eligible',
      description: 'Core application developer role, entry-level, training provided on Full Stack, Cloud development.',
      active: true,
      stats: { registered: 850, selected: 142, avgPackage: 4.5, highestPackage: 6.5 }
    },
    {
      id: 'pd-03',
      companyName: 'Goldman Sachs',
      jobTitle: 'Systems Analyst',
      packageLPA: 22.0,
      driveDate: '2026-06-30',
      eligibility: 'CGPA >= 8.5, Computer Science, IT, Mathematics, and Data Science streams only',
      description: 'Engineering division role in designing high-throughput transaction engines and machine learning risk analytics.',
      active: true,
      stats: { registered: 94, selected: 4, avgPackage: 22.0, highestPackage: 24.0 }
    },
    {
      id: 'pd-04',
      companyName: 'Tata Consultancy Services (TCS)',
      jobTitle: 'Ninja / Digital Developer',
      packageLPA: 7.2,
      driveDate: '2026-07-28',
      eligibility: 'CGPA >= 7.0, Science and Commerce streams with Computer courses',
      description: 'Next-gen technology development program inside TCS Digital practice.',
      active: true,
      stats: { registered: 600, selected: 74, avgPackage: 6.8, highestPackage: 8.2 }
    }
  ],
  applications: [
    {
      id: 'app-01',
      fullName: 'Vikram Raghavan',
      email: 'vikram.raghavan@gmail.com',
      phone: '9876543210',
      course: 'B.Sc. Artificial Intelligence & Machine Learning',
      marksPercentage: 94.2,
      status: 'VERIFIED',
      createdAt: '2026-06-14T10:00:00.000Z'
    },
    {
      id: 'app-02',
      fullName: 'Priya Dharshini',
      email: 'priya.d@yahoo.com',
      phone: '8765432109',
      course: 'B.Com. Professional Accounting',
      marksPercentage: 97.8,
      status: 'SELECTED',
      createdAt: '2026-06-15T11:30:00.000Z'
    },
    {
      id: 'app-03',
      fullName: 'Rahul Sharma',
      email: 'rahul.sharma@outlook.com',
      phone: '7654321098',
      course: 'B.Sc. Psychology',
      marksPercentage: 81.5,
      status: 'PENDING',
      createdAt: '2026-06-17T14:45:00.000Z'
    }
  ],
  research: [
    {
      id: 'rp-01',
      title: 'A Novel Deep Learning Approach for Tamil OCR Character Recognition',
      authors: 'Dr. R. Nandhini; M. Adithya Kumar',
      department: 'Computer Science & IT',
      journal: 'IEEE Transactions on Pattern Analysis and Machine Intelligence',
      publicationYear: 2025,
      citations: 18,
      type: 'PAPER',
      status: 'APPROVED',
      grantAmount: 0,
      createdAt: '2025-04-12T00:00:00.000Z'
    },
    {
      id: 'rp-02',
      title: 'IoT Enabled Hydroponic Smart Farm Automation and Crop Selection Engine',
      authors: 'Dr. S. Karthik; Dr. R. Nandhini',
      department: 'Computer Science & IT',
      journal: 'International Journal of Agriculture and Technology',
      publicationYear: 2026,
      citations: 3,
      type: 'PROJECT',
      status: 'APPROVED',
      grantAmount: 350000,
      createdAt: '2026-01-10T00:00:00.000Z'
    },
    {
      id: 'rp-03',
      title: 'Real-time EEG Signal Processing for Cognitive Load Assessment',
      authors: 'Dr. R. Nandhini; Prof. J. Suresh',
      department: 'Computer Science & IT',
      journal: 'Elsevier Brain Informatics',
      publicationYear: 2026,
      citations: 0,
      type: 'PAPER',
      status: 'SUBMITTED',
      grantAmount: 0,
      createdAt: '2026-05-20T00:00:00.000Z'
    },
    {
      id: 'rp-04',
      title: 'Decentralized Academic Credentials Verification Protocol on Private Blockchain',
      authors: 'Dr. R. Nandhini',
      department: 'Computer Science & IT',
      journal: 'Indian Patent Office',
      publicationYear: 2025,
      citations: 1,
      type: 'PATENT',
      status: 'APPROVED',
      grantAmount: 0,
      createdAt: '2025-11-18T00:00:00.000Z'
    }
  ],
  notices: [
    {
      id: 'ne-01',
      title: 'Autonomous Examinations Time Table - April/May 2026',
      content: 'The detailed time table for the undergraduate and postgraduate autonomous examinations of April/May 2026 is published on the portal. All students are directed to check their subject codes and exam dates.',
      type: 'NOTICE',
      date: '2026-06-15',
      isPublished: true
    },
    {
      id: 'ne-02',
      title: 'National level Research Symposium on AI & Sustainability - CasCon 2026',
      content: 'PSG College of Arts and Science is hosting its annual national research symposium CasCon 2026, focusing on AI-driven green tech. Keynote speakers from IIT Madras and NUS. Register by June 25.',
      type: 'SYMPOSIUM',
      date: '2026-06-28',
      isPublished: true
    },
    {
      id: 'ne-03',
      title: 'Placement Drive by Zoho for all B.Sc and B.Com streams',
      content: 'Zoho Corporation placement registration is open on the Portal. Pre-placement talk on June 29, followed by an online coding test on July 15.',
      type: 'DRIVE',
      date: '2026-06-20',
      isPublished: true
    },
    {
      id: 'ne-04',
      title: 'Workshop on Advanced Data Analytics and R Programming',
      content: 'Department of Statistics is organizing a 3-day hands-on workshop on R Programming and data visualization tools for students and faculty. Certificates will be provided.',
      type: 'WORKSHOP',
      date: '2026-07-02',
      isPublished: true
    }
  ],
  notificationLogs: [
    {
      id: 'nl-01',
      recipient: 'All Students',
      message: 'Autonomous exam schedules have been uploaded to Student ERP. Please check.',
      channel: 'PUSH',
      sentAt: '2026-06-15T09:00:00.000Z'
    }
  ]
};

// Database class that operates in the browser environment
class LocalDatabase {
  private key = 'psgcas_virtual_db';

  constructor() {
    if (typeof window !== 'undefined') {
      if (!localStorage.getItem(this.key)) {
        localStorage.setItem(this.key, JSON.stringify(INITIAL_DATABASE));
      }
    }
  }

  private getData() {
    if (typeof window === 'undefined') return INITIAL_DATABASE;
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : INITIAL_DATABASE;
  }

  private saveData(data: any) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.key, JSON.stringify(data));
    }
  }

  // --- Users & Profiles ---
  public getUsers(): User[] {
    return this.getData().users;
  }

  public getStudentProfileByUserId(userId: string): StudentProfile | undefined {
    return this.getData().studentProfiles.find((sp: any) => sp.userId === userId);
  }

  public getFacultyProfileByUserId(userId: string): FacultyProfile | undefined {
    return this.getData().facultyProfiles.find((fp: any) => fp.userId === userId);
  }

  public getStudentProfileByRoll(rollNo: string): StudentProfile | undefined {
    return this.getData().studentProfiles.find((sp: any) => sp.rollNo === rollNo);
  }

  // --- Admissions Applications ---
  public getApplications(): Application[] {
    return this.getData().applications;
  }

  public addApplication(app: Omit<Application, 'id' | 'createdAt' | 'status'>): Application {
    const db = this.getData();
    const newApp: Application = {
      ...app,
      id: 'app-' + Math.random().toString(36).substr(2, 9),
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };
    db.applications.unshift(newApp);
    this.saveData(db);
    return newApp;
  }

  public updateApplicationStatus(id: string, status: Application['status']): Application | undefined {
    const db = this.getData();
    const app = db.applications.find((a: any) => a.id === id);
    if (app) {
      app.status = status;
      this.saveData(db);
    }
    return app;
  }

  // --- Placements Drives ---
  public getPlacements(): PlacementDrive[] {
    return this.getData().placements;
  }

  public addPlacement(drive: Omit<PlacementDrive, 'id' | 'stats'> & { stats?: PlacementDrive['stats'] }): PlacementDrive {
    const db = this.getData();
    const newDrive: PlacementDrive = {
      ...drive,
      id: 'pd-' + Math.random().toString(36).substr(2, 9),
      stats: drive.stats || { registered: 0, selected: 0, avgPackage: drive.packageLPA, highestPackage: drive.packageLPA }
    };
    db.placements.push(newDrive);
    this.saveData(db);
    return newDrive;
  }

  public updatePlacement(id: string, updates: Partial<PlacementDrive>): PlacementDrive | undefined {
    const db = this.getData();
    const index = db.placements.findIndex((d: any) => d.id === id);
    if (index !== -1) {
      db.placements[index] = { ...db.placements[index], ...updates };
      this.saveData(db);
      return db.placements[index];
    }
    return undefined;
  }

  public deletePlacement(id: string): boolean {
    const db = this.getData();
    const initialLen = db.placements.length;
    db.placements = db.placements.filter((d: any) => d.id !== id);
    this.saveData(db);
    return db.placements.length < initialLen;
  }

  // --- Research Papers ---
  public getResearchPapers(): ResearchPaper[] {
    return this.getData().research;
  }

  public addResearchPaper(paper: Omit<ResearchPaper, 'id' | 'createdAt' | 'status' | 'citations'>): ResearchPaper {
    const db = this.getData();
    const newPaper: ResearchPaper = {
      ...paper,
      id: 'rp-' + Math.random().toString(36).substr(2, 9),
      citations: 0,
      status: 'SUBMITTED',
      createdAt: new Date().toISOString()
    };
    db.research.unshift(newPaper);
    this.saveData(db);
    return newPaper;
  }

  public approveResearchPaper(id: string): ResearchPaper | undefined {
    const db = this.getData();
    const paper = db.research.find((r: any) => r.id === id);
    if (paper) {
      paper.status = 'APPROVED';
      this.saveData(db);
    }
    return paper;
  }

  // --- CMS Notices/Events ---
  public getNotices(): NoticeEvent[] {
    return this.getData().notices;
  }

  public addNotice(notice: Omit<NoticeEvent, 'id'>): NoticeEvent {
    const db = this.getData();
    const newNotice: NoticeEvent = {
      ...notice,
      id: 'ne-' + Math.random().toString(36).substr(2, 9)
    };
    db.notices.unshift(newNotice);
    this.saveData(db);
    return newNotice;
  }

  public updateNotice(id: string, updates: Partial<NoticeEvent>): NoticeEvent | undefined {
    const db = this.getData();
    const index = db.notices.findIndex((n: any) => n.id === id);
    if (index !== -1) {
      db.notices[index] = { ...db.notices[index], ...updates };
      this.saveData(db);
      return db.notices[index];
    }
    return undefined;
  }

  public deleteNotice(id: string): boolean {
    const db = this.getData();
    const initialLen = db.notices.length;
    db.notices = db.notices.filter((n: any) => n.id !== id);
    this.saveData(db);
    return db.notices.length < initialLen;
  }

  // --- Notification Logs ---
  public getNotificationLogs(): NotificationLog[] {
    return this.getData().notificationLogs;
  }

  public logNotification(log: Omit<NotificationLog, 'id' | 'sentAt'>): NotificationLog {
    const db = this.getData();
    const newLog: NotificationLog = {
      ...log,
      id: 'nl-' + Math.random().toString(36).substr(2, 9),
      sentAt: new Date().toISOString()
    };
    db.notificationLogs.unshift(newLog);
    this.saveData(db);
    return newLog;
  }
}

export const db = new LocalDatabase();
export default db;

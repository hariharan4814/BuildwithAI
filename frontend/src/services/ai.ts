import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API from browser environment
const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
let genAI: GoogleGenerativeAI | null = null;

if (apiKey && apiKey !== 'YOUR_GEMINI_API_KEY') {
  try {
    genAI = new GoogleGenerativeAI(apiKey);
    console.log('Client-side Gemini API initialized.');
  } catch (error) {
    console.error('Failed to initialize Gemini API on client:', error);
  }
}

// Structured Q&A matching user keywords
const ADMISSION_FAQS: Record<string, Array<{ keywords: string[]; answer: string }>> = {
  en: [
    {
      keywords: ['apply', 'admission', 'how to register', 'join'],
      answer: 'To apply to PSG College of Arts and Science (PSGCAS), go to the Admissions page, click the "Apply Now" button, fill in your details, and upload the required certificates. The application fee is INR 300 for UG and INR 500 for PG programs.'
    },
    {
      keywords: ['fee', 'fees', 'cost', 'expensive', 'tuition'],
      answer: 'Tuition fees vary by program. Aided UG courses cost between INR 8,000 and 15,000 per year. Self-financing UG programs (like B.Sc AI, B.Sc Data Science, B.Com) range from INR 45,000 to 80,000 per year. PG programs range from INR 60,000 to 1,20,000 per year.'
    },
    {
      keywords: ['hostel', 'accommodation', 'dorm', 'stay', 'boarding'],
      answer: 'PSGCAS offers excellent separate hostel facilities for boys and girls inside the campus. Fees are roughly INR 65,000 to 80,000 per year, which covers accommodation, electricity, Wi-Fi, and laundry, along with high-quality dining.'
    },
    {
      keywords: ['scholarship', 'financial aid', 'concession', 'free education'],
      answer: 'Yes, PSGCAS offers SC/ST concessions, merit-based tuition fee waivers, and specialized sports scholarships. The PSG Sons & Charities Trust also funds scholarship packages for deserving, underprivileged students.'
    },
    {
      keywords: ['course', 'program', 'degree', 'department', 'major'],
      answer: 'PSGCAS offers 75+ academic options, including B.Sc in Computer Science, Data Science, AI & ML, Biotechnology, and Psychology; B.Com General, Corporate Secretaryship, and Professional Accounting; and BA English, Economics, and Communication.'
    },
    {
      keywords: ['placement', 'recruit', 'salary', 'jobs', 'companies'],
      answer: 'We have a dedicated Placement Cell with 1000+ recruitments annually. Top employers include Goldman Sachs (22 LPA highest package), Zoho (8.5 LPA), TCS, Cognizant, Wipro, and Infosys. The average starting salary is around 4.8 LPA.'
    }
  ],
  ta: [
    {
      keywords: ['விண்ணப்பிக்க', 'சேர்க்கை', 'பதிவு செய்ய', 'சேர'],
      answer: 'பி.எஸ்.ஜி கலை மற்றும் அறிவியல் கல்லூரியில் (PSGCAS) விண்ணப்பிக்க, சேர்க்கை பக்கத்தில் உள்ள "Apply Now" பொத்தானை கிளிக் செய்க. உங்கள் விவரங்களை பூர்த்தி செய்து, மதிப்பெண் சான்றிதழ்களை பதிவேற்றி, விண்ணப்பக் கட்டணத்தைச் செலுத்தவும் (UG: ₹300, PG: ₹500).'
    },
    {
      keywords: ['கட்டணம்', 'கட்டணங்கள்', 'செலவு', 'கல்வி கட்டணம்'],
      answer: 'கட்டணம் பாடநெறியைப் பொறுத்தது. அரசு உதவி பெறும் பிரிவுகளுக்கு ஆண்டுக்கு ₹8,000 - ₹15,000 ஆகும். சுயநிதிப் பிரிவுகளுக்கு (B.Sc AI, Data Science, B.Com) ஆண்டுக்கு ₹45,000 - ₹80,000 வரை ஆகும்.'
    },
    {
      keywords: ['விடுதி', 'தங்குமிடம்', 'ஹாஸ்டல்', 'தங்க'],
      answer: 'மாணவ, மாணவிகளுக்கு தனித்தனி விடுதி வசதிகள் கல்லூரி வளாகத்தில் உள்ளன. விடுதி கட்டணம் வருடத்திற்கு ₹65,000 - ₹80,000 ஆகும். இதில் தங்கும் அறை, உணவு, வைஃபை மற்றும் பாதுகாப்பு வசதிகள் அடங்கும்.'
    }
  ],
  hi: [
    {
      keywords: ['आवेदन', 'प्रवेश', 'रजिस्टर', 'एडमिशन'],
      answer: 'पीएसजी कला और विज्ञान कॉलेज (PSGCAS) में प्रवेश के लिए, एडमिशन पेज पर "Apply Now" पर क्लिक करें। अपना विवरण भरें, आवश्यक दस्तावेज अपलोड करें और आवेदन शुल्क का भुगतान करें (UG: ₹300, PG: ₹500)।'
    },
    {
      keywords: ['फीस', 'शुल्क', 'खर्च', 'पैसा'],
      answer: 'फीस पाठ्यक्रम पर निर्भर करती है। सरकारी सहायता प्राप्त (Aided) पाठ्यक्रमों के लिए ₹8,000 - ₹15,000 प्रति वर्ष है। स्व-वित्तपोषित (Self-financing) पाठ्यक्रमों के लिए ₹45,000 - ₹80,000 प्रति वर्ष है।'
    },
    {
      keywords: ['हॉस्टल', 'छात्रावास', 'रहने'],
      answer: 'कॉलेज परिसर में लड़कों और लड़कियों के लिए अलग-अलग हॉस्टल हैं। हॉस्टल की फीस लगभग ₹65,000 - ₹80,000 प्रति वर्ष है, जिसमें भोजन, वाई-फाई और सुरक्षा शामिल हैं।'
    }
  ]
};

export async function askGemini(prompt: string, language: 'en' | 'ta' | 'hi' = 'en'): Promise<string> {
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const systemInstruction = `
        You are the official AI Admission Assistant for PSG College of Arts and Science (PSGCAS) located in Coimbatore, India.
        Answer user questions professionally, politely, and highlight the college's prestige (Autonomous, NAAC A++, Top 10 NIRF).
        The user is asking in the language code: ${language}. Answer primarily in that language or script.
        Keep answers informative, under 150 words, structured with bullet points if helpful, and encourage applying.
      `;
      const result = await model.generateContent([systemInstruction, prompt]);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini Client API Error, using local response fallback:', error);
    }
  }

  // Local fallback
  const cleanPrompt = prompt.toLowerCase();
  const langFAQs = ADMISSION_FAQS[language] || ADMISSION_FAQS['en'];

  for (const faq of langFAQs) {
    if (faq.keywords.some(keyword => cleanPrompt.includes(keyword))) {
      return faq.answer;
    }
  }

  if (language === 'ta') {
    return 'வணக்கம்! பி.எஸ்.ஜி கலை மற்றும் அறிவியல் கல்லூரிக்கு உங்களை வரவேற்கிறோம். சேர்க்கை, கட்டணம், பாடப்பிரிவுகள் அல்லது விடுதிகள் குறித்த உங்கள் கேள்விகளுக்கு எங்களால் பதிலளிக்க முடியும். தயவுசெய்து உங்கள் கேள்வியை இன்னும் தெளிவாகக் குறிப்பிடவும்.';
  } else if (language === 'hi') {
    return 'नमस्ते! पीएसजी कला और विज्ञान कॉलेज में आपका स्वागत है। हम प्रवेश प्रक्रिया, फीस, पाठ्यक्रमों और हॉस्टल से संबंधित आपके प्रश्नों का उत्तर दे सकते हैं। कृपया अपना प्रश्न अधिक स्पष्टता के साथ पूछें।';
  } else {
    return "Welcome to PSG College of Arts and Science (PSGCAS)! I'm your AI Admissions Assistant. I can answer questions about admissions, fees, courses, hostel, scholarships, or placements. How can I help you today?";
  }
}

export async function getCareerRecommendations(
  department: string,
  cgpa: number,
  interests: string[]
): Promise<{
  paths: string[];
  certifications: string[];
  internships: string[];
  preparationTips: string[];
}> {
  const interestStr = interests.join(', ');
  const defaultRecs = {
    paths: [
      'Full Stack Software Engineer',
      'AI & Machine Learning Developer',
      'Data Scientist'
    ],
    certifications: [
      'AWS Certified Developer Associate',
      'TensorFlow Developer Certificate by Google',
      'Meta Front-End Developer Professional Certificate'
    ],
    internships: [
      'Research Intern at IIT Madras Machine Learning Lab',
      'Software Engineering Intern at Zoho or Freshworks',
      'Data Analytics Trainee at TCS'
    ],
    preparationTips: [
      'Focus heavily on Data Structures and Algorithms. Practice at least 2 questions daily on LeetCode.',
      'Build a strong GitHub portfolio with at least 3 full-stack/AI projects demonstrating real-world usage.',
      'Participate in state-level Hackathons and College technical symposiums to build network and confidence.'
    ]
  };

  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const prompt = `
        A college student in the department of "${department}" with a CGPA of ${cgpa}/10 and key interests in "${interestStr}" is looking for career guidance.
        Generate structured career suggestions containing:
        1. Suitable Career Paths (list of 3)
        2. Highly valued Professional Certifications (list of 3)
        3. Relevant Internships to apply for (list of 3)
        4. Targeted Placement Preparation Tips (list of 3)
        
        Respond with a raw JSON object matching the format below (no markdown block, just raw JSON text):
        {
          "paths": ["path1", "path2", "path3"],
          "certifications": ["cert1", "cert2", "cert3"],
          "internships": ["intern1", "intern2", "intern3"],
          "preparationTips": ["tip1", "tip2", "tip3"]
        }
      `;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().trim();
      const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanText);
    } catch (error) {
      console.error('Gemini Client Career Recommendation failed, returning local recommendations:', error);
    }
  }

  // Contextual fallback based on department
  const deptLower = department.toLowerCase();
  if (deptLower.includes('commerce') || deptLower.includes('accounting') || deptLower.includes('business')) {
    return {
      paths: ['Chartered Accountant (CA)', 'Financial Analyst', 'Investment Banking Operations Analyst'],
      certifications: ['Certified Public Accountant (CPA)', 'Chartered Financial Analyst (CFA) Level 1', 'NISM Equity Derivatives Certification'],
      internships: ['Audit Intern at EY or KPMG', 'Finance Intern at Goldman Sachs', 'Credit Analyst Intern at HDFC Bank'],
      preparationTips: [
        'Develop deep knowledge of Corporate Tax laws, IFRS, and Advanced Excel modeling.',
        'Improve public speaking and case analysis skills for Group Discussion rounds of major companies.',
        'Review financial accounting fundamentals and practice past placement aptitude papers.'
      ]
    };
  } else if (deptLower.includes('psychology')) {
    return {
      paths: ['Clinical Counselor / Psychotherapist', 'Human Resources Specialist (Talent Management)', 'User Experience (UX) Researcher'],
      certifications: ['Certified Cognitive Behavioral Therapist (CBT)', 'SHRM Certified HR Professional', 'Interaction Design Foundation UX Certificate'],
      internships: ['Clinical Intern at Kovai Medical Center (KMCH)', 'HR Management Trainee at Cognizant', 'UX Research Assistant at Zoho'],
      preparationTips: [
        'Build clinical experience through volunteer counseling or shadow clinical psychologists.',
        'Learn statistical analysis software like SPSS or R for research publications.',
        'For corporate roles, study organizational behavior and modern recruiting frameworks.'
      ]
    };
  }

  return defaultRecs;
}

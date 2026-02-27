import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';
type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navbar
    languageToggle: 'عربي',
    notifications: 'Notifications',
    profile: 'Profile',
    
    // Sidebar
    home: 'Home',
    academicPlan: 'Academic Plan',
    projects: 'Projects',
    meetings: 'Meetings',
    settings: 'Settings',
    
    // Dashboard
    dashboard: 'Dashboard',
    welcome: 'Welcome back',
    academicProgress: 'Academic Progress',
    supervisorAssignment: 'Supervisor Assignment',
    currentSemester: 'Current Semester',
    semester: 'Semester 8',
    gpa: 'GPA',
    completedCredits: 'Completed Credits',
    yourSupervisor: 'Your Supervisor',
    department: 'Department',
    computerScience: 'Computer Science',
    email: 'Email',
    officeHours: 'Office Hours',
    contactSupervisor: 'Contact Supervisor',
    upcomingDeadlines: 'Upcoming Deadlines',
    
    // Progress Roadmap
    proposalSubmission: 'Proposal Submission',
    literatureReview: 'Literature Review',
    development: 'Development Phase',
    testing: 'Testing & Validation',
    finalPresentation: 'Final Presentation',
    completed: 'Completed',
    inProgress: 'In Progress',
    upcoming: 'Upcoming',
    
    // Meetings
    meetingsPage: 'Meetings',
    upcomingSessions: 'Upcoming Sessions',
    logMeeting: 'Log Meeting',
    pastMeetings: 'Past Meetings',
    scheduleMeeting: 'Schedule Meeting',
    meetingNotes: 'Meeting Notes',
    action: 'Action',
    
    // Task Manager
    taskManager: 'Task Manager',
    addTask: 'Add Task',
    filterAll: 'All',
    filterActive: 'Active',
    filterCompleted: 'Completed',
    projectTasks: 'Project Tasks',
    assignedTo: 'Assigned to',
    dueDate: 'Due Date',
    priority: 'Priority',
    status: 'Status',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    todo: 'To Do',
    done: 'Done',
    
    // Days
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    
    // Months
    march: 'March',
    april: 'April',
    may: 'May',
  },
  ar: {
    // Navbar
    languageToggle: 'English',
    notifications: 'الإشعارات',
    profile: 'الملف الشخصي',
    
    // Sidebar
    home: 'الرئيسية',
    academicPlan: 'الخطة الأكاديمية',
    projects: 'المشاريع',
    meetings: 'الاجتماعات',
    settings: 'الإعدادات',
    
    // Dashboard
    dashboard: 'لوحة التحكم',
    welcome: 'مرحباً بعودتك',
    academicProgress: 'التقدم الأكاديمي',
    supervisorAssignment: 'معلومات المشرف',
    currentSemester: 'الفصل الدراسي الحالي',
    semester: 'الفصل الثامن',
    gpa: 'المعدل التراكمي',
    completedCredits: 'الساعات المكتملة',
    yourSupervisor: 'المشرف الأكاديمي',
    department: 'القسم',
    computerScience: 'علوم الحاسب',
    email: 'البريد الإلكتروني',
    officeHours: 'الساعات المكتبية',
    contactSupervisor: 'التواصل مع المشرف',
    upcomingDeadlines: 'المواعيد النهائية القادمة',
    
    // Progress Roadmap
    proposalSubmission: 'تقديم المقترح',
    literatureReview: 'المراجعة الأدبية',
    development: 'مرحلة التطوير',
    testing: 'الاختبار والتحقق',
    finalPresentation: 'العرض النهائي',
    completed: 'مكتمل',
    inProgress: 'قيد التنفيذ',
    upcoming: 'قادم',
    
    // Meetings
    meetingsPage: 'الاجتماعات',
    upcomingSessions: 'الجلسات القادمة',
    logMeeting: 'تسجيل اجتماع',
    pastMeetings: 'الاجتماعات السابقة',
    scheduleMeeting: 'جدولة اجتماع',
    meetingNotes: 'ملاحظات الاجتماع',
    action: 'إجراء',
    
    // Task Manager
    taskManager: 'إدارة المهام',
    addTask: 'إضافة مهمة',
    filterAll: 'الكل',
    filterActive: 'نشط',
    filterCompleted: 'مكتمل',
    projectTasks: 'مهام المشروع',
    assignedTo: 'مسند إلى',
    dueDate: 'تاريخ الاستحقاق',
    priority: 'الأولوية',
    status: 'الحالة',
    high: 'عالية',
    medium: 'متوسطة',
    low: 'منخفضة',
    todo: 'للإنجاز',
    done: 'منجز',
    
    // Days
    monday: 'الاثنين',
    tuesday: 'الثلاثاء',
    wednesday: 'الأربعاء',
    thursday: 'الخميس',
    
    // Months
    march: 'مارس',
    april: 'أبريل',
    may: 'مايو',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = language;
  }, [direction, language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, direction, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

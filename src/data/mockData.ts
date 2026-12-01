export type AttendanceChoice = 'pending' | 'attending' | 'absent';

export interface CircleItem {
  id: string;
  title: string;
  teacher: string;
  schedule: string;
  date: string;
  time: string;
  currentSurah: string;
  type: 'حفظ' | 'مراجعة';
  location: string;
  gender: string;
  capacity: string;
  status: 'enrolled' | 'pending' | 'available';
}

export interface SessionItem {
  id: string;
  circleTitle: string;
  teacher: string;
  date: string;
  time: string;
  mode: 'عن بُعد' | 'حضوري';
  locationLabel: string;
  availableNow: boolean;
  rsvp: AttendanceChoice;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
}

export interface StudentProfile {
  name: string;
  role: string;
  phone: string;
  email: string;
  gender: string;
  wilaya: string;
  specialty: string;
  level: string;
  memorizedAmount: string;
  accountStatus: string;
  lastLogin: string;
}

export interface HifzRecordItem {
  id: string;
  passage: string;
  grade: string;
}

export interface AttendanceLogItem {
  id: string;
  circle: string;
  status: 'حاضر' | 'مغيب' | 'غائب';
  excuse: string;
  timestamp: string;
}

export interface LeaderboardEntry {
  rank: string;
  name: string;
  isCurrentUser?: boolean;
}

export const INITIAL_PROFILE: StudentProfile = {
  name: 'أحمد لوصيف',
  role: 'طالب',
  phone: '0676 24 41 89',
  email: 'student1@hafez.com',
  gender: '-',
  wilaya: '-',
  specialty: '-',
  level: '-',
  memorizedAmount: '-',
  accountStatus: 'معتمد',
  lastLogin: 'يوليو 11, 2026, 2:05 م',
};

export const INITIAL_CIRCLES: CircleItem[] = [
  {
    id: 'c1',
    title: 'حلقة المغرب',
    teacher: 'لينا المعلمة',
    schedule: 'بعد المغرب يومياً',
    date: '2026-07-04',
    time: '22:40',
    currentSurah: 'طه',
    type: 'حفظ',
    location: 'جامعة 3',
    gender: 'ذكور',
    capacity: '10 / 20',
    status: 'enrolled',
  },
  {
    id: 'c2',
    title: 'حلقة الفجر',
    teacher: 'سعيد المعلم',
    schedule: 'بعد الفجر يومياً',
    date: '2026-07-05',
    time: '05:30',
    currentSurah: 'المؤمنون',
    type: 'حفظ',
    location: 'قاعة المعلم',
    gender: 'ذكور',
    capacity: '14 / 20',
    status: 'enrolled',
  },
  {
    id: 'c3',
    title: 'حلقة العصر',
    teacher: 'نورة المعلمة',
    schedule: 'الإثنين والخميس',
    date: '2026-07-08',
    time: '17:00',
    currentSurah: 'الإسراء',
    type: 'مراجعة',
    location: 'عن بُعد',
    gender: 'إناث',
    capacity: '18 / 20',
    status: 'pending',
  },
  {
    id: 'c4',
    title: 'حلقة الإتقان الطبية',
    teacher: 'د. عبد الرحمن الحافظ',
    schedule: 'السبت والأربعاء',
    date: '2026-07-15',
    time: '20:30',
    currentSurah: 'الكهف',
    type: 'حفظ',
    location: 'كلية الطب - قسنطينة',
    gender: 'ذكور',
    capacity: '8 / 20',
    status: 'available',
  },
];

export const INITIAL_SESSIONS: SessionItem[] = [
  {
    id: 's1',
    circleTitle: 'حلقة المغرب',
    teacher: 'لينا المعلمة',
    date: '2026-07-12',
    time: '18:00',
    mode: 'عن بُعد',
    locationLabel: 'قاعة المعلم',
    availableNow: false,
    rsvp: 'pending',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'مواعيد الاختبارات الشهرية',
    body: 'سيتم عقد الاختبارات الشهرية في الأسبوع الأخير من الشهر الحالي.',
    timestamp: '18/02/2026 - 18:02',
    read: false,
  },
  {
    id: 'n2',
    title: 'تذكير بحلقة المغرب',
    body: 'تبدأ حلقة المغرب بعد 30 دقيقة مع المعلمة لينا في القاعة الافتراضية.',
    timestamp: '18/02/2026 - 18:02',
    read: false,
  },
  {
    id: 'n3',
    title: 'تم تأكيد الحضور',
    body: 'تم تسجيل حضورك في حلقة المغرب بتاريخ 18/02/2026 بنجاح.',
    timestamp: '18/02/2026 - 18:02',
    read: false,
  },
  {
    id: 'n4',
    title: 'تحديث خطة الحفظ الأسبوعية',
    body: 'تمت إضافة ورد المراجعة الجديد في قسم المتابعة.',
    timestamp: '17/02/2026 - 20:15',
    read: true,
  },
];

export const HIFZ_RECORDS: HifzRecordItem[] = [
  { id: 'hr1', passage: 'البقرة (178-187)', grade: 'متقن' },
  { id: 'hr2', passage: 'آل عمران (102-112)', grade: 'محكم' },
  { id: 'hr3', passage: 'النساء (92-100)', grade: 'مفصل' },
  { id: 'hr4', passage: 'المائدة (3-5)', grade: 'مبين' },
  { id: 'hr5', passage: 'الأنعام (151-156)', grade: 'مفرد' },
  { id: 'hr6', passage: 'الأعراف (31-34)', grade: 'مستفيض' },
];

export const REVIEW_RECORDS: HifzRecordItem[] = [
  { id: 'rr1', passage: 'البقرة (178-187)', grade: 'متقن' },
  { id: 'rr2', passage: 'آل عمران (102-112)', grade: 'محكم' },
  { id: 'rr3', passage: 'النساء (92-100)', grade: 'مفصل' },
  { id: 'rr4', passage: 'المائدة (3-5)', grade: 'مبين' },
  { id: 'rr5', passage: 'الأنعام (151-156)', grade: 'مفرد' },
  { id: 'rr6', passage: 'الأعراف (31-34)', grade: 'مستفيض' },
];

export const ATTENDANCE_LOGS: AttendanceLogItem[] = [
  {
    id: 'a1',
    circle: 'حلقة المغرب',
    status: 'حاضر',
    excuse: 'لايوجد تبرير حاليا',
    timestamp: '18/02/2026 - 18:02',
  },
  {
    id: 'a2',
    circle: 'حلقة الصباح',
    status: 'مغيب',
    excuse: 'تم التبرير',
    timestamp: '19/02/2026 - 09:30',
  },
  {
    id: 'a3',
    circle: 'حلقة الظهر',
    status: 'غائب',
    excuse: 'لايوجد تبرير حاليا',
    timestamp: '20/02/2026 - 12:00',
  },
  {
    id: 'a4',
    circle: 'حلقة المساء',
    status: 'حاضر',
    excuse: 'تم التبرير',
    timestamp: '21/02/2026 - 18:30',
  },
  {
    id: 'a5',
    circle: 'حلقة الجمعة',
    status: 'غائب',
    excuse: 'لايوجد تبرير حاليا',
    timestamp: '22/02/2026 - 10:15',
  },
  {
    id: 'a6',
    circle: 'حلقة الأحد',
    status: 'حاضر',
    excuse: 'تم التبرير',
    timestamp: '23/02/2026 - 14:45',
  },
];

export const CIRCLE_LEADERBOARD: LeaderboardEntry[] = [
  { rank: '01', name: 'أحمد لوصيف', isCurrentUser: true },
  { rank: '02', name: 'سارة النجار' },
  { rank: '03', name: 'علي الزهراني' },
  { rank: '04', name: 'فاطمة القحطاني' },
  { rank: '05', name: 'يوسف العمري' },
  { rank: '06', name: 'فاطمة الزهراء' },
  { rank: '07', name: 'علي بن الحسين' },
];

export const HIFZ_STATS = {
  memorizedLabel: '8 أحزاب و2 ثمن',
  memorizedProgressRatio: 0.4945,
  reviewLabel: '2 حزب و7 أثمان',
  evaluationAvg: '74,4',
  attendancePercent: '22,7%',
  attendanceTotal: 22,
  totalSessionsCount: '21',
  presentCount: '12',
  absentCount: '02',
  excusedCount: '0',
  newHifzPercent: '47%',
  newHifzTotal: '8 أحزاب و2 ثمن (66 ثمن)',
  newHifzMastered: '3 أحزاب و7 أثمان (31 ثمن)',
  reviewPercent: '52%',
  reviewTotal: '2 حزب و7 أثمان (23 ثمن)',
  reviewMastered: '1 حزب و4 أثمان (12 ثمن)',
  currentSurah: 'المؤمنون',
  expectedCompletionDate: '10 مايو 2028',
  expectedDuration: '1 سنة و 10 شهر و 12 يوم',
};

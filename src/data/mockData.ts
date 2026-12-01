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

export interface MessageItem {
  id: string;
  sender: 'me' | 'other';
  text: string;
  dateGroup?: string;
}

export interface ThreadItem {
  id: string;
  name: string;
  role: string;
  avatarLetter: string;
  preview: string;
  messages: MessageItem[];
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
}

export type RequestCategory = 'تسميع' | 'سؤال للمعلم';
export type RequestStatus = 'قيد الانتظار' | 'مقبول' | 'مرفوض';

export interface RequestItem {
  id: string;
  category: RequestCategory;
  circle: string;
  surah?: string;
  ayahRange?: string;
  date: string;
  notes: string;
  status: RequestStatus;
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
    currentSurah: 'المسد',
    type: 'حفظ',
    location: 'المركز الإسلامي',
    status: 'enrolled',
  },
  {
    id: 'c2',
    title: 'حلقة الفجر',
    teacher: 'سعيد المعلم',
    schedule: 'بعد الفجر يومياً',
    date: '2026-07-05',
    time: '05:30',
    currentSurah: 'طه',
    type: 'حفظ',
    location: 'قاعة المعلم',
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
    status: 'available',
  },
];

export const INITIAL_SESSIONS: SessionItem[] = [
  {
    id: 's1',
    circleTitle: 'حلقة المغرب',
    teacher: 'لينا المعلمة',
    date: '2026-07-05',
    time: '22:40',
    mode: 'عن بُعد',
    locationLabel: 'قاعة المعلم',
    availableNow: true,
    rsvp: 'pending',
  },
  {
    id: 's2',
    circleTitle: 'حلقة الفجر',
    teacher: 'سعيد المعلم',
    date: '2026-07-05',
    time: '05:30',
    mode: 'عن بُعد',
    locationLabel: 'قاعة المعلم',
    availableNow: true,
    rsvp: 'pending',
  },
  {
    id: 's3',
    circleTitle: 'حلقة العصر',
    teacher: 'نورة المعلمة',
    date: '2026-07-06',
    time: '17:15',
    mode: 'عن بُعد',
    locationLabel: 'قاعة المعلم',
    availableNow: true,
    rsvp: 'pending',
  },
  {
    id: 's4',
    circleTitle: 'حلقة المغرب',
    teacher: 'لينا المعلمة',
    date: '2026-07-07',
    time: '22:40',
    mode: 'عن بُعد',
    locationLabel: 'قاعة المعلم',
    availableNow: false,
    rsvp: 'pending',
  },
  {
    id: 's5',
    circleTitle: 'حلقة التثبيت الأسبوعية',
    teacher: 'سعيد المعلم',
    date: '2026-07-09',
    time: '21:00',
    mode: 'عن بُعد',
    locationLabel: 'قاعة المعلم',
    availableNow: false,
    rsvp: 'pending',
  },
];

export const INITIAL_THREADS: ThreadItem[] = [
  {
    id: 't1',
    name: 'مدير النظام',
    role: 'مشرف عام',
    avatarLetter: 'ل',
    preview: 'لقد أتممت حفظ 18 جزءًا، ويتبقى لك 12 جزءًا لإكمال حفظ القرآن الكريم.',
    messages: [
      { id: 'm1', sender: 'me', text: 'كم حفظت حتى الآن؟', dateGroup: '27/02/2027' },
      {
        id: 'm2',
        sender: 'other',
        text: 'لقد أتممت حفظ 18 جزءًا، ويتبقى لك 12 جزءًا لإكمال حفظ القرآن الكريم. أحسنت، استمر على هذا الإنجاز.',
      },
      { id: 'm3', sender: 'me', text: 'نسيت كلمة المرور.', dateGroup: 'أمس' },
      {
        id: 'm4',
        sender: 'other',
        text: 'لا بأس، يمكنك الضغط على "نسيت كلمة المرور" في صفحة تسجيل الدخول، ثم اتباع التعليمات لإعادة تعيينها.',
      },
      { id: 'm5', sender: 'me', text: 'كم بقي لي حتى أختم الحفظ؟', dateGroup: 'اليوم' },
      {
        id: 'm6',
        sender: 'other',
        text: 'لقد أنجزت 22 جزءًا من أصل 30، ويتبقى لك 8 أجزاء. استمر في المراجعة المنتظمة، فأنت تحقق تقدمًا رائعًا.',
      },
      { id: 'm7', sender: 'me', text: 'متى موعد الحلقة القادمة؟' },
      {
        id: 'm8',
        sender: 'other',
        text: 'موعد حلقتك القادمة هو اليوم الساعة 6:00 مساءً، ولا تنسَ مراجعة الورد المقرر قبل بدء الحلقة. وفقك الله.',
      },
    ],
  },
  {
    id: 't2',
    name: 'المعلمة لينا',
    role: 'معلمة',
    avatarLetter: 'ل',
    preview: 'موعد التسميع القادم لسورة المسد بعد صلاة المغرب بإذن الله.',
    messages: [
      { id: 'm21', sender: 'other', text: 'السلام عليكم أحمد، هل أتممت مراجعة الوجه المطلوب؟', dateGroup: 'اليوم' },
      { id: 'm22', sender: 'me', text: 'وعليكم السلام أستاذة، نعم أتممته والحمد لله.' },
    ],
  },
  {
    id: 't3',
    name: 'الأستاذ سعيد المعلم',
    role: 'معلم',
    avatarLetter: 'س',
    preview: 'أحسنت في التجويد اليوم، واصل على نفس الوتيرة.',
    messages: [
      { id: 'm31', sender: 'other', text: 'أحسنت في التجويد اليوم، بارك الله فيك.', dateGroup: 'أمس' },
    ],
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
    title: 'تم قبول طلب التسميع',
    body: 'تم تحديد موعد التسميع الخاص بك لسورة الإسراء الآيات 10–20.',
    timestamp: '18/02/2026 - 18:02',
    read: false,
  },
  {
    id: 'n4',
    title: 'تحديث خطة الحفظ الأسبوعية',
    body: 'تمت إضافة ورد المراجعة الجديد في قسم المتابعة والمهام.',
    timestamp: '17/02/2026 - 20:15',
    read: true,
  },
];

export const INITIAL_REQUESTS: RequestItem[] = [
  {
    id: 'r1',
    category: 'تسميع',
    circle: 'حلقة العصر',
    surah: 'الإسراء',
    ayahRange: '10–20',
    date: '2026-07-11',
    notes: 'جاهز للتسميع بعد صلاة العصر إن شاء الله',
    status: 'قيد الانتظار',
  },
  {
    id: 'r2',
    category: 'تسميع',
    circle: 'حلقة المغرب',
    surah: 'طه',
    ayahRange: '1–35',
    date: '2026-07-09',
    notes: 'مراجعة شاملة للربع الأول من السورة',
    status: 'مقبول',
  },
  {
    id: 'r3',
    category: 'سؤال للمعلم',
    circle: 'حلقة الفجر',
    date: '2026-07-06',
    notes: 'هل يمكن تأجيل ورد يوم الخميس بسبب المناوبة الطبية؟',
    status: 'مقبول',
  },
  {
    id: 'r4',
    category: 'تسميع',
    circle: 'حلقة العصر',
    surah: 'الكهف',
    ayahRange: '1–25',
    date: '2026-07-02',
    notes: 'طلب تسميع إضافي',
    status: 'مرفوض',
  },
];

export const HIFZ_STATS = {
  memorizedLabel: '8 أحزاب و2 ثمن',
  memorizedProgressRatio: 0.4945,
  reviewLabel: '2 حزب و7 أثمان',
  evaluationAvg: '74,4',
  attendancePercent: '22,7%',
  attendanceTotal: 22,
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

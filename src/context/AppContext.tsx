import React, { createContext, useContext, useState } from 'react';
import {
  AttendanceChoice,
  CircleItem,
  HIFZ_STATS,
  INITIAL_CIRCLES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
  INITIAL_REQUESTS,
  INITIAL_SESSIONS,
  INITIAL_THREADS,
  NotificationItem,
  RequestCategory,
  RequestItem,
  SessionItem,
  StudentProfile,
  ThreadItem,
} from '@/data/mockData';

export type AuthStage = 'splash' | 'welcome' | 'login' | 'forgot' | 'reset' | 'authenticated';

export interface BotMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

interface AppContextValue {
  authStage: AuthStage;
  setAuthStage: (stage: AuthStage) => void;
  showLoginSuccess: boolean;
  dismissLoginSuccess: () => void;
  login: (email: string) => void;
  logout: () => void;

  profile: StudentProfile;
  updateProfile: (patch: Partial<StudentProfile>) => void;

  circles: CircleItem[];
  enrollInCircle: (circleId: string) => void;

  sessions: SessionItem[];
  setSessionRsvp: (sessionId: string, rsvp: AttendanceChoice) => void;

  threads: ThreadItem[];
  sendThreadMessage: (threadId: string, text: string) => void;
  createThread: (name: string, role: string) => string;

  notifications: NotificationItem[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  requests: RequestItem[];
  addRequest: (payload: {
    category: RequestCategory;
    circle: string;
    surah?: string;
    ayahRange?: string;
    notes: string;
  }) => void;

  botMessages: BotMessage[];
  sendBotPrompt: (text: string) => void;

  searchQuery: string;
  setSearchQuery: (q: string) => void;

  stats: typeof HIFZ_STATS;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [authStage, setAuthStage] = useState<AuthStage>('splash');
  const [showLoginSuccess, setShowLoginSuccess] = useState(false);
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_PROFILE);
  const [circles, setCircles] = useState<CircleItem[]>(INITIAL_CIRCLES);
  const [sessions, setSessions] = useState<SessionItem[]>(INITIAL_SESSIONS);
  const [threads, setThreads] = useState<ThreadItem[]>(INITIAL_THREADS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [requests, setRequests] = useState<RequestItem[]>(INITIAL_REQUESTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [botMessages, setBotMessages] = useState<BotMessage[]>([
    { id: 'b0', sender: 'bot', text: 'مرحبا انا حافظ' },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const login = (email: string) => {
    if (email.trim()) {
      setProfile((prev) => ({ ...prev, email: email.trim() }));
    }
    setAuthStage('authenticated');
    setShowLoginSuccess(true);
  };

  const logout = () => {
    setShowLoginSuccess(false);
    setAuthStage('welcome');
  };

  const dismissLoginSuccess = () => {
    setShowLoginSuccess(false);
  };

  const updateProfile = (patch: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const enrollInCircle = (circleId: string) => {
    setCircles((prev) =>
      prev.map((c) => (c.id === circleId ? { ...c, status: 'pending' } : c)),
    );
  };

  const setSessionRsvp = (sessionId: string, rsvp: AttendanceChoice) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, rsvp } : s)),
    );
  };

  const sendThreadMessage = (threadId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              preview: trimmed,
              messages: [
                ...t.messages,
                { id: `m_${Date.now()}`, sender: 'me', text: trimmed },
              ],
            }
          : t,
      ),
    );
  };

  const createThread = (name: string, role: string) => {
    const id = `t_${Date.now()}`;
    const letter = name.trim().charAt(0) || 'م';
    const newThread: ThreadItem = {
      id,
      name,
      role,
      avatarLetter: letter,
      preview: 'محادثة جديدة',
      messages: [
        {
          id: `m_${Date.now()}`,
          sender: 'other',
          text: `السلام عليكم ${profile.name}، كيف يمكنني مساعدتك؟`,
          dateGroup: 'اليوم',
        },
      ],
    };
    setThreads((prev) => [newThread, ...prev]);
    return id;
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addRequest = (payload: {
    category: RequestCategory;
    circle: string;
    surah?: string;
    ayahRange?: string;
    notes: string;
  }) => {
    const item: RequestItem = {
      id: `r_${Date.now()}`,
      category: payload.category,
      circle: payload.circle,
      surah: payload.surah,
      ayahRange: payload.ayahRange,
      date: new Date().toISOString().slice(0, 10),
      notes: payload.notes,
      status: 'قيد الانتظار',
    };
    setRequests((prev) => [item, ...prev]);
  };

  const sendBotPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: BotMessage = { id: `bu_${Date.now()}`, sender: 'user', text: trimmed };
    let reply = 'بارك الله فيك! يمكنك متابعة وردك اليومي من قسم المتابعة، وموعد حلقتك القادمة اليوم الساعة 22:40.';
    if (trimmed.includes('حفظ') || trimmed.includes('كم')) {
      reply = `لقد أتممت حفظ ${HIFZ_STATS.memorizedLabel} بمعدل تقييم ${HIFZ_STATS.evaluationAvg}، ويتبقى لك حوالي 21 حزباً لختم القرآن الكريم.`;
    } else if (trimmed.includes('موعد') || trimmed.includes('حلقة')) {
      reply = 'موعد حلقتك القادمة هو حلقة المغرب اليوم الساعة 22:40 عن بُعد في قاعة المعلم.';
    } else if (trimmed.includes('كلمة')) {
      reply = 'يمكنك إعادة تعيين كلمة المرور من شاشة تسجيل الدخول عبر الضغط على "اضغط هنا".';
    }
    const botMsg: BotMessage = { id: `bb_${Date.now() + 1}`, sender: 'bot', text: reply };
    setBotMessages((prev) => [...prev, userMsg, botMsg]);
  };

  return (
    <AppContext.Provider
      value={{
        authStage,
        setAuthStage,
        showLoginSuccess,
        dismissLoginSuccess,
        login,
        logout,
        profile,
        updateProfile,
        circles,
        enrollInCircle,
        sessions,
        setSessionRsvp,
        threads,
        sendThreadMessage,
        createThread,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
        requests,
        addRequest,
        botMessages,
        sendBotPrompt,
        searchQuery,
        setSearchQuery,
        stats: HIFZ_STATS,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}

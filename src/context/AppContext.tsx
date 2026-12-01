import React, { createContext, useContext, useState } from 'react';
import {
  AttendanceChoice,
  CircleItem,
  HIFZ_STATS,
  INITIAL_CIRCLES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
  INITIAL_SESSIONS,
  NotificationItem,
  SessionItem,
  StudentProfile,
} from '@/data/mockData';

export type AuthStage = 'splash' | 'welcome' | 'login' | 'forgot' | 'reset' | 'authenticated';
export type DigestFrequency = 'أسبوعي' | 'يومي' | 'أبدا';

export interface AppSettings {
  inAppNotifications: boolean;
  emailNotifications: boolean;
  digestFrequency: DigestFrequency;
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

  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;

  circles: CircleItem[];
  enrollInCircle: (circleId: string) => void;

  sessions: SessionItem[];
  setSessionRsvp: (sessionId: string, rsvp: AttendanceChoice) => void;

  notifications: NotificationItem[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  stats: typeof HIFZ_STATS;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [authStage, setAuthStage] = useState<AuthStage>('splash');
  const [showLoginSuccess, setShowLoginSuccess] = useState(false);
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_PROFILE);
  const [settings, setSettings] = useState<AppSettings>({
    inAppNotifications: true,
    emailNotifications: false,
    digestFrequency: 'يومي',
  });
  const [circles, setCircles] = useState<CircleItem[]>(INITIAL_CIRCLES);
  const [sessions, setSessions] = useState<SessionItem[]>(INITIAL_SESSIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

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

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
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

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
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
        settings,
        updateSettings,
        circles,
        enrollInCircle,
        sessions,
        setSessionRsvp,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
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

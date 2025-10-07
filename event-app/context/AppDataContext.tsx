import React, { createContext, useContext, useMemo, useState, ReactNode, useCallback } from 'react';

type Participant = {
  id: string;
  name: string;
  company: string;
  role: string;
  interests: string[];
};

type Session = {
  id: string;
  title: string;
  description: string;
  startTime: string; // ISO datetime
  endTime: string; // ISO datetime
  room: string;
  speakers: string[]; // participant ids or plain names
};

type NewsItem = {
  id: string;
  title: string;
  summary: string;
  content: string;
  publishedAt: string; // ISO datetime
};

type MeetingStatus = 'pending' | 'accepted' | 'declined';

type Meeting = {
  id: string;
  fromUserId: string;
  toUserId: string;
  createdAt: string; // ISO datetime
  status: MeetingStatus;
};

type AppDataContextValue = {
  currentUserId: string;
  participants: Participant[];
  sessions: Session[];
  news: NewsItem[];
  meetings: Meeting[];
  requestMeeting: (toUserId: string) => void;
  acceptMeeting: (meetingId: string) => void;
  declineMeeting: (meetingId: string) => void;
};

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

function generateId(prefix: string = 'id'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function seedParticipants(): Participant[] {
  return [
    { id: 'me', name: 'Вы', company: 'Моя компания', role: 'Участник', interests: ['SaaS', 'AI', 'Маркетинг'] },
    { id: 'p1', name: 'Анна Смирнова', company: 'TechCorp', role: 'Product Manager', interests: ['FinTech', 'UX', 'ML'] },
    { id: 'p2', name: 'Иван Петров', company: 'DataFlow', role: 'Data Engineer', interests: ['Data', 'ETL', 'Python'] },
    { id: 'p3', name: 'Мария Иванова', company: 'CloudNine', role: 'DevRel', interests: ['Cloud', 'Community', 'Docs'] },
    { id: 'p4', name: 'Дмитрий Кузнецов', company: 'SecureX', role: 'Security Architect', interests: ['Security', 'IAM', 'Zero Trust'] },
    { id: 'p5', name: 'Ольга Орлова', company: 'MarketAI', role: 'ML Engineer', interests: ['LLM', 'Vision', 'NLP'] },
    { id: 'p6', name: 'Сергей Волков', company: 'DevTools', role: 'Engineer', interests: ['DX', 'Tooling', 'Open Source'] },
  ];
}

function seedSessions(): Session[] {
  const today = new Date();
  const day1 = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 0, 0);
  const day1e = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 18, 0, 0);
  const day2 = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 10, 0, 0);
  const day2e = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 17, 0, 0);

  return [
    {
      id: 's1',
      title: 'Открытие конференции',
      description: 'Приветственное слово организаторов и партнёров.',
      startTime: new Date(day1).toISOString(),
      endTime: new Date(day1.getTime() + 45 * 60 * 1000).toISOString(),
      room: 'Main Hall',
      speakers: ['Оргкомитет'],
    },
    {
      id: 's2',
      title: 'Будущее ИИ в бизнесе',
      description: 'Практические кейсы применения ИИ.',
      startTime: new Date(day1.getTime() + 60 * 60 * 1000).toISOString(),
      endTime: new Date(day1.getTime() + 2 * 60 * 60 * 1000).toISOString(),
      room: 'Red Room',
      speakers: ['Анна Смирнова', 'Ольга Орлова'],
    },
    {
      id: 's3',
      title: 'Безопасность в облаке',
      description: 'Построение Zero Trust архитектуры.',
      startTime: new Date(day1.getTime() + 3 * 60 * 60 * 1000).toISOString(),
      endTime: new Date(day1.getTime() + 4 * 60 * 60 * 1000).toISOString(),
      room: 'Blue Room',
      speakers: ['Дмитрий Кузнецов'],
    },
    {
      id: 's4',
      title: 'Девичник по DX',
      description: 'Как сделать инструменты разработчика удобными.',
      startTime: new Date(day2).toISOString(),
      endTime: new Date(day2.getTime() + 90 * 60 * 1000).toISOString(),
      room: 'Green Room',
      speakers: ['Мария Иванова', 'Сергей Волков'],
    },
    {
      id: 's5',
      title: 'Demo Day стартапов',
      description: 'Питчи и Q&A.',
      startTime: new Date(day2.getTime() + 2 * 60 * 60 * 1000).toISOString(),
      endTime: new Date(day2e).toISOString(),
      room: 'Main Hall',
      speakers: ['Стартапы'],
    },
  ];
}

function seedNews(): NewsItem[] {
  const now = new Date();
  return [
    { id: 'n1', title: 'Запуск приложения события', summary: 'Мобильное приложение доступно участникам.', content: 'Теперь вы можете планировать встречи и следить за программой прямо в приложении.', publishedAt: new Date(now.getTime() - 6 * 60 * 60 * 1000).toISOString() },
    { id: 'n2', title: 'Изменение в программе', summary: 'Секция по безопасности перенесена.', content: 'Секция "Безопасность в облаке" перенесена на 15:00 в Blue Room.', publishedAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString() },
    { id: 'n3', title: 'Новый партнер', summary: 'К нам присоединился MarketAI.', content: 'Спасибо компании MarketAI за поддержку мероприятия!', publishedAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString() },
    { id: 'n4', title: 'Afterparty', summary: 'Не пропустите!', content: 'Afterparty сегодня в 20:00 в Main Hall.', publishedAt: now.toISOString() },
  ];
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [participants] = useState<Participant[]>(seedParticipants());
  const [sessions] = useState<Session[]>(seedSessions());
  const [news] = useState<NewsItem[]>(seedNews());
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  const currentUserId = 'me';

  const requestMeeting = useCallback((toUserId: string) => {
    if (toUserId === currentUserId) return;
    const alreadyPending = meetings.some(
      (m) => m.fromUserId === currentUserId && m.toUserId === toUserId && m.status === 'pending'
    );
    if (alreadyPending) return;
    const meeting: Meeting = {
      id: generateId('meeting'),
      fromUserId: currentUserId,
      toUserId,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setMeetings((prev) => [meeting, ...prev]);
  }, [currentUserId, meetings]);

  const acceptMeeting = useCallback((meetingId: string) => {
    setMeetings((prev) => prev.map((m) => (m.id === meetingId ? { ...m, status: 'accepted' } : m)));
  }, []);

  const declineMeeting = useCallback((meetingId: string) => {
    setMeetings((prev) => prev.map((m) => (m.id === meetingId ? { ...m, status: 'declined' } : m)));
  }, []);

  const value = useMemo<AppDataContextValue>(() => ({
    currentUserId,
    participants,
    sessions,
    news,
    meetings,
    requestMeeting,
    acceptMeeting,
    declineMeeting,
  }), [participants, sessions, news, meetings, requestMeeting, acceptMeeting, declineMeeting]);

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used within AppDataProvider');
  }
  return ctx;
}

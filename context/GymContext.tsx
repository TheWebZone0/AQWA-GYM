import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Member, Subscription, Language, MemberWithSubscription, PlanType, Gender } from '../types';
import { MOCK_DB, TRANSLATIONS } from '../constants';

interface GymContextType {
  members: Member[];
  subscriptions: Subscription[];
  language: Language;
  toggleLanguage: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  getMembersWithSubs: () => MemberWithSubscription[];
  addMember: (member: Omit<Member, 'id'>, initialPlan: PlanType, cost: number) => void;
  renewSubscription: (memberId: string, plan: PlanType, cost: number, isPaid: boolean) => void;
  deleteMember: (id: string) => void;
  t: (key: keyof typeof TRANSLATIONS['en']) => string;
}

const GymContext = createContext<GymContextType | undefined>(undefined);

export const GymProvider = ({ children }: { children?: ReactNode }) => {
  const [members, setMembers] = useState<Member[]>(MOCK_DB.members);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(MOCK_DB.subscriptions);
  const [language, setLanguage] = useState<Language>('en');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Handle RTL and Dark Mode side effects
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [language, isDarkMode]);

  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const t = (key: keyof typeof TRANSLATIONS['en']) => {
    return TRANSLATIONS[language][key] || key;
  };

  const getMembersWithSubs = (): MemberWithSubscription[] => {
    return members.map(m => {
      const sub = subscriptions.find(s => s.id === m.currentSubscriptionId);
      return { ...m, subscription: sub };
    });
  };

  const addMember = (memberData: Omit<Member, 'id'>, initialPlan: PlanType, cost: number) => {
    const newMemberId = Math.random().toString(36).substr(2, 9);
    const newSubId = Math.random().toString(36).substr(2, 9);
    
    const startDate = new Date();
    const endDate = new Date(startDate);
    if (initialPlan === 'Monthly') endDate.setMonth(endDate.getMonth() + 1);
    if (initialPlan === 'Quarterly') endDate.setMonth(endDate.getMonth() + 3);
    if (initialPlan === 'Yearly') endDate.setFullYear(endDate.getFullYear() + 1);

    const newSub: Subscription = {
      id: newSubId,
      memberId: newMemberId,
      planType: initialPlan,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      cost,
      status: 'Active',
      paid: true // Assuming initial payment is paid
    };

    const newMember: Member = {
      ...memberData,
      id: newMemberId,
      currentSubscriptionId: newSubId
    };

    setMembers([newMember, ...members]);
    setSubscriptions([newSub, ...subscriptions]);
  };

  const renewSubscription = (memberId: string, plan: PlanType, cost: number, isPaid: boolean) => {
    const newSubId = Math.random().toString(36).substr(2, 9);
    const startDate = new Date();
    const endDate = new Date(startDate);
    
    if (plan === 'Monthly') endDate.setMonth(endDate.getMonth() + 1);
    if (plan === 'Quarterly') endDate.setMonth(endDate.getMonth() + 3);
    if (plan === 'Yearly') endDate.setFullYear(endDate.getFullYear() + 1);

    const newSub: Subscription = {
      id: newSubId,
      memberId,
      planType: plan,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      cost,
      status: 'Active',
      paid: isPaid
    };

    setSubscriptions(prev => [...prev, newSub]);
    setMembers(prev => prev.map(m => 
      m.id === memberId ? { ...m, currentSubscriptionId: newSubId } : m
    ));
  };

  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
    setSubscriptions(prev => prev.filter(s => s.memberId !== id));
  };

  return (
    <GymContext.Provider value={{
      members, subscriptions, language, toggleLanguage, isDarkMode, toggleDarkMode,
      getMembersWithSubs, addMember, renewSubscription, deleteMember, t
    }}>
      {children}
    </GymContext.Provider>
  );
};

export const useGym = () => {
  const context = useContext(GymContext);
  if (!context) throw new Error("useGym must be used within a GymProvider");
  return context;
};
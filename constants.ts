import { Member, Subscription, MemberWithSubscription } from './types';

export const TRANSLATIONS = {
  en: {
    dashboard: "Dashboard",
    allMembers: "All Members",
    menSection: "Men's Club",
    womenSection: "Women's Lounge",
    settings: "Settings",
    logout: "Logout",
    totalMembers: "Total Members",
    activeSubs: "Active Subs",
    expiredSubs: "Expired Subs",
    revenue: "Monthly Revenue",
    addMember: "Add New Member",
    searchPlaceholder: "Search by name or phone...",
    name: "Full Name",
    status: "Status",
    plan: "Plan",
    expiry: "Expires",
    actions: "Actions",
    renew: "Renew",
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    cancel: "Cancel",
    male: "Male",
    female: "Female",
    monthly: "Monthly",
    quarterly: "Quarterly",
    yearly: "Yearly",
    confirmRenew: "Confirm Renewal",
    paymentStatus: "Payment Status",
    paid: "Paid",
    unpaid: "Unpaid",
    generateReport: "Generate AI Report",
    aiInsights: "AI Business Insights",
    loading: "Loading...",
    active: "Active",
    expired: "Expired",
    suspended: "Suspended"
  },
  ar: {
    dashboard: "لوحة التحكم",
    allMembers: "جميع الأعضاء",
    menSection: "نادي الرجال",
    womenSection: "صالة النساء",
    settings: "الإعدادات",
    logout: "تسجيل خروج",
    totalMembers: "إجمالي الأعضاء",
    activeSubs: "اشتراكات نشطة",
    expiredSubs: "اشتراكات منتهية",
    revenue: "الإيرادات الشهرية",
    addMember: "إضافة عضو جديد",
    searchPlaceholder: "البحث بالاسم أو الهاتف...",
    name: "الاسم الكامل",
    status: "الحالة",
    plan: "الخطة",
    expiry: "تاريخ الانتهاء",
    actions: "إجراءات",
    renew: "تجديد",
    edit: "تعديل",
    delete: "حذف",
    save: "حفظ",
    cancel: "إلغاء",
    male: "ذكر",
    female: "أنثى",
    monthly: "شهري",
    quarterly: "ربع سنوي",
    yearly: "سنوي",
    confirmRenew: "تأكيد التجديد",
    paymentStatus: "حالة الدفع",
    paid: "مدفوع",
    unpaid: "غير مدفوع",
    generateReport: "إنشاء تقرير ذكي",
    aiInsights: "رؤى الأعمال الذكية",
    loading: "جاري التحميل...",
    active: "نشط",
    expired: "منتهي",
    suspended: "معلق"
  }
};

// Mock Data Generation
const generateMockData = (): { members: Member[], subscriptions: Subscription[] } => {
  const members: Member[] = [
    { id: '1', fullName: 'Ahmed Ali', gender: 'Male', phoneNumber: '0501234567', age: 28, joinDate: '2023-01-15' },
    { id: '2', fullName: 'Sarah Smith', gender: 'Female', phoneNumber: '0509876543', age: 24, joinDate: '2023-02-20' },
    { id: '3', fullName: 'Mohamed Salah', gender: 'Male', phoneNumber: '0555555555', age: 30, joinDate: '2023-03-10' },
    { id: '4', fullName: 'Layla Mahmoud', gender: 'Female', phoneNumber: '0566666666', age: 22, joinDate: '2023-04-05' },
    { id: '5', fullName: 'John Doe', gender: 'Male', phoneNumber: '0544444444', age: 35, joinDate: '2022-11-01' },
    { id: '6', fullName: 'Fatima Al-Sayed', gender: 'Female', phoneNumber: '0511111111', age: 29, joinDate: '2023-06-15' },
  ];

  const subscriptions: Subscription[] = [
    { id: 's1', memberId: '1', planType: 'Monthly', startDate: '2023-09-01', endDate: '2023-10-01', cost: 50, status: 'Active', paid: true },
    { id: 's2', memberId: '2', planType: 'Quarterly', startDate: '2023-07-01', endDate: '2023-10-01', cost: 140, status: 'Active', paid: true },
    { id: 's3', memberId: '3', planType: 'Yearly', startDate: '2022-03-10', endDate: '2023-03-10', cost: 500, status: 'Expired', paid: true },
    { id: 's4', memberId: '4', planType: 'Monthly', startDate: '2023-08-05', endDate: '2023-09-05', cost: 50, status: 'Expired', paid: true },
    { id: 's5', memberId: '5', planType: 'Yearly', startDate: '2022-11-01', endDate: '2023-11-01', cost: 500, status: 'Active', paid: true },
    { id: 's6', memberId: '6', planType: 'Monthly', startDate: '2023-09-15', endDate: '2023-10-15', cost: 50, status: 'Active', paid: false },
  ];

  // Link subs to members
  members[0].currentSubscriptionId = 's1';
  members[1].currentSubscriptionId = 's2';
  members[2].currentSubscriptionId = 's3';
  members[3].currentSubscriptionId = 's4';
  members[4].currentSubscriptionId = 's5';
  members[5].currentSubscriptionId = 's6';

  return { members, subscriptions };
};

export const MOCK_DB = generateMockData();
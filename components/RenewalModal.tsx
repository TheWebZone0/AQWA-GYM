import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import { PlanType } from '../types';
import { X, Check } from 'lucide-react';

interface RenewalModalProps {
  memberId: string | null;
  onClose: () => void;
}

export const RenewalModal = ({ memberId, onClose }: RenewalModalProps) => {
  const { t, renewSubscription, getMembersWithSubs } = useGym();
  const [plan, setPlan] = useState<PlanType>('Monthly');
  const [cost, setCost] = useState('50');
  const [isPaid, setIsPaid] = useState(true);

  if (!memberId) return null;

  const member = getMembersWithSubs().find(m => m.id === memberId);
  if (!member) return null;

  const handleRenew = () => {
    renewSubscription(memberId, plan, Number(cost), isPaid);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
        <div className="px-6 py-4 border-b dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">{t('confirmRenew')}</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-red-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="text-center mb-4">
             <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3 text-green-600 dark:text-green-300">
               <Check size={32} />
             </div>
             <p className="text-slate-600 dark:text-slate-300">{t('renew')} subscription for <span className="font-bold text-slate-900 dark:text-white">{member.fullName}</span></p>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('plan')}</label>
             <select value={plan} onChange={e => setPlan(e.target.value as PlanType)}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-green-500 outline-none">
                <option value="Monthly">{t('monthly')}</option>
                <option value="Quarterly">{t('quarterly')}</option>
                <option value="Yearly">{t('yearly')}</option>
             </select>
          </div>
          
          <div>
             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Cost ($)</label>
             <input required type="number" value={cost} onChange={e => setCost(e.target.value)} 
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-green-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t('paymentStatus')}</label>
            <div className="flex gap-4">
               <label className={`flex-1 p-3 border rounded-xl cursor-pointer transition-all ${isPaid ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700' : 'border-slate-200 dark:border-slate-700'}`}>
                 <input type="radio" className="hidden" checked={isPaid} onChange={() => setIsPaid(true)} />
                 <div className="text-center font-semibold">{t('paid')}</div>
               </label>
               <label className={`flex-1 p-3 border rounded-xl cursor-pointer transition-all ${!isPaid ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700' : 'border-slate-200 dark:border-slate-700'}`}>
                 <input type="radio" className="hidden" checked={!isPaid} onChange={() => setIsPaid(false)} />
                 <div className="text-center font-semibold">{t('unpaid')}</div>
               </label>
            </div>
          </div>

          <button onClick={handleRenew} className="w-full py-3 mt-4 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-xl shadow-lg shadow-green-500/30 transition-all">
            {t('confirmRenew')}
          </button>
        </div>
      </div>
    </div>
  );
};

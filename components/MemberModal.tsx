import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import { Gender, PlanType } from '../types';
import { X } from 'lucide-react';

interface MemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGender?: Gender;
}

export const MemberModal = ({ isOpen, onClose, initialGender }: MemberModalProps) => {
  const { t, addMember } = useGym();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender>(initialGender || 'Male');
  const [plan, setPlan] = useState<PlanType>('Monthly');
  const [cost, setCost] = useState('50');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMember(
      { fullName: name, phoneNumber: phone, age: Number(age), gender, joinDate: new Date().toISOString() },
      plan,
      Number(cost)
    );
    onClose();
    // Reset form
    setName('');
    setPhone('');
    setAge('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
        <div className="px-6 py-4 border-b dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">{t('addMember')}</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-red-500 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('name')}</label>
            <input required type="text" value={name} onChange={e => setName(e.target.value)} 
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all" />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('gender')}</label>
                <select value={gender} onChange={e => setGender(e.target.value as Gender)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none">
                  <option value="Male">{t('male')}</option>
                  <option value="Female">{t('female')}</option>
                </select>
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Age</label>
                <input required type="number" value={age} onChange={e => setAge(e.target.value)} 
                   className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none" />
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
             <input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} 
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>

          <div className="border-t dark:border-slate-700 pt-4 mt-2">
             <h4 className="text-sm font-semibold text-primary-600 mb-3">{t('plan')} Details</h4>
             <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('plan')}</label>
                   <select value={plan} onChange={e => setPlan(e.target.value as PlanType)}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none">
                      <option value="Monthly">{t('monthly')}</option>
                      <option value="Quarterly">{t('quarterly')}</option>
                      <option value="Yearly">{t('yearly')}</option>
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Cost ($)</label>
                   <input required type="number" value={cost} onChange={e => setCost(e.target.value)} 
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
             </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700 rounded-lg transition-colors">
              {t('cancel')}
            </button>
            <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg shadow-lg shadow-primary-500/30 transition-all">
              {t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

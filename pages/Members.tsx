import React, { useState, useMemo } from 'react';
import { useGym } from '../context/GymContext';
import { MemberModal } from '../components/MemberModal';
import { RenewalModal } from '../components/RenewalModal';
import { Gender } from '../types';
import { Search, Plus, MoreVertical, Edit2, Trash2, RefreshCw, Filter } from 'lucide-react';

interface MembersPageProps {
  genderFilter?: Gender;
  titleKey: string;
}

export const Members = ({ genderFilter, titleKey }: MembersPageProps) => {
  const { getMembersWithSubs, t, deleteMember } = useGym();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Expired'>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [renewMemberId, setRenewMemberId] = useState<string | null>(null);

  // Filter Data
  const filteredMembers = useMemo(() => {
    let data = getMembersWithSubs();
    
    if (genderFilter) {
      data = data.filter(m => m.gender === genderFilter);
    }

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      data = data.filter(m => m.fullName.toLowerCase().includes(lower) || m.phoneNumber.includes(searchTerm));
    }

    if (statusFilter !== 'All') {
      data = data.filter(m => m.subscription?.status === statusFilter);
    }

    return data;
  }, [getMembersWithSubs, genderFilter, searchTerm, statusFilter]);

  // Styling based on context (Men/Women specific vibes)
  const accentColor = genderFilter === 'Male' ? 'blue' : genderFilter === 'Female' ? 'pink' : 'primary';
  const headerBg = genderFilter === 'Male' ? 'bg-gradient-to-r from-blue-600 to-blue-400' : genderFilter === 'Female' ? 'bg-gradient-to-r from-pink-600 to-pink-400' : 'bg-white dark:bg-slate-800';
  const headerText = genderFilter ? 'text-white' : 'text-slate-800 dark:text-white';

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className={`rounded-2xl p-6 md:p-8 shadow-sm ${headerBg} relative overflow-hidden`}>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className={`text-3xl font-bold ${headerText}`}>{t(titleKey as any)}</h2>
            <p className={`mt-1 opacity-80 ${headerText}`}>{filteredMembers.length} Members found</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-5 py-3 bg-white text-slate-900 rounded-xl font-bold shadow-lg hover:bg-slate-50 transition-all transform hover:scale-105"
          >
            <Plus size={20} />
            {t('addMember')}
          </button>
        </div>
        
        {/* Decorative Background Elements */}
        {genderFilter && (
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl pointer-events-none"></div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder={t('searchPlaceholder')} 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
           {(['All', 'Active', 'Expired'] as const).map(status => (
             <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  statusFilter === status 
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-md' 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
             >
               {status === 'All' ? t('allMembers') : t(status.toLowerCase() as any)}
             </button>
           ))}
        </div>
      </div>

      {/* List View */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-900/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('name')}</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('status')}</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('plan')}</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('expiry')}</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredMembers.map((member) => {
                const isExpired = member.subscription?.status === 'Expired';
                return (
                  <tr key={member.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${member.gender === 'Male' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                          {member.fullName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{member.fullName}</div>
                          <div className="text-xs text-slate-500">{member.phoneNumber}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                        isExpired 
                          ? 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300' 
                          : 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isExpired ? 'bg-red-500' : 'bg-green-500'}`}></span>
                        {member.subscription?.status || 'No Sub'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
                      {member.subscription?.planType || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
                      {member.subscription ? new Date(member.subscription.endDate).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                       <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => setRenewMemberId(member.id)}
                            className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors" title={t('renew')}>
                             <RefreshCw size={18} />
                          </button>
                          <button onClick={() => deleteMember(member.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title={t('delete')}>
                             <Trash2 size={18} />
                          </button>
                       </div>
                    </td>
                  </tr>
                );
              })}
              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    No members found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <MemberModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        initialGender={genderFilter}
      />
      <RenewalModal 
        memberId={renewMemberId} 
        onClose={() => setRenewMemberId(null)} 
      />
    </div>
  );
};

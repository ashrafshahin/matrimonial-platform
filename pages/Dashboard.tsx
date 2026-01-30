
import React, { useState } from 'react';
import { User, UserRole, SubscriptionTier } from '../types';
import { FiSettings, FiMessageCircle, FiBell, FiShield, FiStar, FiCheckCircle, FiEdit3, FiTrash2, FiUser, FiX, FiDownload, FiLock } from 'react-icons/fi';
import { FaCrown, FaRegHandshake, FaUserShield, FaFilePdf } from 'react-icons/fa';
import { Link, Navigate } from 'react-router';

interface DashboardProps {
  user: User | null;
  onOpenNotifications?: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onOpenNotifications }) => {
  const [requestedBiodata, setRequestedBiodata] = useState<string[]>([]);

  if (!user) return <Navigate to="/auth" />;

  const isSystemMaster = user.role === UserRole.SYSTEM_MASTER;
  const isMasterManager = user.role === UserRole.MASTER_MANAGER;
  const isInternalStaff = [UserRole.SYSTEM_MASTER, UserRole.MASTER_MANAGER, UserRole.EMPLOYEE, UserRole.STAFF, UserRole.DIGITAL_MARKETER].includes(user.role);
  const isPremiumOrVip = user.subscription === SubscriptionTier.PREMIUM || user.subscription === SubscriptionTier.VIP;

  const matches = [
    { 
      id: 'm1', 
      name: 'Nusrat Jahan', 
      age: 24, 
      location: 'Dhaka', 
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200', 
      compatibility: '92%', 
      verificationLevel: 'Premium Verified', 
      tier: SubscriptionTier.PREMIUM,
      hasBiodata: true,
      biodataPrivacy: 'PUBLIC_PREMIUM'
    },
    { 
      id: 'm2', 
      name: 'Samiya Khan', 
      age: 26, 
      location: 'Sylhet', 
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', 
      compatibility: '88%', 
      verificationLevel: 'Verified ID', 
      tier: SubscriptionTier.FREE,
      hasBiodata: false
    },
    { 
      id: 'm3', 
      name: 'Anika Rahman', 
      age: 23, 
      location: 'Chittagong', 
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200', 
      compatibility: '85%', 
      verificationLevel: 'Elite Face-to-Face', 
      tier: SubscriptionTier.VIP,
      hasBiodata: true,
      biodataPrivacy: 'PERMISSION_ONLY'
    },
  ];

  const handleRequestBiodata = (id: string) => {
    setRequestedBiodata(prev => [...prev, id]);
    alert("Request for confidential bio-data sent to the candidate and their manager.");
  };

  const renderVerificationBadge = (level: string) => {
    const isElite = level === 'Elite Face-to-Face';
    const isPremium = level === 'Premium Verified';
    
    return (
      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border transition-all duration-500 ${isElite ? 'bg-black border-amber-500/50 shadow-[0_0_15px_rgba(212,175,55,0.2)]' : isPremium ? 'bg-neutral-900 border-amber-600/30' : 'bg-neutral-950 border-neutral-800'}`}>
        {isElite ? <FiStar size={12} className="text-amber-400 fill-amber-400" /> : <FiCheckCircle size={12} className="text-amber-500" />}
        <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${isElite ? 'gold-text' : isPremium ? 'text-amber-500' : 'text-neutral-400'}`}>
          {level}
        </span>
      </div>
    );
  };

  const BiodataButton = ({ match }: { match: any }) => {
    if (!match.hasBiodata) return null;
    
    if (!isPremiumOrVip) {
      return (
        <Link to="/pricing" className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-neutral-900 text-neutral-500 text-[10px] font-black uppercase tracking-widest border border-neutral-800 hover:text-amber-500 transition-all">
          <FiLock /> Unlock Bio-data
        </Link>
      );
    }

    if (match.biodataPrivacy === 'PUBLIC_PREMIUM') {
      return (
        <button className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-[10px] font-black uppercase tracking-widest hover:bg-amber-500/20 transition-all">
          <FiDownload /> Download Bio-data
        </button>
      );
    }

    const isRequested = requestedBiodata.includes(match.id);

    return (
      <button 
        onClick={() => !isRequested && handleRequestBiodata(match.id)}
        disabled={isRequested}
        className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${isRequested ? 'bg-neutral-900 border-neutral-800 text-neutral-600 cursor-default' : 'bg-black border-amber-500/30 text-amber-500 hover:bg-neutral-900'}`}
      >
        <FiShield /> {isRequested ? 'Permission Pending' : 'Request Bio-data Access'}
      </button>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white italic tracking-tight">Welcome, {user.name}</h1>
          <p className="text-sm text-neutral-500 mt-1">
            <span className="gold-text font-black uppercase tracking-[0.2em] text-[10px]">{user.role.replace('_', ' ')}</span> 
            <span className="mx-3 text-neutral-800">|</span>
            <span className="text-amber-500 font-bold text-[10px] uppercase tracking-[0.2em]">{user.subscription} Member</span>
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {isPremiumOrVip && (
            <Link to="/chat" className="flex items-center justify-center gap-3 bg-amber-500/10 border border-amber-500/30 px-8 py-4 rounded-2xl text-xs font-bold text-amber-500 hover:bg-amber-500/20 transition-all">
              <FiMessageCircle size={18} /> Live Chat
            </Link>
          )}
          <Link to="/profile/edit" className="flex items-center justify-center gap-3 bg-neutral-900 border border-neutral-800 px-8 py-4 rounded-2xl text-xs font-bold hover:bg-neutral-800 transition-all group">
            <FiSettings size={18} className="text-amber-500" /> Edit Profile
          </Link>
          <button onClick={onOpenNotifications} className="flex items-center justify-center gap-3 gold-gradient text-black px-8 py-4 rounded-2xl text-xs font-black shadow-2xl">
            <FiBell size={18} /> Notifications
          </button>
        </div>
      </div>

      {isInternalStaff ? (
        <div className="bg-neutral-900/50 border border-neutral-800 p-10 rounded-[3rem] animate-fade-in">
             <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-serif font-bold text-white italic flex items-center gap-4">
                  <FaUserShield className="text-amber-500" /> Executive Approval Queue
                </h3>
             </div>
             <div className="space-y-4">
                {[
                  { name: 'Arif Rahman', role: 'Premium Member', time: '2 hours ago', status: 'Verification Required' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-black border border-neutral-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6 group hover:border-amber-500/20 transition-all">
                    <div className="flex items-center gap-5">
                       <div className="w-14 h-14 rounded-2xl bg-neutral-900 flex items-center justify-center"><FiUser size={24} className="text-neutral-700" /></div>
                       <div>
                          <h4 className="font-bold text-white text-lg">{item.name}</h4>
                          <span className="text-[10px] font-black gold-text uppercase tracking-widest">{item.role}</span>
                       </div>
                    </div>
                    <div className="flex gap-2">
                       <button className="px-6 py-3 bg-neutral-900 text-neutral-500 rounded-xl text-[10px] font-black uppercase tracking-widest">Audit</button>
                       <button className="px-6 py-3 gold-gradient text-black rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><FiCheckCircle /> Authorize</button>
                    </div>
                  </div>
                ))}
             </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-neutral-900/50 border border-neutral-800 p-10 rounded-[3.5rem]">
              <h3 className="text-3xl font-serif font-bold italic text-white mb-10">Elite Matches <span className="gold-text">For You</span></h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {matches.map((match, i) => (
                  <div key={i} className="group relative rounded-[2.5rem] overflow-hidden bg-black border border-neutral-800 hover:border-amber-500/30 transition-all flex flex-col">
                    <div className="aspect-[4/5] relative">
                       <img src={match.photo} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700" alt="" />
                    </div>
                    <div className="p-8 flex-grow flex flex-col gap-6">
                       <div>
                        <h4 className="font-serif font-bold text-xl text-white mb-2 italic">{match.name}, {match.age}</h4>
                        {renderVerificationBadge(match.verificationLevel)}
                       </div>
                       
                       <div className="space-y-3 mt-auto">
                        <BiodataButton match={match} />
                        <Link to="/chat" className="w-full gold-gradient text-black py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">Secure Chat</Link>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-neutral-900/50 border border-neutral-800 p-10 rounded-[3rem] shadow-2xl">
               <div className="flex items-center gap-4 mb-8">
                  <FiShield className="text-amber-500" size={32} />
                  <h3 className="text-xl font-serif font-bold text-white italic">Vault Security</h3>
               </div>
               <p className="text-neutral-500 text-sm leading-relaxed mb-8">Your profile data is protected with bank-grade encryption.</p>
            </div>
            <div className="bg-amber-500/5 border border-amber-500/20 p-10 rounded-[3rem] text-center">
               <FaRegHandshake className="text-amber-500 mx-auto mb-6" size={48} />
               <h3 className="text-xl font-serif font-bold text-white mb-3 italic">Bespoke Concierge</h3>
               <button className="gold-text font-black text-[10px] uppercase tracking-[0.3em]">Consult Manager</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

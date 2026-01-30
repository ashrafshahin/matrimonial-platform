import React, { useState } from 'react';
import { User, SubscriptionTier } from '../types';
import { FiMessageCircle, FiSend, FiPhone, FiVideo, FiMoreVertical, FiPaperclip, FiSmile, FiShield, FiCheck, FiChevronLeft } from 'react-icons/fi';
import { FaCrown, FaWhatsapp, FaHeadset } from 'react-icons/fa';
import { Link } from 'react-router';

interface ChatProps {
  user: User | null;
}

const Chat: React.FC<ChatProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'matches' | 'concierge'>('matches');
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const contacts = [
    { id: '1', name: 'Nusrat Jahan', status: 'online', lastMsg: 'I enjoyed reading about your family values.', time: '10:30 AM', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100' },
  ];

  const conciergeChat = {
    name: 'Shadi Gold Concierge',
    role: 'Elite Relationship Manager',
    status: 'Always Here',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100'
  };

  const currentContact = activeTab === 'concierge' ? conciergeChat : contacts.find(c => c.id === selectedChat);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setMessage('');
  };

  const isVip = user?.subscription === SubscriptionTier.VIP;

  return (
    <div className="h-[calc(100vh-80px)] flex bg-black overflow-hidden animate-fade-in">
      <div className={`w-full md:w-80 lg:w-96 border-r border-amber-900/20 bg-[#070707] flex flex-col ${selectedChat || activeTab === 'concierge' ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-6 border-b border-amber-900/10">
          <h2 className="text-2xl font-serif font-bold gold-text italic mb-8">Conversations</h2>
          <div className="flex gap-2 bg-black p-1.5 rounded-2xl border border-neutral-900">
            <button 
              onClick={() => { setActiveTab('matches'); setSelectedChat(null); }}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'matches' ? 'gold-gradient text-black' : 'text-neutral-500 hover:text-white'}`}
            >
              Matches
            </button>
            <button 
              onClick={() => { setActiveTab('concierge'); setSelectedChat(null); }}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'concierge' ? 'gold-gradient text-black' : 'text-neutral-500 hover:text-white'}`}
            >
              Concierge
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {activeTab === 'matches' ? (
            <div className="space-y-2">
              {contacts.map((contact) => (
                <div 
                  key={contact.id}
                  onClick={() => setSelectedChat(contact.id)}
                  className={`flex items-center gap-4 p-4 rounded-3xl cursor-pointer border ${selectedChat === contact.id ? 'bg-amber-500/10 border-amber-500/20' : 'border-transparent hover:bg-neutral-900/50'}`}
                >
                  <img src={contact.avatar} className="w-12 h-12 rounded-2xl object-cover" alt="" />
                  <div className="flex-1">
                    <h4 className="font-bold text-white text-sm">{contact.name}</h4>
                    <p className="text-xs text-neutral-500 truncate">{contact.lastMsg}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-3">
              <div onClick={() => setSelectedChat('concierge')} className="p-6 rounded-[2rem] bg-amber-500/5 border border-amber-500/20 cursor-pointer">
                <div className="flex items-center gap-5 mb-6">
                  <img src={conciergeChat.avatar} className="w-14 h-14 rounded-2xl object-cover" alt="" />
                  <div>
                    <h4 className="font-serif font-bold text-lg text-white italic">{conciergeChat.name}</h4>
                    <p className="text-[10px] text-amber-500 font-black uppercase tracking-widest">{conciergeChat.role}</p>
                  </div>
                </div>
                <button className="w-full bg-[#25D366] text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest">
                  <FaWhatsapp className="inline mr-2" /> WhatsApp Direct
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={`flex-1 flex flex-col bg-black relative ${!selectedChat && activeTab !== 'concierge' ? 'hidden md:flex' : 'flex'}`}>
        {currentContact ? (
          <>
            <div className="h-20 border-b border-amber-900/10 flex items-center justify-between px-6 bg-[#080808]/80 backdrop-blur-md">
              <div className="flex items-center gap-5">
                <button onClick={() => setSelectedChat(null)} className="md:hidden text-neutral-400 p-2"><FiChevronLeft size={24} /></button>
                <img src={currentContact.avatar} className="w-10 h-10 rounded-xl object-cover" alt="" />
                <div>
                  <h3 className="font-serif font-bold text-lg text-white italic">{currentContact.name}</h3>
                  <p className="text-[9px] text-neutral-600 font-black uppercase tracking-widest">{currentContact.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <FiPhone className="text-neutral-500 cursor-pointer" />
                <FiVideo className="text-neutral-500 cursor-pointer" />
                <FiMoreVertical className="text-neutral-500 cursor-pointer" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-[#070707]">
              <div className="text-center mb-10">
                <span className="bg-neutral-900 px-6 py-2 rounded-full text-[9px] font-black text-neutral-600 uppercase tracking-widest">Secure AES-256 Encryption</span>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[70%] bg-neutral-900 border border-neutral-800 p-5 rounded-3xl rounded-tl-none text-neutral-300 text-sm">
                  Welcome to Shadi Gold. How can we facilitate your legacy union today?
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-amber-900/10 bg-[#080808]">
              <form onSubmit={sendMessage} className="flex items-center gap-4">
                <FiPaperclip className="text-neutral-600 cursor-pointer" />
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Compose your golden message..." 
                  className="flex-1 bg-black border border-neutral-800 rounded-3xl py-4 px-8 text-white outline-none focus:border-amber-500/50 text-sm"
                />
                <button className="w-14 h-14 gold-gradient text-black rounded-2xl flex items-center justify-center shadow-xl">
                  <FiSend size={24} />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-[#070707]">
            <FiMessageCircle size={64} className="text-neutral-800 mb-8" />
            <h3 className="text-3xl font-serif font-bold text-white mb-4 italic">The <span className="gold-text">Lounge</span></h3>
            <p className="text-neutral-500 max-w-sm mb-12 text-sm leading-relaxed">Select a match to begin elite conversations.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
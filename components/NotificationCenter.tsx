
import React from 'react';
import { FiX, FiMessageSquare, FiHeart, FiShield, FiBell, FiCheck, FiClock } from 'react-icons/fi';
import { Notification, NotificationType } from '../types';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead
}) => {
  if (!isOpen) return null;

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.MESSAGE:
        return <FiMessageSquare className="text-blue-400" size={18} />;
      case NotificationType.INTEREST:
        return <FiHeart className="text-pink-500 fill-pink-500" size={18} />;
      case NotificationType.SYSTEM:
        return <FiShield className="text-amber-500" size={18} />;
      default:
        return <FiBell className="text-neutral-400" size={18} />;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end animate-fade-in">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-[#0d0d0d] border-l border-amber-900/30 h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="p-6 border-b border-amber-900/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FiBell className="text-amber-500" />
            <h2 className="text-xl font-serif font-bold gold-text">Notifications</h2>
          </div>
          <button onClick={onClose} className="text-neutral-500 hover:text-white transition-colors p-2">
            <FiX size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {notifications.length > 0 ? (
            <div className="divide-y divide-amber-900/10">
              {notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-6 transition-colors cursor-pointer hover:bg-white/5 ${!notif.isRead ? 'bg-amber-500/5 border-l-2 border-amber-500' : ''}`}
                  onClick={() => onMarkAsRead(notif.id)}
                >
                  <div className="flex gap-4">
                    <div className="mt-1">{getIcon(notif.type)}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className={`text-sm font-bold ${!notif.isRead ? 'text-white' : 'text-neutral-400'}`}>
                          {notif.title}
                        </h4>
                        {!notif.isRead && (
                          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                        )}
                      </div>
                      <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                        {notif.message}
                      </p>
                      <div className="flex items-center gap-2 mt-3 text-[10px] text-neutral-600 font-medium uppercase tracking-wider">
                        <FiClock size={10} />
                        {notif.timestamp}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-neutral-900 flex items-center justify-center mb-4">
                <FiBell className="text-neutral-700" size={32} />
              </div>
              <h3 className="text-neutral-400 font-medium">All caught up!</h3>
              <p className="text-neutral-600 text-sm mt-2">No new notifications at the moment.</p>
            </div>
          )}
        </div>

        {notifications.length > 0 && (
          <div className="p-6 border-t border-amber-900/10">
            <button 
              onClick={onMarkAllAsRead}
              className="w-full py-3 bg-neutral-900 border border-neutral-800 rounded-xl text-xs font-bold text-amber-500 uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
            >
              <FiCheck size={16} /> Mark all as read
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationCenter;

import React, { useState, useRef, useEffect } from 'react';
import Icon from '../common/Icons';
import { useToast } from '../common/ToastContext';

export default function Header({ notifications = [], onNavigateTab, searchQuery, setSearchQuery }) {
  const { showToast } = useToast();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isAiActive, setIsAiActive] = useState(true);
  const notifRef = useRef(null);
  const searchRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleAi = () => {
    setIsAiActive(!isAiActive);
    showToast(
      !isAiActive ? 'Autonomous Placement Agents Activated' : 'Autonomous Placement Agents Paused',
      !isAiActive ? 'success' : 'warning'
    );
  };

  return (
    <header className="fixed top-0 right-0 left-64 h-16 glass-header flex items-center justify-between px-6 z-30 transition-all duration-300">
      {/* Left: Title & Agent Status */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Campus Placement Operations</span>
            <span className="badge badge-info text-[11px] font-semibold py-0.5">AI Autonomous</span>
          </h1>
          <p className="text-xs text-slate-500 font-medium hidden sm:block">
            Fall 2024 Placement Drive • Automated Operations
          </p>
        </div>

        {/* Live Agent Status Pulse Pill */}
        <button
          onClick={handleToggleAi}
          className={`hidden lg:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            isAiActive
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
              : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
          }`}
          title="Click to toggle autonomous agents"
        >
          <span className={`w-2 h-2 rounded-full ${isAiActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
          <span>{isAiActive ? '5 Agents Active' : 'Agents Paused'}</span>
        </button>
      </div>

      {/* Right: Search, Notifications, Profile */}
      <div className="flex items-center gap-4">
        {/* Search Bar with Quick Autocomplete */}
        <div ref={searchRef} className="relative hidden md:block">
          <div className="flex items-center bg-slate-100/90 border border-slate-200/80 rounded-xl px-3.5 py-1.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition-all">
            <Icon name="search" className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search students, JDs, skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none text-xs text-slate-800 placeholder-slate-400 w-48 lg:w-64"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-0.5 text-slate-400 hover:text-slate-600">
                <Icon name="x" className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Notification Bell with Dropdown */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            aria-label="Open notifications"
          >
            <Icon name="bell" className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Drawer */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 animate-slide-up">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900">Recent Alerts</h4>
                  <span className="badge badge-info text-[10px]">{unreadCount} New</span>
                </div>
                <button
                  onClick={() => {
                    setShowNotifications(false);
                    onNavigateTab?.('notifications');
                  }}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  View All
                </button>
              </div>

              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {notifications.slice(0, 4).map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                      notif.read ? 'bg-white border-slate-100 text-slate-600' : 'bg-indigo-50/50 border-indigo-100 text-slate-800 font-medium'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="p-1.5 rounded-lg bg-white border border-slate-200 text-indigo-600 flex-shrink-0">
                        <Icon name={notif.type.includes('conflict') ? 'alert-triangle' : notif.type.includes('offer') ? 'award' : 'calendar'} className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{notif.title}</p>
                        <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5">{notif.message}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{notif.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            DS
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-bold text-slate-900 leading-tight">Dr. Sharma</p>
            <p className="text-[10px] font-semibold text-indigo-600">Head of Placement</p>
          </div>
        </div>
      </div>
    </header>
  );
}

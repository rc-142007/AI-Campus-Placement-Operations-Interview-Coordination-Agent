import React, { useState } from 'react';
import Icon from '../common/Icons';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', badge: null },
    { id: 'pipeline', label: 'Placement Pipeline', icon: 'pipeline', badge: '6 Stages' },
    { id: 'interviews', label: 'Interview Schedule', icon: 'calendar', badge: '14' },
    { id: 'analytics', label: 'Analytics & Gaps', icon: 'analytics', badge: null },
    { id: 'notifications', label: 'Alerts & Conflicts', icon: 'bell', badge: '2' },
    { id: 'agents', label: 'Autonomous Agents', icon: 'agent', badge: '5 Active' },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-slate-900 border-r border-slate-800 text-white transition-all duration-300 z-40 flex flex-col ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/80 bg-slate-950/40">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Icon name="agent" className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold tracking-tight text-white leading-none">AutoPlacement</h2>
              <span className="text-[10px] text-indigo-400 font-semibold tracking-wider uppercase">AI Agent Hub</span>
            </div>
          </div>
        )}

        {isCollapsed && (
          <div className="w-8 h-8 mx-auto rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <Icon name="agent" className="w-5 h-5" />
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ${isCollapsed ? 'hidden' : 'block'}`}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Icon name="chevron-left" className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="p-3 space-y-1.5 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all duration-150 cursor-pointer group relative ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon
                name={item.icon}
                className={`w-4 h-4 transition-transform group-hover:scale-110 flex-shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'
                }`}
              />
              {!isCollapsed && <span className="flex-1 text-left truncate">{item.label}</span>}
              {!isCollapsed && item.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isActive
                      ? 'bg-indigo-700/80 text-white'
                      : item.id === 'notifications'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Toggle button in collapsed mode */}
      {isCollapsed && (
        <div className="p-3 flex justify-center border-t border-slate-800">
          <button
            onClick={() => setIsCollapsed(false)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            title="Expand sidebar"
          >
            <Icon name="chevron-right" className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Quick Agent System Health Badge */}
      {!isCollapsed && (
        <div className="p-4 m-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
              <Icon name="shield-check" className="w-3.5 h-3.5 text-emerald-400" />
              Agent Core Status
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="space-y-1.5 text-[11px] text-slate-400 font-medium">
            <div className="flex justify-between">
              <span>Verified Eligibility</span>
              <span className="text-emerald-400 font-bold">100%</span>
            </div>
            <div className="flex justify-between">
              <span>Matching Engine</span>
              <span className="text-indigo-300 font-bold">Optimal</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

import React, { useState } from 'react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'pipeline', label: 'Placement Pipeline', icon: '🔄' },
    { id: 'interviews', label: 'Interview Schedule', icon: '📅' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'agents', label: 'Agent Activity', icon: '🤖' },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-neutral-900 to-neutral-800 text-white transition-all duration-300 z-50 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-6 flex items-center justify-between border-b border-neutral-700">
        {!isCollapsed && (
          <h1 className="text-xl font-bold tracking-tight">TPO Dashboard</h1>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-neutral-700 rounded-lg transition-colors"
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-neutral-300 hover:bg-neutral-700'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            {!isCollapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Quick Stats */}
      {!isCollapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-neutral-700 bg-neutral-800/50">
          <div className="text-xs text-neutral-400 mb-3">Quick Stats</div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Active JDs</span>
              <span className="font-bold">18</span>
            </div>
            <div className="flex justify-between">
              <span>Pending</span>
              <span className="font-bold">24</span>
            </div>
            <div className="flex justify-between">
              <span>Today's Int.</span>
              <span className="font-bold">12</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

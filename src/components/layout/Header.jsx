import React, { useState } from 'react';

export default function Header() {
  const [notificationCount, setNotificationCount] = useState(2);

  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-8 z-40">
      <div>
        <h2 className="text-xl font-semibold text-neutral-900">Campus Placement Operations</h2>
        <p className="text-xs text-neutral-500 mt-1">August 21, 2024</p>
      </div>

      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-neutral-100 rounded-lg px-4 py-2 focus-within:bg-neutral-50 transition-colors">
          <input
            type="text"
            placeholder="Search students, companies..."
            className="bg-transparent outline-none text-sm placeholder-neutral-500 w-48"
          />
          <span className="text-neutral-400">🔍</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 hover:bg-neutral-100 rounded-lg transition-colors">
          <span className="text-xl">🔔</span>
          {notificationCount > 0 && (
            <span className="absolute top-0 right-0 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {notificationCount}
            </span>
          )}
        </button>

        {/* User Menu */}
        <div className="flex items-center gap-3 pl-6 border-l border-neutral-200">
          <div>
            <p className="text-sm font-medium text-neutral-900">Dr. Sharma</p>
            <p className="text-xs text-neutral-500">TPO</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
            DS
          </div>
        </div>
      </div>
    </header>
  );
}

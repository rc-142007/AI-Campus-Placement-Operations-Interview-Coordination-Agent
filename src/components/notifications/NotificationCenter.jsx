import React, { useState } from 'react';

export default function NotificationCenter({ notifications }) {
  const [filter, setFilter] = useState('all');

  const typeIcons = {
    interview_scheduled: '📅',
    offer_generated: '🎉',
    eligibility_check: '✓',
    conflict_alert: '🚨',
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : filter === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications.filter(n => n.type === filter);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-neutral-900">Notifications</h3>
        <button className="text-sm text-blue-600 hover:underline">Mark all as read</button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4 pb-4 border-b border-neutral-200 overflow-x-auto">
        {['all', 'unread', 'interview_scheduled', 'offer_generated'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap px-3 py-1 rounded text-sm font-medium transition-colors ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            {f === 'all' ? 'All' : f === 'unread' ? 'Unread' : f.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map(notif => (
            <div
              key={notif.id}
              className={`p-4 rounded-lg border transition-all ${
                notif.read
                  ? 'bg-white border-neutral-200'
                  : 'bg-blue-50 border-blue-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{typeIcons[notif.type]}</span>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h4 className="font-semibold text-sm text-neutral-900">{notif.title}</h4>
                    {!notif.read && <span className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></span>}
                  </div>
                  <p className="text-sm text-neutral-700 mt-1">{notif.message}</p>
                  <p className="text-xs text-neutral-500 mt-2">{notif.timestamp}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-neutral-500">No notifications</p>
          </div>
        )}
      </div>
    </div>
  );
}

import React from 'react';

export default function AgentActivityFeed({ activities }) {
  const agents = {
    'Eligibility Agent': '✓',
    'Matching Agent': '🎯',
    'Scheduling Agent': '⏳',
    'Negotiation Agent': '💬',
    'Notification Agent': '📧',
  };

  return (
    <div className="card">
      <h3 className="font-semibold text-neutral-900 mb-4">Agent Activity Feed</h3>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {activities.map((activity) => (
          <div key={activity.id} className="pb-4 border-b border-neutral-200 last:border-b-0">
            <div className="flex items-start gap-3">
              <div className="text-2xl">{agents[activity.agent] || activity.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-sm text-neutral-900">{activity.agent}</h4>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    activity.status === 'completed' 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {activity.status === 'completed' ? '✓ Complete' : '⏳ In Progress'}
                  </span>
                </div>
                <p className="text-sm text-neutral-700 mt-1">{activity.action}</p>
                <p className="text-xs text-neutral-600 mt-1">{activity.details}</p>
                <p className="text-xs text-neutral-500 mt-2">{activity.timestamp}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-4 btn-ghost w-full text-sm">View All Activity</button>
    </div>
  );
}

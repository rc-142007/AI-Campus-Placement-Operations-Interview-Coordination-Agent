import React from 'react';

export default function InterviewScheduleCard({ interview }) {
  const getRoundColor = (round) => {
    const colors = {
      1: 'bg-blue-100 text-blue-700',
      2: 'bg-indigo-100 text-indigo-700',
      3: 'bg-purple-100 text-purple-700',
    };
    return colors[round] || 'bg-neutral-100 text-neutral-700';
  };

  return (
    <div className="card-compact">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-neutral-900 text-sm">{interview.studentName}</h4>
          <p className="text-xs text-neutral-600">{interview.company}</p>
        </div>
        <span className={`badge ${getRoundColor(interview.round)}`}>Round {interview.round}</span>
      </div>

      <div className="space-y-2 text-sm mb-4">
        <div className="flex items-center gap-2">
          <span className="text-neutral-600">📅</span>
          <span className="text-neutral-900">{interview.scheduledTime}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-neutral-600">🏢</span>
          <span className="text-neutral-900">Room {interview.roomNo}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-neutral-600">👥</span>
          <span className="text-neutral-900">{interview.panel.join(', ')}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-neutral-600">⏱️</span>
          <span className="text-neutral-900">{interview.duration}</span>
        </div>
      </div>

      <div className="flex gap-2 pt-3 border-t border-neutral-200">
        <button className="btn-ghost text-xs flex-1">Reschedule</button>
        <button className="btn-primary text-xs flex-1">Confirm</button>
      </div>
    </div>
  );
}

import React from 'react';

export default function ConflictAlert({ conflict }) {
  const severityConfig = {
    high: { bg: 'bg-rose-50', border: 'border-rose-200', icon: '🚨' },
    medium: { bg: 'bg-amber-50', border: 'border-amber-200', icon: '⚠️' },
    low: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'ℹ️' },
  };

  const config = severityConfig[conflict.severity] || severityConfig.medium;

  return (
    <div className={`${config.bg} border ${config.border} rounded-lg p-4 mb-3`}>
      <div className="flex items-start gap-3">
        <div className="text-2xl">{config.icon}</div>
        <div className="flex-1">
          <h4 className="font-semibold text-neutral-900 text-sm mb-1">{conflict.title}</h4>
          <p className="text-sm text-neutral-700 mb-3">{conflict.description}</p>
          
          <div className="bg-white/50 rounded p-3 mb-3 border border-neutral-200">
            <p className="text-xs font-medium text-neutral-600 mb-1">Suggested Resolution</p>
            <p className="text-sm text-neutral-900">{conflict.suggestedResolution}</p>
          </div>

          <div className="flex gap-2">
            <button className="btn-primary text-xs">Apply Resolution</button>
            <button className="btn-secondary text-xs">Review Details</button>
            <button className="btn-ghost text-xs">Dismiss</button>
          </div>
        </div>
      </div>
    </div>
  );
}

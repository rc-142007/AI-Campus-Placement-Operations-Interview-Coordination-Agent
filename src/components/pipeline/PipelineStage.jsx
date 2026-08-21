import React from 'react';

export default function PipelineStage({ stage, count, icon, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-3 p-4 rounded-lg transition-all duration-300 ${
        isActive
          ? 'bg-blue-600 text-white shadow-lg'
          : 'bg-white text-neutral-600 border border-neutral-200 hover:border-blue-600'
      }`}
    >
      <div className="text-3xl">{icon}</div>
      <div className="text-center">
        <p className={`text-sm font-semibold ${!isActive && 'text-neutral-900'}`}>{stage}</p>
        <p className={`text-2xl font-bold mt-1 ${isActive ? 'text-white' : 'text-blue-600'}`}>
          {count}
        </p>
      </div>
    </button>
  );
}

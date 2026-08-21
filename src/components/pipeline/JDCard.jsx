import React from 'react';

export default function JDCard({ jd }) {
  const fillPercentage = (jd.filled / jd.positions) * 100;

  const stageColors = {
    'eligibility': 'bg-amber-100 text-amber-700',
    'matching': 'bg-blue-100 text-blue-700',
    'scheduling': 'bg-indigo-100 text-indigo-700',
    'interview': 'bg-rose-100 text-rose-700',
    'offer': 'bg-emerald-100 text-emerald-700',
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-neutral-900 mb-1">{jd.title}</h3>
          <p className="text-sm text-neutral-600">{jd.company}</p>
        </div>
        <span className={`badge ${stageColors[jd.stage]}`}>{jd.stage}</span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-neutral-600 mb-1">Experience</p>
          <p className="font-semibold text-sm">{jd.experience}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-600 mb-1">CTC</p>
          <p className="font-semibold text-sm">{jd.ctc}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-600 mb-1">Location</p>
          <p className="font-semibold text-sm">{jd.location}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-600 mb-1">Min CGPA</p>
          <p className="font-semibold text-sm">{jd.eligibility.minCGPA}</p>
        </div>
      </div>

      {/* Positions Fill Progress */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs font-medium text-neutral-600">Positions Filled</p>
          <p className="text-sm font-bold text-blue-600">{jd.filled}/{jd.positions}</p>
        </div>
        <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500"
            style={{ width: `${fillPercentage}%` }}
          />
        </div>
      </div>

      {/* Skills */}
      <div className="mb-4">
        <p className="text-xs font-medium text-neutral-600 mb-2">Required Skills</p>
        <div className="flex flex-wrap gap-2">
          {jd.skills.slice(0, 3).map((skill, idx) => (
            <span key={idx} className="badge badge-info text-xs">
              {skill}
            </span>
          ))}
          {jd.skills.length > 3 && (
            <span className="badge bg-neutral-100 text-neutral-700 text-xs">
              +{jd.skills.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Applicants */}
      <div className="flex justify-between pt-4 border-t border-neutral-200">
        <div>
          <p className="text-xs text-neutral-600">Applied</p>
          <p className="font-semibold">{jd.appliedCount}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-600">Selected</p>
          <p className="font-semibold text-emerald-600">{jd.selectedCount}</p>
        </div>
        <button className="btn-primary text-sm ml-auto">View Details</button>
      </div>
    </div>
  );
}

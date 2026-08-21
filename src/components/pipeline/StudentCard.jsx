import React from 'react';

export default function StudentCard({ student, jd }) {
  const matchData = student.matchedJDs.find(m => m.jdId === jd?.id);
  const matchScore = matchData?.matchScore || 0;
  const matchReason = matchData?.reason || '';

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getScoreBgColor = (score) => {
    if (score >= 90) return 'bg-emerald-50';
    if (score >= 75) return 'bg-blue-50';
    if (score >= 60) return 'bg-amber-50';
    return 'bg-rose-50';
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-neutral-900">{student.name}</h3>
          <p className="text-sm text-neutral-600">{student.specialization} • CGPA: {student.cgpa}</p>
        </div>
        {matchData && (
          <div className={`flex flex-col items-center justify-center w-14 h-14 rounded-lg ${getScoreBgColor(matchScore)}`}>
            <p className={`text-2xl font-bold ${getScoreColor(matchScore)}`}>{matchScore}%</p>
            <p className="text-xs text-neutral-500">Match</p>
          </div>
        )}
      </div>

      {/* Skills */}
      <div className="mb-4">
        <p className="text-xs font-medium text-neutral-600 mb-2">Skills</p>
        <div className="flex flex-wrap gap-1">
          {student.skills.slice(0, 4).map((skill, idx) => (
            <span key={idx} className="badge badge-info text-xs">
              {skill}
            </span>
          ))}
          {student.skills.length > 4 && (
            <span className="badge bg-neutral-100 text-neutral-700 text-xs">
              +{student.skills.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Match Reason */}
      {matchReason && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-neutral-600 mb-1">Why this student?</p>
          <p className="text-sm text-neutral-900">{matchReason}</p>
        </div>
      )}

      {/* Status & Actions */}
      <div className="flex justify-between items-center pt-4 border-t border-neutral-200">
        <div>
          <p className="text-xs text-neutral-600">Resume Score</p>
          <p className="font-semibold">{student.resumeScore}/100</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost text-sm">View Profile</button>
          <button className="btn-primary text-sm">Schedule Interview</button>
        </div>
      </div>
    </div>
  );
}

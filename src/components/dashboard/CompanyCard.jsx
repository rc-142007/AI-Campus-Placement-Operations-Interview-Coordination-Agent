import React from 'react';

export default function CompanyCard({ company }) {
  const isActive = company.status === 'active';

  return (
    <div className="card-compact hover:shadow-xl">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-4xl">{company.logo}</div>
          <div>
            <h3 className="font-semibold text-neutral-900 text-sm">{company.name}</h3>
            <p className={`text-xs font-medium ${isActive ? 'text-emerald-600' : 'text-amber-600'}`}>
              {isActive ? '● Active' : '● Paused'}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-600">Active JDs:</span>
          <span className="font-semibold">{company.activeJDs}/{company.jdCount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">Matches:</span>
          <span className="font-semibold">{company.totalMatches}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">Offers:</span>
          <span className="font-semibold text-emerald-600">{company.offersGenerated}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">Avg CTC:</span>
          <span className="font-semibold">{company.avgCTC}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-neutral-200">
        <button className="btn-ghost w-full text-sm">View Details →</button>
      </div>
    </div>
  );
}

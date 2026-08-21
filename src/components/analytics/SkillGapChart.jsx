import React from 'react';

export default function SkillGapAnalytics({ skillGaps }) {
  const maxGap = Math.max(...skillGaps.map(s => s.gap));

  return (
    <div className="card">
      <h3 className="font-semibold text-neutral-900 mb-6">Skill Gap Analysis</h3>

      <div className="space-y-5">
        {skillGaps.map((skill, idx) => {
          const gapPercentage = (skill.gap / skill.demand) * 100;
          const supplyPercentage = (skill.supply / skill.demand) * 100;

          return (
            <div key={idx}>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-neutral-900 text-sm">{skill.skill}</h4>
                <div className="flex gap-4 text-xs">
                  <span className="text-neutral-600">Demand: <span className="font-semibold text-neutral-900">{skill.demand}</span></span>
                  <span className="text-neutral-600">Supply: <span className="font-semibold text-emerald-600">{skill.supply}</span></span>
                  <span className="text-neutral-600">Gap: <span className="font-semibold text-rose-600">{skill.gap}</span></span>
                </div>
              </div>

              <div className="relative h-6 bg-neutral-200 rounded-full overflow-hidden">
                {/* Supply bar */}
                <div
                  className="h-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${supplyPercentage}%` }}
                />
                {/* Gap indicator */}
                <div
                  className="absolute top-0 h-full w-1 bg-rose-500"
                  style={{ left: `${supplyPercentage}%` }}
                />
              </div>

              <p className="text-xs text-neutral-500 mt-1">
                {gapPercentage.toFixed(0)}% gap • {supplyPercentage.toFixed(0)}% filled
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-neutral-200">
        <p className="text-sm text-neutral-600 mb-3">
          <span className="font-medium">Action Items:</span> Focus on upskilling students in ML and AWS to reduce gaps
        </p>
        <button className="btn-primary text-sm">View Recommendations</button>
      </div>
    </div>
  );
}

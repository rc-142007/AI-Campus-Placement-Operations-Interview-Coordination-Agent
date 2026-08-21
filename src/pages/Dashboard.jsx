import React, { useState } from 'react';
import KPICard from '../components/dashboard/KPICard';
import CompanyCard from '../components/dashboard/CompanyCard';
import PipelineStage from '../components/pipeline/PipelineStage';
import JDCard from '../components/pipeline/JDCard';
import StudentCard from '../components/pipeline/StudentCard';
import InterviewScheduleCard from '../components/pipeline/ScheduleCard';
import ConflictAlert from '../components/notifications/ConflictAlert';
import AgentActivityFeed from '../components/feed/AgentActivityFeed';
import NotificationCenter from '../components/notifications/NotificationCenter';
import SkillGapAnalytics from '../components/analytics/SkillGapChart';
import { mockPlacementData } from '../data/mockData';

export default function Dashboard({ activeTab }) {
  const [selectedPipelineStage, setSelectedPipelineStage] = useState(null);

  // Dashboard Tab
  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-6">
        {/* KPI Overview */}
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard
              icon="👥"
              label="Total Students"
              value={mockPlacementData.overview.totalStudents}
              subtext={`${mockPlacementData.overview.registeredStudents} registered`}
              trend={5}
              color="blue"
            />
            <KPICard
              icon="✓"
              label="Placed"
              value={mockPlacementData.overview.placedStudents}
              subtext={`${mockPlacementData.overview.placementRate}% placement rate`}
              trend={8.5}
              color="green"
            />
            <KPICard
              icon="📊"
              label="Avg Package"
              value={mockPlacementData.overview.averagePackage}
              subtext={`High: ${mockPlacementData.overview.highestPackage}`}
              trend={3}
              color="amber"
            />
            <KPICard
              icon="🎯"
              label="Active JDs"
              value={mockPlacementData.overview.activeJDs}
              subtext={`${mockPlacementData.overview.completedJDs} completed`}
              trend={-2}
              color="rose"
            />
          </div>
        </div>

        {/* Companies & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Companies */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Active Companies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockPlacementData.companies.map(company => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          </div>

          {/* Agent Activity */}
          <div>
            <AgentActivityFeed activities={mockPlacementData.agentActivity.slice(0, 4)} />
          </div>
        </div>
      </div>
    );
  }

  // Pipeline Tab
  if (activeTab === 'pipeline') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-neutral-900">Placement Pipeline</h2>

        {/* Pipeline Stages */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <PipelineStage
            stage="JD"
            count={mockPlacementData.overview.activeJDs}
            icon="📋"
            isActive={selectedPipelineStage === 'jd'}
            onClick={() => setSelectedPipelineStage(selectedPipelineStage === 'jd' ? null : 'jd')}
          />
          <PipelineStage
            stage="Eligibility"
            count={mockPlacementData.overview.registeredStudents}
            icon="✓"
            isActive={selectedPipelineStage === 'eligibility'}
            onClick={() => setSelectedPipelineStage(selectedPipelineStage === 'eligibility' ? null : 'eligibility')}
          />
          <PipelineStage
            stage="Matching"
            count={142}
            icon="🎯"
            isActive={selectedPipelineStage === 'matching'}
            onClick={() => setSelectedPipelineStage(selectedPipelineStage === 'matching' ? null : 'matching')}
          />
          <PipelineStage
            stage="Scheduling"
            count={98}
            icon="📅"
            isActive={selectedPipelineStage === 'scheduling'}
            onClick={() => setSelectedPipelineStage(selectedPipelineStage === 'scheduling' ? null : 'scheduling')}
          />
          <PipelineStage
            stage="Interview"
            count={mockPlacementData.interviews.length}
            icon="💬"
            isActive={selectedPipelineStage === 'interview'}
            onClick={() => setSelectedPipelineStage(selectedPipelineStage === 'interview' ? null : 'interview')}
          />
          <PipelineStage
            stage="Offers"
            count={mockPlacementData.overview.totalOffers}
            icon="🎊"
            isActive={selectedPipelineStage === 'offers'}
            onClick={() => setSelectedPipelineStage(selectedPipelineStage === 'offers' ? null : 'offers')}
          />
        </div>

        {/* Pipeline Details */}
        {selectedPipelineStage === 'jd' && (
          <div>
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Active Job Descriptions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockPlacementData.jds.map(jd => (
                <JDCard key={jd.id} jd={jd} />
              ))}
            </div>
          </div>
        )}

        {selectedPipelineStage === 'matching' && (
          <div>
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Student Matches</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockPlacementData.students.map(student => (
                <StudentCard key={student.id} student={student} jd={mockPlacementData.jds[0]} />
              ))}
            </div>
          </div>
        )}

        {selectedPipelineStage === 'interview' && (
          <div>
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Interview Schedule</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockPlacementData.interviews.map(interview => (
                <InterviewScheduleCard key={interview.id} interview={interview} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Interviews Tab
  if (activeTab === 'interviews') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-neutral-900">Interview Schedule</h2>

        {/* Conflict Alerts */}
        <div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-3">Active Alerts</h3>
          {mockPlacementData.conflictAlerts.map(alert => (
            <ConflictAlert key={alert.id} conflict={alert} />
          ))}
        </div>

        {/* Interview Cards */}
        <div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Scheduled Interviews</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockPlacementData.interviews.map(interview => (
              <InterviewScheduleCard key={interview.id} interview={interview} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Analytics Tab
  if (activeTab === 'analytics') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-neutral-900">Analytics & Insights</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SkillGapAnalytics skillGaps={mockPlacementData.skillGaps} />

          {/* Placement Funnel */}
          <div className="card">
            <h3 className="font-semibold text-neutral-900 mb-6">Placement Funnel</h3>
            <div className="space-y-4">
              {[
                { label: 'Registered', count: mockPlacementData.overview.registeredStudents, percent: 100 },
                { label: 'Eligible', count: 345, percent: 89 },
                { label: 'Applied', count: 287, percent: 74 },
                { label: 'Selected', count: 156, percent: 40 },
                { label: 'Placed', count: mockPlacementData.overview.placedStudents, percent: 40 },
              ].map((stage, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <p className="font-medium text-neutral-900 text-sm">{stage.label}</p>
                    <p className="text-sm font-bold text-blue-600">{stage.count}</p>
                  </div>
                  <div className="w-full h-3 bg-neutral-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-indigo-600"
                      style={{ width: `${stage.percent}%` }}
                    />
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">{stage.percent}% of registered</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Notifications Tab
  if (activeTab === 'notifications') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-neutral-900">Notification Center</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <NotificationCenter notifications={mockPlacementData.notifications} />
          </div>
          <div>
            <div className="card">
              <h3 className="font-semibold text-neutral-900 mb-4">Notification Preferences</h3>
              <div className="space-y-3">
                {['Interview Scheduled', 'Offers', 'Eligibility Updates', 'Conflicts'].map(pref => (
                  <label key={pref} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-sm text-neutral-700">{pref}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Agents Tab
  if (activeTab === 'agents') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-neutral-900">Agent Activity Monitor</h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          {[
            { name: 'Eligibility', icon: '✓', count: 45 },
            { name: 'Matching', icon: '🎯', count: 38 },
            { name: 'Scheduling', icon: '📅', count: 12 },
            { name: 'Negotiation', icon: '💬', count: 3 },
            { name: 'Notification', icon: '📧', count: 45 },
          ].map(agent => (
            <div key={agent.name} className="card text-center">
              <div className="text-4xl mb-2">{agent.icon}</div>
              <h3 className="font-semibold text-neutral-900 text-sm mb-1">{agent.name}</h3>
              <p className="text-2xl font-bold text-blue-600">{agent.count}</p>
              <p className="text-xs text-neutral-600">tasks processed</p>
            </div>
          ))}
        </div>

        <AgentActivityFeed activities={mockPlacementData.agentActivity} />
      </div>
    );
  }

  return null;
}

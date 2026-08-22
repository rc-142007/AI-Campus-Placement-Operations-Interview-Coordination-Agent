import React, { useState, useMemo, useRef } from 'react';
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
import PlacementFunnel from '../components/analytics/PlacementFunnel';
import JDDetailModal from '../components/modals/JDDetailModal';
import StudentDetailModal from '../components/modals/StudentDetailModal';
import ScheduleModal from '../components/modals/ScheduleModal';
import ConflictResolverModal from '../components/modals/ConflictResolverModal';
import AgentWorkflowModal from '../components/modals/AgentWorkflowModal';
import Icon from '../components/common/Icons';
import { useToast } from '../components/common/ToastContext';
import { useStaggerEntrance } from '../animations/useGsapAnimations';
import { mockPlacementData } from '../data/mockData';

export default function Dashboard({ activeTab, setActiveTab, searchQuery = '' }) {
  const { showToast } = useToast();
  const dashboardContainerRef = useRef(null);

  // Selected sub-states
  const [selectedPipelineStage, setSelectedPipelineStage] = useState('jd');
  const [selectedJD, setSelectedJD] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [schedulingData, setSchedulingData] = useState(null);
  const [resolvingConflict, setResolvingConflict] = useState(null);
  const [agentWorkflowModal, setAgentWorkflowModal] = useState(null);

  // Dynamic state that responds to user actions
  const [interviews, setInterviews] = useState(mockPlacementData.interviews);
  const [conflicts, setConflicts] = useState(mockPlacementData.conflictAlerts);
  const [notifications, setNotifications] = useState(mockPlacementData.notifications);
  const [agentActivity, setAgentActivity] = useState(mockPlacementData.agentActivity);

  // Search filtering
  const query = searchQuery.toLowerCase().trim();

  const filteredJDs = useMemo(() => {
    if (!query) return mockPlacementData.jds;
    return mockPlacementData.jds.filter(
      (jd) =>
        jd.title.toLowerCase().includes(query) ||
        jd.company.toLowerCase().includes(query) ||
        jd.skills.some((s) => s.toLowerCase().includes(query))
    );
  }, [query]);

  const filteredStudents = useMemo(() => {
    if (!query) return mockPlacementData.students;
    return mockPlacementData.students.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.specialization.toLowerCase().includes(query) ||
        s.skills.some((sk) => sk.toLowerCase().includes(query))
    );
  }, [query]);

  const filteredCompanies = useMemo(() => {
    if (!query) return mockPlacementData.companies;
    return mockPlacementData.companies.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.industry.toLowerCase().includes(query)
    );
  }, [query]);

  // GSAP Stagger Entrance for all cards & tabs
  useStaggerEntrance(dashboardContainerRef, '.animate-card', `${activeTab}-${selectedPipelineStage}-${query}`);

  // Actions
  const handleResolveConflict = (conflictId) => {
    setConflicts((prev) => prev.filter((c) => c.id !== conflictId));
    setNotifications((prev) =>
      prev.map((n) => (n.type === 'conflict_alert' ? { ...n, read: true } : n))
    );
  };

  const handleDismissConflict = (conflictId) => {
    setConflicts((prev) => prev.filter((c) => c.id !== conflictId));
    showToast('Conflict alert dismissed', 'info');
  };

  const handleConfirmInterview = (interview) => {
    showToast(`Interview confirmed for ${interview.studentName} (${interview.company})`, 'success');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleAgentCompleted = () => {
    const newAct = {
      id: `act-${Date.now()}`,
      agent: agentWorkflowModal || 'Matching Agent',
      action: 'Completed autonomous matching run',
      details: 'Evaluated 45 candidates and synced calendar invites.',
      timestamp: 'Just now',
      status: 'completed',
    };
    setAgentActivity((prev) => [newAct, ...prev]);
  };

  return (
    <div ref={dashboardContainerRef} className="space-y-8 pb-12">
      {/* Search Filter Notice if searching */}
      {query && (
        <div className="p-3.5 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center justify-between text-xs text-indigo-900 font-medium">
          <div className="flex items-center gap-2">
            <Icon name="search" className="w-4 h-4 text-indigo-600" />
            <span>
              Showing search results matching: <strong>"{searchQuery}"</strong> ({filteredStudents.length} candidates, {filteredJDs.length} JDs, {filteredCompanies.length} companies)
            </span>
          </div>
        </div>
      )}

      {/* DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8">
          {/* Top KPI Metrics Row */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Executive Placement Summary</h2>
                <p className="text-xs text-slate-500 font-medium">Real-Time Autonomous Agent Metrics & Batch Statistics</p>
              </div>
              <button
                onClick={() => setAgentWorkflowModal('Matching Agent')}
                className="btn-primary text-xs py-1.5 px-3.5"
              >
                <Icon name="sparkles" className="w-3.5 h-3.5" />
                Run AI Auto-Match
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard
                icon="users"
                label="Total Batch Strength"
                value={mockPlacementData.overview.totalStudents}
                subtext={`${mockPlacementData.overview.registeredStudents} candidates registered`}
                trend={4.8}
                color="blue"
                onClick={() => {
                  setSelectedPipelineStage('eligibility');
                  setActiveTab('pipeline');
                }}
              />
              <KPICard
                icon="check-circle"
                label="Students Placed"
                value={mockPlacementData.overview.placedStudents}
                subtext={`${mockPlacementData.overview.placementRate}% placement percentage`}
                trend={12.4}
                color="green"
                onClick={() => {
                  setSelectedPipelineStage('offers');
                  setActiveTab('pipeline');
                }}
              />
              <KPICard
                icon="dollar"
                label="Average Package"
                value={mockPlacementData.overview.averagePackage}
                subtext={`Highest CTC: ${mockPlacementData.overview.highestPackage}`}
                trend={6.2}
                color="amber"
                onClick={() => setActiveTab('analytics')}
              />
              <KPICard
                icon="briefcase"
                label="Active JDs & Drives"
                value={mockPlacementData.overview.activeJDs}
                subtext={`${mockPlacementData.overview.completedJDs} hiring drives completed`}
                trend={2.5}
                color="rose"
                onClick={() => {
                  setSelectedPipelineStage('jd');
                  setActiveTab('pipeline');
                }}
              />
            </div>
          </div>

          {/* Active Conflicts Notification Banner if present */}
          {conflicts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Icon name="alert-triangle" className="w-4 h-4 text-rose-600" />
                  <span>Action Required: Autonomous Conflict Alerts ({conflicts.length})</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {conflicts.map((conflict) => (
                  <ConflictAlert
                    key={conflict.id}
                    conflict={conflict}
                    onResolve={(c) => setResolvingConflict(c)}
                    onDismiss={handleDismissConflict}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Active Companies & Agent Activity Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Companies */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Active Recruiting Partners</h3>
                  <p className="text-xs text-slate-500">Tier 1 and Super Dream corporate recruitment partners</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedPipelineStage('jd');
                    setActiveTab('pipeline');
                  }}
                  className="btn-ghost text-xs font-bold"
                >
                  View All JDs →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCompanies.map((company) => (
                  <CompanyCard
                    key={company.id}
                    company={company}
                    onSelect={(c) => {
                      const matchedJD = mockPlacementData.jds.find((j) => j.companyId === c.id);
                      if (matchedJD) {
                        setSelectedJD(matchedJD);
                      } else {
                        showToast(`Opened hiring dashboard for ${c.name}`, 'info');
                      }
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right: Live Agent Activity */}
            <div>
              <AgentActivityFeed
                activities={agentActivity}
                onTriggerAgent={() => setAgentWorkflowModal('Matching Agent')}
                onViewAll={() => setActiveTab('agents')}
              />
            </div>
          </div>
        </div>
      )}

      {/* PIPELINE TAB */}
      {activeTab === 'pipeline' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">End-to-End Placement Pipeline</h2>
              <p className="text-xs text-slate-500 font-medium">
                Click any stage to filter candidates, interview slots, and active corporate drives
              </p>
            </div>
            <button
              onClick={() => setAgentWorkflowModal('Scheduling Agent')}
              className="btn-primary text-xs py-1.5 px-3.5 self-start sm:self-auto"
            >
              <Icon name="calendar" className="w-3.5 h-3.5" />
              Batch Schedule Interviews
            </button>
          </div>

          {/* 6 Interactive Pipeline Stages */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <PipelineStage
              stage="1. JD Intake"
              count={filteredJDs.length}
              icon="file-text"
              isActive={selectedPipelineStage === 'jd'}
              onClick={() => setSelectedPipelineStage('jd')}
            />
            <PipelineStage
              stage="2. Eligibility"
              count={mockPlacementData.overview.registeredStudents}
              icon="shield-check"
              isActive={selectedPipelineStage === 'eligibility'}
              onClick={() => setSelectedPipelineStage('eligibility')}
            />
            <PipelineStage
              stage="3. AI Matching"
              count={142}
              icon="target"
              isActive={selectedPipelineStage === 'matching'}
              onClick={() => setSelectedPipelineStage('matching')}
            />
            <PipelineStage
              stage="4. Scheduling"
              count={98}
              icon="calendar"
              isActive={selectedPipelineStage === 'scheduling'}
              onClick={() => setSelectedPipelineStage('scheduling')}
            />
            <PipelineStage
              stage="5. Interviews"
              count={interviews.length}
              icon="users"
              isActive={selectedPipelineStage === 'interview'}
              onClick={() => setSelectedPipelineStage('interview')}
            />
            <PipelineStage
              stage="6. Final Offers"
              count={mockPlacementData.overview.totalOffers}
              icon="award"
              isActive={selectedPipelineStage === 'offers'}
              onClick={() => setSelectedPipelineStage('offers')}
            />
          </div>

          {/* Stage 1: JDs */}
          {selectedPipelineStage === 'jd' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Active Job Descriptions ({filteredJDs.length})</h3>
                <span className="text-xs text-slate-500">Click any card for candidate list & match breakdown</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredJDs.map((jd) => (
                  <JDCard
                    key={jd.id}
                    jd={jd}
                    onViewDetails={(j) => setSelectedJD(j)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Stage 2: Eligibility */}
          {selectedPipelineStage === 'eligibility' && (
            <div className="card space-y-4 animate-card">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Candidate Eligibility Master Matrix</h3>
                  <p className="text-xs text-slate-500">387 Students Verified against Zero-Backlog and CGPA Thresholds</p>
                </div>
                <button
                  onClick={() => showToast('Eligibility database re-verified with student transcripts', 'success')}
                  className="btn-secondary text-xs py-1.5 px-3"
                >
                  <Icon name="refresh" className="w-3.5 h-3.5" />
                  Re-evaluate Batch
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                      <th className="pb-3">Candidate</th>
                      <th className="pb-3">Roll No</th>
                      <th className="pb-3">Branch</th>
                      <th className="pb-3">CGPA</th>
                      <th className="pb-3">ATS Score</th>
                      <th className="pb-3">Eligibility Status</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 font-bold text-slate-900 flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${student.avatarColor || 'from-indigo-600 to-blue-600'} text-white font-bold flex items-center justify-center text-[10px]`}>
                            {student.name[0]}
                          </div>
                          {student.name}
                        </td>
                        <td className="py-3 text-slate-600 font-mono">{student.rollNo || '21BCE1042'}</td>
                        <td className="py-3 text-slate-600">{student.specialization}</td>
                        <td className="py-3 font-bold text-indigo-600">{student.cgpa}</td>
                        <td className="py-3 font-semibold text-emerald-600">{student.resumeScore}/100</td>
                        <td className="py-3">
                          <span className="badge badge-success text-[10px]">Verified Eligible</span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => setSelectedStudent(student)}
                            className="btn-ghost text-xs py-1 px-2.5"
                          >
                            View Profile
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Stage 3: AI Matching */}
          {selectedPipelineStage === 'matching' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">AI Synthesized Match Candidates</h3>
                  <p className="text-xs text-slate-500">Autonomous recommendation based on ATS scores, technical stack & projects</p>
                </div>
                <button
                  onClick={() => setAgentWorkflowModal('Matching Agent')}
                  className="btn-primary text-xs py-1.5 px-3"
                >
                  <Icon name="sparkles" className="w-3.5 h-3.5" />
                  Run Matching Agent
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                {filteredStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    jd={mockPlacementData.jds[0]}
                    onViewProfile={(s) => setSelectedStudent(s)}
                    onScheduleInterview={(s) => setSchedulingData({ candidate: s })}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Stage 4 & 5: Scheduling & Interviews */}
          {(selectedPipelineStage === 'scheduling' || selectedPipelineStage === 'interview') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {selectedPipelineStage === 'scheduling' ? 'Slots Pending Panel Confirmation' : 'Scheduled Live Interview Sessions'}
                  </h3>
                  <p className="text-xs text-slate-500">Autonomous conflict guard & room allocator</p>
                </div>
                <button
                  onClick={() => setSchedulingData({})}
                  className="btn-primary text-xs py-1.5 px-3"
                >
                  <Icon name="calendar" className="w-3.5 h-3.5" />
                  Add Interview Slot
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {interviews.map((interview) => (
                  <InterviewScheduleCard
                    key={interview.id}
                    interview={interview}
                    onReschedule={(int) => setSchedulingData({ interview: int })}
                    onConfirm={handleConfirmInterview}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Stage 6: Offers */}
          {selectedPipelineStage === 'offers' && (
            <div className="card space-y-4 animate-card">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Issued Offers & Acceptance Records</h3>
                  <p className="text-xs text-slate-500">Autonomous negotiation and confirmation tracker</p>
                </div>
                <span className="badge badge-success text-xs font-bold">184 Total Offers Released</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { student: 'Aarav Mehta', company: 'Microsoft R&D', role: 'Cloud Systems Engineer', ctc: '₹44.0 LPA', status: 'Accepted' },
                  { student: 'Rahul Sharma', company: 'TCS Digital', role: 'Software Engineer', ctc: '₹16.0 LPA', status: 'Accepted' },
                  { student: 'Priya Patel', company: 'TCS AI Labs', role: 'Data Science Associate', ctc: '₹17.0 LPA', status: 'Pending Acceptance' },
                  { student: 'Neha Singh', company: 'Microsoft R&D', role: 'Distributed Systems', ctc: '₹44.0 LPA', status: 'Under Review' },
                  { student: 'Arjun Kumar', company: 'Infosys', role: 'Frontend React Lead', ctc: '₹17.5 LPA', status: 'Accepted' },
                ].map((offer, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200/90 bg-slate-50 space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="font-bold text-slate-900 text-sm">{offer.student}</div>
                      <span className="badge badge-success text-[10px]">{offer.status}</span>
                    </div>
                    <p className="text-xs text-indigo-600 font-semibold">{offer.company} • {offer.role}</p>
                    <p className="text-sm font-extrabold text-slate-900">{offer.ctc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* INTERVIEWS TAB */}
      {activeTab === 'interviews' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Interview Scheduling & Panel Roster</h2>
              <p className="text-xs text-slate-500 font-medium">
                Live interview sessions, room allocations, and panel conflict checks
              </p>
            </div>
            <button onClick={() => setSchedulingData({})} className="btn-primary text-xs py-1.5 px-3.5">
              <Icon name="calendar" className="w-3.5 h-3.5" />
              Schedule New Interview
            </button>
          </div>

          {/* Active Conflicts */}
          {conflicts.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
                <Icon name="alert-triangle" className="w-4 h-4 text-rose-600" />
                Active Scheduling Collisions ({conflicts.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {conflicts.map((alert) => (
                  <ConflictAlert
                    key={alert.id}
                    conflict={alert}
                    onResolve={(c) => setResolvingConflict(c)}
                    onDismiss={handleDismissConflict}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Scheduled Interviews */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-4">Confirmed Calendar Slots</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {interviews.map((interview) => (
                <InterviewScheduleCard
                  key={interview.id}
                  interview={interview}
                  onReschedule={(int) => setSchedulingData({ interview: int })}
                  onConfirm={handleConfirmInterview}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Placement Intelligence & Skill Gaps</h2>
            <p className="text-xs text-slate-500 font-medium">
              Data-driven insights into industry requirements, student readiness, and compensation distributions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SkillGapAnalytics skillGaps={mockPlacementData.skillGaps} />
            <PlacementFunnel
              overview={mockPlacementData.overview}
              branchDistribution={mockPlacementData.branchDistribution}
            />
          </div>
        </div>
      )}

      {/* NOTIFICATIONS TAB */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Operations Alert Center</h2>
            <p className="text-xs text-slate-500 font-medium">
              System alerts, interview updates, student offer confirmations, and autonomous task completions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <NotificationCenter
                notifications={notifications}
                onMarkAllRead={handleMarkAllRead}
                onResolveConflict={() => {
                  const target = conflicts.find((c) => c.title.toLowerCase().includes('conflict') || c.id === 'conflict-001') || conflicts[0];
                  if (target) {
                    setResolvingConflict(target);
                  } else {
                    showToast('Alert resolved autonomously.', 'success');
                  }
                }}
              />
            </div>

            {/* Notification Preferences */}
            <div>
              <div className="card space-y-4 animate-card">
                <h3 className="font-bold text-slate-900 text-sm">Autonomous Alert Settings</h3>
                <p className="text-xs text-slate-500">Configure instant webhook and SMS triggers for campus events</p>
                <div className="space-y-3 pt-2">
                  {[
                    { label: 'Interview Time Collisions', desc: 'Real-time room & candidate conflict alerts' },
                    { label: 'Super Dream Offers (₹20+ LPA)', desc: 'Instant WhatsApp broadcast to TPO' },
                    { label: 'Eligibility Verification Sync', desc: 'Automated transcript parsing alerts' },
                    { label: 'Skill Gap Recommendations', desc: 'Weekly curriculum mismatch digest' },
                  ].map((pref, idx) => (
                    <label key={idx} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer border border-transparent hover:border-slate-200 transition-colors">
                      <input type="checkbox" defaultChecked className="mt-0.5 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500" />
                      <div>
                        <p className="text-xs font-bold text-slate-900 leading-tight">{pref.label}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{pref.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AGENTS TAB */}
      {activeTab === 'agents' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Autonomous AI Placement Agents</h2>
              <p className="text-xs text-slate-500 font-medium">
                Deep multi-agent orchestration for campus interview coordination
              </p>
            </div>
            <button
              onClick={() => setAgentWorkflowModal('Matching Agent')}
              className="btn-primary text-xs py-1.5 px-3.5"
            >
              <Icon name="play" className="w-3.5 h-3.5" />
              Launch Workflow
            </button>
          </div>

          {/* 5 Core Agents Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {[
              { name: 'Eligibility Agent', icon: 'shield-check', count: 387, desc: 'Rule-based filter', status: 'Ready' },
              { name: 'Matching Agent', icon: 'target', count: 142, desc: 'ATS Semantic Fit', status: 'Running' },
              { name: 'Scheduling Agent', icon: 'calendar', count: 28, desc: 'Conflict Mitigation', status: 'Ready' },
              { name: 'Negotiation Agent', icon: 'award', count: 8, desc: 'Offer Optimization', status: 'Idle' },
              { name: 'Notification Agent', icon: 'bell', count: 480, desc: 'Multi-channel Dispatch', status: 'Ready' },
            ].map((agent, idx) => (
              <div
                key={idx}
                onClick={() => setAgentWorkflowModal(agent.name)}
                className="card-interactive p-4 text-center flex flex-col justify-between animate-card"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-2 shadow-xs">
                    <Icon name={agent.icon} className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-xs text-slate-900">{agent.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{agent.desc}</p>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <p className="text-xl font-black text-indigo-600">{agent.count}</p>
                  <span className="badge badge-success text-[9px] mt-1">{agent.status}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Full Activity Feed */}
          <AgentActivityFeed
            activities={agentActivity}
            onTriggerAgent={() => setAgentWorkflowModal('Autonomous Placement Pipeline')}
          />
        </div>
      )}

      {/* MODAL DIALOGS */}
      {selectedJD && (
        <JDDetailModal
          jd={selectedJD}
          onClose={() => setSelectedJD(null)}
          onMatchCandidates={(jd) => {
            setSelectedJD(null);
            setAgentWorkflowModal(`Matching for ${jd.title}`);
          }}
        />
      )}

      {selectedStudent && (
        <StudentDetailModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
          onScheduleInterview={(student) => {
            setSelectedStudent(null);
            setSchedulingData({ candidate: student });
          }}
        />
      )}

      {schedulingData && (
        <ScheduleModal
          candidate={schedulingData.candidate}
          interview={schedulingData.interview}
          onClose={() => setSchedulingData(null)}
          onSave={(newInterview) => {
            const int = {
              id: `int-${Date.now()}`,
              studentName: newInterview.studentName,
              company: newInterview.company,
              round: 1,
              type: newInterview.type,
              scheduledTime: `${newInterview.date} ${newInterview.time}`,
              roomNo: newInterview.roomNo,
              panel: [newInterview.panel],
              status: 'scheduled',
              duration: newInterview.duration,
            };
            setInterviews((prev) => [int, ...prev]);
          }}
        />
      )}

      {resolvingConflict && (
        <ConflictResolverModal
          conflict={resolvingConflict}
          onClose={() => setResolvingConflict(null)}
          onResolved={handleResolveConflict}
        />
      )}

      {agentWorkflowModal && (
        <AgentWorkflowModal
          agentType={agentWorkflowModal}
          onClose={() => setAgentWorkflowModal(null)}
          onComplete={handleAgentCompleted}
        />
      )}
    </div>
  );
}

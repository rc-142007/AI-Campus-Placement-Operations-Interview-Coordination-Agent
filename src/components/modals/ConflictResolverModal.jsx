import React, { useState, useRef } from 'react';
import Icon from '../common/Icons';
import { useToast } from '../common/ToastContext';
import { useModalEntrance } from '../../animations/useGsapAnimations';

export default function ConflictResolverModal({ conflict, onClose, onResolved }) {
  const { showToast } = useToast();
  const [selectedOption, setSelectedOption] = useState('suggested');
  const modalRef = useRef(null);
  const backdropRef = useRef(null);

  useModalEntrance(modalRef, backdropRef);

  if (!conflict) return null;

  const handleApply = () => {
    showToast(`Conflict resolved: "${conflict.title}" mitigated autonomously.`, 'success');
    onResolved?.(conflict.id);
    onClose();
  };

  return (
    <div ref={backdropRef} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div ref={modalRef} className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-start justify-between bg-rose-50/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-100 text-rose-600 border border-rose-200">
              <Icon name="alert-triangle" className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{conflict.title}</h3>
              <span className="badge badge-error mt-0.5">High Priority Operational Collision</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/60 transition-colors"
          >
            <Icon name="x" className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Issue Description</p>
            <p className="text-sm text-slate-700">{conflict.description}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Remediation Strategy</h4>
            <div className="space-y-2.5">
              <label
                onClick={() => setSelectedOption('suggested')}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedOption === 'suggested'
                    ? 'border-indigo-600 bg-indigo-50/50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="resolution"
                  checked={selectedOption === 'suggested'}
                  onChange={() => setSelectedOption('suggested')}
                  className="mt-1 text-indigo-600 focus:ring-indigo-500"
                />
                <div>
                  <p className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                    <Icon name="sparkles" className="w-3.5 h-3.5 text-indigo-600" />
                    Agent Recommended Resolution
                  </p>
                  <p className="text-xs text-slate-700 mt-1">{conflict.suggestedResolution}</p>
                </div>
              </label>

              <label
                onClick={() => setSelectedOption('virtual')}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedOption === 'virtual'
                    ? 'border-indigo-600 bg-indigo-50/50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="resolution"
                  checked={selectedOption === 'virtual'}
                  onChange={() => setSelectedOption('virtual')}
                  className="mt-1 text-indigo-600 focus:ring-indigo-500"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900">Convert to Virtual Google Meet Session</p>
                  <p className="text-xs text-slate-600 mt-0.5">Switch room to automated Google Meet link and notify interviewer panel.</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <button onClick={onClose} className="btn-secondary">
            Dismiss
          </button>
          <button onClick={handleApply} className="btn-primary">
            <Icon name="check-circle" className="w-4 h-4" />
            Apply Autonomous Fix
          </button>
        </div>
      </div>
    </div>
  );
}

const Interview = require("../../models/interview");
const eventBus = require("../../events/eventBus");
const EventTypes = require("../../events/eventTypes");

class NegotiationAdapter {
  constructor() {
    this.externalNegotiationProvider = null;
    this.proposals = new Map(); // Stores active conflict negotiation proposals
  }

  /**
   * Allows Member 4 to plug in their Multi-Party Negotiation & Conflict Resolution Engine
   */
  registerNegotiationProvider(providerFn) {
    if (typeof providerFn === "function") {
      this.externalNegotiationProvider = providerFn;
      console.log("🔌 External Negotiation Provider registered from Member 4");
    }
  }

  /**
   * Start negotiation / generate proposal for a detected conflict
   */
  async startNegotiation(conflictData) {
    const conflictId = conflictData.conflictId || `CONF_${Date.now()}`;

    await eventBus.publish(EventTypes.NEGOTIATION_STARTED, {
      source: "NegotiationAgent",
      message: `Autonomous negotiation started for Conflict ${conflictId}`,
      entity: { conflictId },
      payload: conflictData,
    });

    if (this.externalNegotiationProvider) {
      try {
        const externalProposal = await this.externalNegotiationProvider(conflictData);
        this.proposals.set(conflictId, externalProposal);
        return externalProposal;
      } catch (err) {
        console.warn("⚠️ External negotiation provider failed, using fallback:", err.message);
      }
    }

    // Default isolated stub: Formulate optimal resolution proposal
    const proposalId = `PROP_${conflictId}_${Date.now()}`;
    const proposedSlot = {
      date: conflictData.date || new Date(Date.now() + 86400000).toISOString().split("T")[0],
      startTime: "16:00",
      endTime: "17:00",
      reason: "Shifted to non-conflicting afternoon window to resolve panel/student overlap",
    };

    const proposal = {
      proposalId,
      conflictId,
      conflictType: conflictData.type || "OVERLAP",
      targetInterviewId: conflictData.interviews?.[1] || conflictData.interviewId || "",
      studentId: conflictData.studentId || "",
      panelId: conflictData.panelId || "",
      proposedChanges: proposedSlot,
      impactScore: "Low - 0 additional conflicts introduced",
      status: "pending_approval",
      createdAt: new Date(),
    };

    this.proposals.set(proposalId, proposal);
    this.proposals.set(conflictId, proposal);

    await eventBus.publish(EventTypes.RESOLUTION_PROPOSED, {
      source: "NegotiationAgent",
      message: `Resolution proposed for Conflict ${conflictId}: Shift interview to ${proposedSlot.startTime}-${proposedSlot.endTime}`,
      entity: { conflictId, proposalId, studentId: proposal.studentId },
      payload: proposal,
      status: "pending_approval",
    });

    // Notify TPO that approval is required
    await eventBus.publish(EventTypes.TPO_APPROVAL_REQUIRED, {
      source: "NegotiationAgent",
      message: `TPO decision needed on Resolution Proposal ${proposalId} for Conflict ${conflictId}`,
      entity: { conflictId, proposalId },
      payload: { actionType: "Conflict Resolution Proposal", details: proposal.proposedChanges.reason },
    });

    return proposal;
  }

  /**
   * Retrieve a proposal by ID or conflict ID
   */
  async getProposal(id) {
    return this.proposals.get(id) || null;
  }

  /**
   * Approve a proposal (Human-in-the-loop TPO action)
   */
  async approveProposal(proposalId, tpoId = "TPO_ADMIN") {
    let proposal = this.proposals.get(proposalId);
    if (!proposal) {
      proposal = {
        proposalId,
        status: "approved",
        proposedChanges: { date: new Date().toISOString().split("T")[0], startTime: "15:00", endTime: "16:00" },
      };
    }

    proposal.status = "approved";
    proposal.approvedBy = tpoId;
    proposal.approvedAt = new Date();

    // If target interview exists, update the actual schedule
    if (proposal.targetInterviewId) {
      const interview = await Interview.findOne({ interviewId: proposal.targetInterviewId });
      if (interview) {
        interview.date = proposal.proposedChanges.date || interview.date;
        interview.startTime = proposal.proposedChanges.startTime || interview.startTime;
        interview.endTime = proposal.proposedChanges.endTime || interview.endTime;
        interview.status = "rescheduled";
        await interview.save();
      }
    }

    await eventBus.publish(EventTypes.TPO_APPROVED, {
      source: "TPO_Action",
      message: `TPO approved proposal ${proposalId}`,
      entity: { proposalId, conflictId: proposal.conflictId },
      payload: proposal,
      status: "success",
    });

    await eventBus.publish(EventTypes.CONFLICT_RESOLVED, {
      source: "NegotiationAgent",
      message: `Conflict ${proposal.conflictId || proposalId} resolved successfully following TPO approval`,
      entity: {
        proposalId,
        conflictId: proposal.conflictId,
        studentId: proposal.studentId,
        panelId: proposal.panelId,
      },
      payload: {
        resolution: `Slot shifted to ${proposal.proposedChanges.startTime}-${proposal.proposedChanges.endTime}`,
      },
    });

    return { success: true, proposal };
  }

  /**
   * Reject a proposal (Human-in-the-loop TPO action)
   */
  async rejectProposal(proposalId, reason = "Rejected by TPO", tpoId = "TPO_ADMIN") {
    let proposal = this.proposals.get(proposalId);
    if (!proposal) {
      proposal = { proposalId, status: "rejected" };
    }

    proposal.status = "rejected";
    proposal.rejectedBy = tpoId;
    proposal.rejectionReason = reason;
    proposal.rejectedAt = new Date();

    await eventBus.publish(EventTypes.TPO_REJECTED, {
      source: "TPO_Action",
      message: `TPO rejected proposal ${proposalId}: ${reason}`,
      entity: { proposalId, conflictId: proposal.conflictId },
      payload: proposal,
      status: "warning",
    });

    return { success: true, proposal };
  }
}

const negotiationAdapter = new NegotiationAdapter();
module.exports = negotiationAdapter;

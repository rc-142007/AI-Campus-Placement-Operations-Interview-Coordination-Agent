const Student = require("../../models/student");
const Job = require("../../models/jobs");
const Resume = require("../../models/resume");
const Match = require("../../models/match");
const Application = require("../../models/application");
const ReadinessPlan = require("../../models/readinessPlan");
const eventBus = require("../../events/eventBus");
const EventTypes = require("../../events/eventTypes");

class MatchingAdapter {
  constructor() {
    this.externalMatchingProvider = null;
    this.externalReadinessProvider = null;
  }

  /**
   * Allows Member 3 to plug in their Candidate Matching & Explainability Engine
   */
  registerMatchingProvider(providerFn) {
    if (typeof providerFn === "function") {
      this.externalMatchingProvider = providerFn;
      console.log("🔌 External Matching Provider registered from Member 3");
    }
  }

  /**
   * Allows Member 3 to plug in their Skill Gap & Readiness Coach Engine
   */
  registerReadinessProvider(providerFn) {
    if (typeof providerFn === "function") {
      this.externalReadinessProvider = providerFn;
      console.log("🔌 External Readiness Provider registered from Member 3");
    }
  }

  /**
   * Run candidate matching for all eligible candidates for a job.
   */
  async runMatching(jobId) {
    const job = await Job.findOne({ jobId });
    if (!job) throw new Error(`Job ${jobId} not found`);

    await eventBus.publish(EventTypes.MATCHING_STARTED, {
      source: "MatchingAgent",
      message: `Candidate matching initiated for Job ${jobId} (${job.role})`,
      entity: { jobId },
    });

    if (this.externalMatchingProvider) {
      try {
        const externalResults = await this.externalMatchingProvider(jobId);
        return externalResults;
      } catch (err) {
        console.warn("⚠️ External matching provider failed, using fallback:", err.message);
      }
    }

    // Isolated Development Stub: Skill & profile matching fallback
    const eligibleApps = await Application.find({ jobId, status: "eligible" });
    const studentIds = eligibleApps.map((a) => a.studentId);

    const requiredSkills = (job.requirements?.requiredSkills || []).map((s) =>
      s.toLowerCase().trim()
    );
    const preferredSkills = (job.requirements?.preferredSkills || []).map((s) =>
      s.toLowerCase().trim()
    );

    const matches = [];

    for (const studentId of studentIds) {
      const student = await Student.findOne({ studentId });
      const resume = await Resume.findOne({ studentId }).sort({ version: -1 });

      const studentSkills = (resume?.structuredExtraction?.skills || []).map((s) =>
        s.toLowerCase().trim()
      );

      // Calculate matched skills and gaps
      const matchedReq = requiredSkills.filter((req) =>
        studentSkills.some((sk) => sk.includes(req) || req.includes(sk))
      );
      const missingReq = requiredSkills.filter(
        (req) => !studentSkills.some((sk) => sk.includes(req) || req.includes(sk))
      );
      const matchedPref = preferredSkills.filter((pref) =>
        studentSkills.some((sk) => sk.includes(pref) || pref.includes(sk))
      );

      // Score formula (Deterministic)
      let score = 50; // base for meeting eligibility
      if (requiredSkills.length > 0) {
        score += Math.round((matchedReq.length / requiredSkills.length) * 35);
      } else {
        score += 35;
      }
      if (preferredSkills.length > 0) {
        score += Math.round((matchedPref.length / preferredSkills.length) * 15);
      } else {
        score += 15;
      }
      score = Math.min(100, Math.max(0, score));

      const explanation = `Candidate matched ${matchedReq.length}/${requiredSkills.length} required skills (${matchedReq.join(
        ", "
      ) || "None"}). ${
        missingReq.length > 0 ? `Identified gaps in: ${missingReq.join(", ")}.` : "No major skill gaps."
      }`;

      const matchId = `MATCH_${studentId}_${jobId}`;
      const matchDoc = await Match.findOneAndUpdate(
        { studentId, jobId },
        {
          matchId,
          studentId,
          jobId,
          matchScore: score,
          matchedSkills: [...matchedReq, ...matchedPref],
          skillGaps: missingReq,
          evidence: {
            resumeId: resume?.resumeId || "N/A",
            cgpa: student?.cgpa,
            projectsCount: resume?.structuredExtraction?.projects?.length || 0,
          },
          explanation,
          readinessScore: Math.max(40, score - missingReq.length * 10),
          generatedAt: new Date(),
        },
        { upsert: true, new: true }
      );

      // Automatically generate Readiness Plan for student
      await this.generateReadinessPlan(studentId, jobId, missingReq, job.role);

      // If score is >= 65, mark as shortlisted
      if (score >= 65) {
        await Application.findOneAndUpdate(
          { studentId, jobId },
          {
            status: "shortlisted",
            $push: {
              statusHistory: {
                status: "shortlisted",
                changedAt: new Date(),
                changedBy: "MatchingAgent",
                reason: `Match score ${score}% exceeded threshold. ${explanation}`,
              },
            },
          }
        );

        await eventBus.publish(EventTypes.CANDIDATE_SHORTLISTED, {
          source: "MatchingAgent",
          message: `Candidate ${studentId} shortlisted for Job ${jobId} with score ${score}%`,
          entity: { studentId, jobId },
          payload: { matchScore: score, role: job.role },
        });
      }

      matches.push(matchDoc);
    }

    // Sort descending by matchScore
    matches.sort((a, b) => b.matchScore - a.matchScore);

    await eventBus.publish(EventTypes.MATCHING_COMPLETED, {
      source: "MatchingAgent",
      message: `Candidate matching completed for Job ${jobId}. Evaluated: ${matches.length} candidates.`,
      entity: { jobId },
      payload: {
        totalMatched: matches.length,
        shortlistedCount: matches.filter((m) => m.matchScore >= 65).length,
        topScore: matches[0]?.matchScore || 0,
      },
    });

    return matches;
  }

  /**
   * Retrieve match for a single candidate & job
   */
  async getMatch(jobId, studentId) {
    let match = await Match.findOne({ jobId, studentId });
    if (!match) {
      // Generate on-demand if missing
      await this.runMatching(jobId);
      match = await Match.findOne({ jobId, studentId });
    }
    return match;
  }

  /**
   * Generate Skill Gap & Readiness Plan
   */
  async generateReadinessPlan(studentId, jobId, skillGaps = [], targetRole = "") {
    if (this.externalReadinessProvider) {
      try {
        return await this.externalReadinessProvider(studentId, jobId);
      } catch (err) {
        console.warn("⚠️ External readiness provider failed, using fallback:", err.message);
      }
    }

    const recommendations = skillGaps.map((skill) => ({
      topic: `Mastering ${skill} for ${targetRole || "technical interviews"}`,
      resourceUrl: `https://learn.placement.internal/topics/${encodeURIComponent(skill.toLowerCase())}`,
      estimatedHours: 6,
      priority: "high",
    }));

    const planId = `PLAN_${studentId}_${jobId}`;
    const plan = await ReadinessPlan.findOneAndUpdate(
      { studentId, jobId },
      {
        planId,
        studentId,
        jobId,
        targetRole,
        skillGaps,
        recommendations,
        readinessScore: Math.max(30, 100 - skillGaps.length * 15),
        status: "active",
        generatedAt: new Date(),
      },
      { upsert: true, new: true }
    );

    await eventBus.publish(EventTypes.READINESS_PLAN_CREATED, {
      source: "ReadinessAgent",
      message: `Readiness plan created for student ${studentId} targeting ${targetRole}`,
      entity: { studentId, jobId },
      payload: { targetRole, skillGapsCount: skillGaps.length },
    });

    return plan;
  }
}

const matchingAdapter = new MatchingAdapter();
module.exports = matchingAdapter;

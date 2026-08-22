const Match = require("../models/match");
const ReadinessPlan = require("../models/readinessPlan");
const matchingAdapter = require("../services/adapters/matchingAdapter");

exports.runMatching = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    if (!jobId) {
      return res.status(400).json({ success: false, message: "jobId is required" });
    }

    const matches = await matchingAdapter.runMatching(jobId);
    return res.status(200).json({
      success: true,
      message: `Matching completed for Job ${jobId}`,
      totalMatches: matches.length,
      shortlistedCount: matches.filter((m) => m.matchScore >= 65).length,
      data: matches,
    });
  } catch (error) {
    next(error);
  }
};

exports.getMatchesByJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const matches = await Match.find({ jobId }).sort({ matchScore: -1 });
    return res.status(200).json({ success: true, count: matches.length, data: matches });
  } catch (error) {
    next(error);
  }
};

exports.getMatchByJobAndStudent = async (req, res, next) => {
  try {
    const { jobId, studentId } = req.params;
    const match = await matchingAdapter.getMatch(jobId, studentId);
    if (!match) {
      return res.status(404).json({ success: false, message: `Match not found for ${studentId} on ${jobId}` });
    }
    return res.status(200).json({ success: true, data: match });
  } catch (error) {
    next(error);
  }
};

exports.getReadinessPlan = async (req, res, next) => {
  try {
    const { studentId, jobId } = req.params;
    const plan = await ReadinessPlan.findOne({ studentId, jobId });
    if (!plan) {
      return res.status(404).json({ success: false, message: `Readiness plan not found for ${studentId}` });
    }
    return res.status(200).json({ success: true, data: plan });
  } catch (error) {
    next(error);
  }
};

const Job = require("../models/jobs");
const eventBus = require("../events/eventBus");
const EventTypes = require("../events/eventTypes");

exports.getAllJobs = async (req, res, next) => {
  try {
    const { companyId, status, role } = req.query;
    const filter = {};
    if (companyId) filter.companyId = companyId;
    if (status) filter.status = status;
    if (role) filter.role = new RegExp(role, "i");

    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    next(error);
  }
};

exports.getJobById = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findOne({ jobId });
    if (!job) {
      return res.status(404).json({ success: false, message: `Job ${jobId} not found` });
    }
    return res.status(200).json({ success: true, data: job });
  } catch (error) {
    next(error);
  }
};

exports.createJob = async (req, res, next) => {
  try {
    const job = await Job.create(req.body);

    // Publish JOB_CREATED event to trigger multi-agent pipeline
    await eventBus.publish(EventTypes.JOB_CREATED, {
      source: "JobService",
      message: `New Job created: ${job.role} (Job ID: ${job.jobId})`,
      entity: { jobId: job.jobId, companyId: job.companyId },
      payload: { role: job.role, requirements: job.requirements, openings: job.openings },
    });

    return res.status(201).json({ success: true, message: "Job created and workflow initiated", data: job });
  } catch (error) {
    next(error);
  }
};

exports.updateJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findOneAndUpdate({ jobId }, req.body, { new: true, runValidators: true });
    if (!job) {
      return res.status(404).json({ success: false, message: `Job ${jobId} not found` });
    }
    return res.status(200).json({ success: true, message: "Job updated successfully", data: job });
  } catch (error) {
    next(error);
  }
};

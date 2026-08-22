const Application = require("../models/application");

exports.getAllApplications = async (req, res, next) => {
  try {
    const { jobId, studentId, status } = req.query;
    const filter = {};
    if (jobId) filter.jobId = jobId;
    if (studentId) filter.studentId = studentId;
    if (status) filter.status = status;

    const applications = await Application.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    next(error);
  }
};

exports.getApplicationById = async (req, res, next) => {
  try {
    const { applicationId } = req.params;
    const application = await Application.findOne({ applicationId });
    if (!application) {
      return res.status(404).json({ success: false, message: `Application ${applicationId} not found` });
    }
    return res.status(200).json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

exports.getApplicationsByStudent = async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const applications = await Application.find({ studentId }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    next(error);
  }
};

exports.getApplicationsByJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const applications = await Application.find({ jobId }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    next(error);
  }
};

exports.createApplication = async (req, res, next) => {
  try {
    const { studentId, jobId } = req.body;
    const applicationId = req.body.applicationId || `APP_${studentId}_${jobId}`;

    const existing = await Application.findOne({ studentId, jobId });
    if (existing) {
      return res.status(400).json({ success: false, message: "Application already exists for this student and job" });
    }

    const application = await Application.create({
      applicationId,
      studentId,
      jobId,
      status: req.body.status || "applied",
      statusHistory: [
        {
          status: req.body.status || "applied",
          changedAt: new Date(),
          changedBy: "student",
          reason: "Application submitted",
        },
      ],
    });

    return res.status(201).json({ success: true, message: "Application submitted successfully", data: application });
  } catch (error) {
    next(error);
  }
};

exports.updateApplicationStatus = async (req, res, next) => {
  try {
    const { applicationId } = req.params;
    const { status, reason, changedBy } = req.body;

    const application = await Application.findOne({ applicationId });
    if (!application) {
      return res.status(404).json({ success: false, message: `Application ${applicationId} not found` });
    }

    application.status = status;
    application.statusHistory.push({
      status,
      changedAt: new Date(),
      changedBy: changedBy || "admin",
      reason: reason || "",
    });

    await application.save();
    return res.status(200).json({ success: true, message: `Status updated to ${status}`, data: application });
  } catch (error) {
    next(error);
  }
};

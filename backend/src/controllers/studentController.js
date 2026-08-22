const Student = require("../models/student");

exports.getAllStudents = async (req, res, next) => {
  try {
    const { branch, status, minCGPA } = req.query;
    const filter = {};
    if (branch) filter.branch = branch;
    if (status) filter.placementStatus = status;
    if (minCGPA) filter.cgpa = { $gte: Number(minCGPA) };

    const students = await Student.find(filter).sort({ studentId: 1 });
    return res.status(200).json({ success: true, count: students.length, data: students });
  } catch (error) {
    next(error);
  }
};

exports.getStudentById = async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const student = await Student.findOne({ studentId });
    if (!student) {
      return res.status(404).json({ success: false, message: `Student ${studentId} not found` });
    }
    return res.status(200).json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json({ success: true, message: "Student created successfully", data: student });
  } catch (error) {
    next(error);
  }
};

exports.updateStudent = async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const student = await Student.findOneAndUpdate({ studentId }, req.body, { new: true, runValidators: true });
    if (!student) {
      return res.status(404).json({ success: false, message: `Student ${studentId} not found` });
    }
    return res.status(200).json({ success: true, message: "Student updated successfully", data: student });
  } catch (error) {
    next(error);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const student = await Student.findOneAndDelete({ studentId });
    if (!student) {
      return res.status(404).json({ success: false, message: `Student ${studentId} not found` });
    }
    return res.status(200).json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    next(error);
  }
};

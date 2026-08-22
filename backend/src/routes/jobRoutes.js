const express = require("express");
const router = express.Router();
const jobController = require("../controllers/jobController");

router.get("/", jobController.getAllJobs);
router.post("/", jobController.createJob);
router.get("/:jobId", jobController.getJobById);
router.patch("/:jobId", jobController.updateJob);

module.exports = router;

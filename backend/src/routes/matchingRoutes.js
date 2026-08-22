const express = require("express");
const router = express.Router();
const matchingController = require("../controllers/matchingController");

router.post("/run/:jobId", matchingController.runMatching);
router.get("/:jobId", matchingController.getMatchesByJob);
router.get("/:jobId/:studentId", matchingController.getMatchByJobAndStudent);
router.get("/readiness/:studentId/:jobId", matchingController.getReadinessPlan);

module.exports = router;

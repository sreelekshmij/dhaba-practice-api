const express = require("express");

const {
  triageTicket,
} = require("../controllers/triage.controller");

const router = express.Router();

router.post("/", triageTicket);

module.exports = router;
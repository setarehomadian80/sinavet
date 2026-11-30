const express = require("express");
const router = express.Router();

const navigationController = require("../controllers/navigationController");

router.get("/api/navigation", navigationController.getNavigation);

module.exports = router;
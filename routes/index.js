const express = require("express");
const router = express.Router();
const { ensureAuthenticated } = require("../utils/auth");

// Home Page
router.get("/", (req, res) => res.render("index"));

// Feed Page
router.get("/feed", ensureAuthenticated, (req, res) =>
  res.render("feed", { user: req.user })
);

module.exports = router;

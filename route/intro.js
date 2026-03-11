 const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    name: "Dipak",
    role: "Node.js Developer",
    project: "Todo API"
  });
});

module.exports = router;
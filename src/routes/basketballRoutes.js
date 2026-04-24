const express = require("express");
const basketballController = require("../controllers/basketballController");

const router = express.Router();

router.get("/teams", (req, res) => {
  const data = basketballController.getAllTeams();
  res.json(data);
});

router.post("/teams", (req, res) => {
  const { name, city, conference } = req.body;
  const team = basketballController.createTeam({ name, city, conference });
  res.status(201).json(team);
});

router.get("/players", (req, res) => {
  const data = basketballController.getAllPlayers();
  res.json(data);
});

router.post("/players", (req, res) => {
  const { name, position, teamId } = req.body;

  if (name === undefined || name === null || String(name).trim() === "") {
    return res.status(400).json({
      error: "Validation failed",
      message: "Field 'name' is required and cannot be empty.",
    });
  }

  if (position === undefined || position === null || String(position).trim() === "") {
    return res.status(400).json({
      error: "Validation failed",
      message: "Field 'position' is required and cannot be empty.",
    });
  }

  const player = basketballController.createPlayer({
    name: String(name).trim(),
    position: String(position).trim(),
    teamId,
  });
  res.status(201).json(player);
});

module.exports = router;

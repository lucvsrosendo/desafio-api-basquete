const teams = [];
const players = [];

let nextTeamId = 1;
let nextPlayerId = 1;

function getAllTeams() {
  return [...teams];
}

function createTeam({ name, city, conference }) {
  const team = {
    id: nextTeamId++,
    name,
    city,
    conference,
  };
  teams.push(team);
  return team;
}

function getAllPlayers() {
  return [...players];
}

function createPlayer({ name, position, teamId }) {
  const player = {
    id: nextPlayerId++,
    name,
    position,
    teamId,
  };
  players.push(player);
  return player;
}

module.exports = {
  getAllTeams,
  createTeam,
  getAllPlayers,
  createPlayer,
};

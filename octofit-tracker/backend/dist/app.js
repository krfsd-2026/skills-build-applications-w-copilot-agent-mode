"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const database_1 = __importDefault(require("./config/database"));
const user_1 = require("./models/user");
const team_1 = require("./models/team");
const activity_1 = require("./models/activity");
const leaderboard_1 = require("./models/leaderboard");
const workout_1 = require("./models/workout");
const app = (0, express_1.default)();
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-backend', apiBaseUrl });
});
app.get('/api', (_req, res) => {
    res.json({ message: 'OctoFit Tracker API ready', apiBaseUrl });
});
app.get('/api/users', async (_req, res) => {
    const users = await user_1.User.find({}).lean();
    res.json(users);
});
app.get('/api/teams', async (_req, res) => {
    const teams = await team_1.Team.find({}).lean();
    res.json(teams);
});
app.get('/api/activities', async (_req, res) => {
    const activities = await activity_1.Activity.find({}).lean();
    res.json(activities);
});
app.get('/api/leaderboard', async (_req, res) => {
    const entries = await leaderboard_1.LeaderboardEntry.find({}).populate('userId').lean();
    res.json(entries);
});
app.get('/api/workouts', async (_req, res) => {
    const workouts = await workout_1.Workout.find({}).lean();
    res.json(workouts);
});
const startupMessage = 'Connected to octofit_db';
if (database_1.default) {
    database_1.default.once?.('open', () => console.log(startupMessage));
}
exports.default = app;

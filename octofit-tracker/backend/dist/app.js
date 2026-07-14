"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const database_1 = __importDefault(require("./config/database"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-backend' });
});
app.get('/api', (_req, res) => {
    res.json({ message: 'OctoFit Tracker API ready' });
});
app.get('/api/leaderboard', (_req, res) => {
    res.json([
        { name: 'Ava', score: 980, streak: 12 },
        { name: 'Noah', score: 940, streak: 10 },
        { name: 'Mina', score: 915, streak: 8 },
    ]);
});
app.get('/api/workouts', (_req, res) => {
    res.json([
        { title: 'Core Burn', duration: '20 min', focus: 'core' },
        { title: 'Sprint Intervals', duration: '15 min', focus: 'cardio' },
        { title: 'Mobility Flow', duration: '10 min', focus: 'recovery' },
    ]);
});
app.get('/api/teams', (_req, res) => {
    res.json([
        { name: 'North Stars', members: 8 },
        { name: 'River Runners', members: 6 },
    ]);
});
const startupMessage = 'Connected to octofit_db';
if (database_1.default) {
    database_1.default.once?.('open', () => console.log(startupMessage));
}
exports.default = app;

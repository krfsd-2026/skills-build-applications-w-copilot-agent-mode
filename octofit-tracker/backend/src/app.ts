import express from 'express';
import db from './config/database';
import { User } from './models/user';
import { Team } from './models/team';
import { Activity } from './models/activity';
import { LeaderboardEntry } from './models/leaderboard';
import { Workout } from './models/workout';

const app = express();
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'octofit-backend', apiBaseUrl });
});

app.get('/api', (_req, res) => {
  res.json({ message: 'OctoFit Tracker API ready', apiBaseUrl });
});

app.get('/api/users', async (_req, res) => {
  const users = await User.find({}).lean();
  res.json(users);
});

app.get('/api/teams', async (_req, res) => {
  const teams = await Team.find({}).lean();
  res.json(teams);
});

app.get('/api/activities', async (_req, res) => {
  const activities = await Activity.find({}).lean();
  res.json(activities);
});

app.get('/api/leaderboard', async (_req, res) => {
  const entries = await LeaderboardEntry.find({}).populate('userId').lean();
  res.json(entries);
});

app.get('/api/workouts', async (_req, res) => {
  const workouts = await Workout.find({}).lean();
  res.json(workouts);
});

const startupMessage = 'Connected to octofit_db';
if (db) {
  db.once?.('open', () => console.log(startupMessage));
}

export default app;

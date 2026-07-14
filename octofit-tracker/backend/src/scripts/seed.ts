import mongoose from 'mongoose';
import { User } from '../models/user';
import { Team } from '../models/team';
import { Activity } from '../models/activity';
import { LeaderboardEntry } from '../models/leaderboard';
import { Workout } from '../models/workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';

/**
 * Seed the octofit_db database with test data.
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
      { name: 'Ava Patel', email: 'ava@example.com', role: 'captain', fitnessLevel: 'advanced' },
      { name: 'Noah Kim', email: 'noah@example.com', role: 'member', fitnessLevel: 'intermediate' },
      { name: 'Mina Chen', email: 'mina@example.com', role: 'member', fitnessLevel: 'beginner' },
    ]);

    const teams = await Team.insertMany([
      { name: 'North Stars', members: [users[0]._id, users[1]._id], goal: 'Hit 100 km this month' },
      { name: 'River Runners', members: [users[2]._id], goal: 'Build consistency' },
    ]);

    await Activity.insertMany([
      { userId: users[0]._id, type: 'run', duration: '30 min', distance: '5 km', notes: 'Morning pace run' },
      { userId: users[1]._id, type: 'strength', duration: '45 min', distance: null, notes: 'Upper body day' },
      { userId: users[2]._id, type: 'cycle', duration: '20 min', distance: '8 km', notes: 'Recovery ride' },
    ]);

    await LeaderboardEntry.insertMany([
      { userId: users[0]._id, score: 980, streak: 12 },
      { userId: users[1]._id, score: 940, streak: 10 },
      { userId: users[2]._id, score: 915, streak: 8 },
    ]);

    await Workout.insertMany([
      { title: 'Core Burn', duration: '20 min', focus: 'core', difficulty: 'moderate' },
      { title: 'Sprint Intervals', duration: '15 min', focus: 'cardio', difficulty: 'hard' },
      { title: 'Mobility Flow', duration: '10 min', focus: 'recovery', difficulty: 'easy' },
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const user_1 = require("../models/user");
const team_1 = require("../models/team");
const activity_1 = require("../models/activity");
const leaderboard_1 = require("../models/leaderboard");
const workout_1 = require("../models/workout");
const connectionString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
/**
 * Seed the octofit_db database with test data.
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            user_1.User.deleteMany({}),
            team_1.Team.deleteMany({}),
            activity_1.Activity.deleteMany({}),
            leaderboard_1.LeaderboardEntry.deleteMany({}),
            workout_1.Workout.deleteMany({}),
        ]);
        const users = await user_1.User.insertMany([
            { name: 'Ava Patel', email: 'ava@example.com', role: 'captain', fitnessLevel: 'advanced' },
            { name: 'Noah Kim', email: 'noah@example.com', role: 'member', fitnessLevel: 'intermediate' },
            { name: 'Mina Chen', email: 'mina@example.com', role: 'member', fitnessLevel: 'beginner' },
        ]);
        const teams = await team_1.Team.insertMany([
            { name: 'North Stars', members: [users[0]._id, users[1]._id], goal: 'Hit 100 km this month' },
            { name: 'River Runners', members: [users[2]._id], goal: 'Build consistency' },
        ]);
        await activity_1.Activity.insertMany([
            { userId: users[0]._id, type: 'run', duration: '30 min', distance: '5 km', notes: 'Morning pace run' },
            { userId: users[1]._id, type: 'strength', duration: '45 min', distance: null, notes: 'Upper body day' },
            { userId: users[2]._id, type: 'cycle', duration: '20 min', distance: '8 km', notes: 'Recovery ride' },
        ]);
        await leaderboard_1.LeaderboardEntry.insertMany([
            { userId: users[0]._id, score: 980, streak: 12 },
            { userId: users[1]._id, score: 940, streak: 10 },
            { userId: users[2]._id, score: 915, streak: 8 },
        ]);
        await workout_1.Workout.insertMany([
            { title: 'Core Burn', duration: '20 min', focus: 'core', difficulty: 'moderate' },
            { title: 'Sprint Intervals', duration: '15 min', focus: 'cardio', difficulty: 'hard' },
            { title: 'Mobility Flow', duration: '10 min', focus: 'recovery', difficulty: 'easy' },
        ]);
        console.log('Database seeding complete');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();

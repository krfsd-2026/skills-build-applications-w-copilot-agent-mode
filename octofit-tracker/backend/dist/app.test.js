"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = __importDefault(require("node:test"));
const strict_1 = __importDefault(require("node:assert/strict"));
const app_1 = __importDefault(require("./app"));
function getServer() {
    return new Promise((resolve) => {
        const server = app_1.default.listen(0, () => resolve(server));
    });
}
(0, node_test_1.default)('health endpoint returns ok', async () => {
    const server = await getServer();
    const address = server.address();
    if (!address || typeof address === 'string') {
        throw new Error('server address unavailable');
    }
    const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);
    const body = await response.json();
    strict_1.default.equal(response.status, 200);
    strict_1.default.deepEqual(body, { status: 'ok', service: 'octofit-backend' });
    server.close();
});
(0, node_test_1.default)('leaderboard endpoint returns data', async () => {
    const server = await getServer();
    const address = server.address();
    if (!address || typeof address === 'string') {
        throw new Error('server address unavailable');
    }
    const response = await fetch(`http://127.0.0.1:${address.port}/api/leaderboard`);
    const body = await response.json();
    strict_1.default.equal(response.status, 200);
    strict_1.default.ok(Array.isArray(body));
    strict_1.default.ok(body.length > 0);
    server.close();
});
(0, node_test_1.default)('resource endpoints return data for users, teams, activities, leaderboard, and workouts', async () => {
    const server = await getServer();
    const address = server.address();
    if (!address || typeof address === 'string') {
        throw new Error('server address unavailable');
    }
    const routes = ['/api/users', '/api/teams', '/api/activities', '/api/leaderboard', '/api/workouts'];
    for (const route of routes) {
        const response = await fetch(`http://127.0.0.1:${address.port}${route}`);
        const body = await response.json();
        strict_1.default.equal(response.status, 200);
        strict_1.default.ok(Array.isArray(body));
        strict_1.default.ok(body.length > 0);
    }
    server.close();
});

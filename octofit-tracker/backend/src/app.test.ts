import test from 'node:test';
import assert from 'node:assert/strict';
import app from './app';

function getServer() {
  return new Promise<ReturnType<typeof app.listen>>((resolve) => {
    const server = app.listen(0, () => resolve(server));
  });
}

test('health endpoint returns ok', async () => {
  const server = await getServer();
  const address = server.address();
  if (!address || typeof address === 'string') {
    throw new Error('server address unavailable');
  }

  const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(body, { status: 'ok', service: 'octofit-backend' });

  server.close();
});

test('leaderboard endpoint returns data', async () => {
  const server = await getServer();
  const address = server.address();
  if (!address || typeof address === 'string') {
    throw new Error('server address unavailable');
  }

  const response = await fetch(`http://127.0.0.1:${address.port}/api/leaderboard`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(body));
  assert.ok(body.length > 0);

  server.close();
});

test('resource endpoints return data for users, teams, activities, leaderboard, and workouts', async () => {
  const server = await getServer();
  const address = server.address();
  if (!address || typeof address === 'string') {
    throw new Error('server address unavailable');
  }

  const routes = ['/api/users', '/api/teams', '/api/activities', '/api/leaderboard', '/api/workouts'];

  for (const route of routes) {
    const response: Response = await fetch(`http://127.0.0.1:${address.port}${route}`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.ok(Array.isArray(body));
    assert.ok(body.length > 0);
  }

  server.close();
});

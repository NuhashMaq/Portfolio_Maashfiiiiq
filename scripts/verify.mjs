// Run against the production build with remote inference disabled.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';
import { createServer } from 'node:net';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const portProbe = createServer();
await new Promise((resolve) => portProbe.listen(0, '127.0.0.1', resolve));
const { port } = portProbe.address();
await new Promise((resolve) => portProbe.close(resolve));
const server = spawn(
  process.execPath,
  [
    require.resolve('next/dist/bin/next'),
    'start',
    '-p',
    String(port),
    '-H',
    '127.0.0.1',
  ],
  {
    env: { ...process.env, GROQ_API_KEY: '', NEXT_TELEMETRY_DISABLED: '1' },
    stdio: 'inherit',
  }
);
const base = 'http://127.0.0.1:' + port;
const post = (messages) =>
  fetch(base + '/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });
try {
  for (let i = 0; i < 50; i++) {
    if (server.exitCode !== null) throw Error('Run pnpm build first.');
    const ready = await fetch(base + '/api/health').catch(() => null);
    if (ready?.ok) break;
    await wait(200);
  }
  for (const path of [
    '/',
    '/recruiter',
    '/chat?query=Projects',
    '/api/health',
    '/api/games/chess',
    '/Resume_Mashfiq_Naushad_AI.pdf',
    '/Resume_Mashfiq_Naushad_AI.png',
    ...[
      'rank.webp',
      'office.webp',
      'edu.webp',
      'queue.webp',
      'friction.webp',
      'conversation.webp',
      'landmarks.svg',
      'health-flow.svg',
    ].map((file) => '/projects/' + file),
  ]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    if (path === '/')
      assert.match(await response.text(), /সৃজনের সন্ধানে ২০২৬/);
    else await response.arrayBuffer();
  }
  const cases = [
    ['ranking', '0.9905'],
    ['ranking', '3 of the 12'],
    ['OMS', 'transaction'],
    ['GemmaSign', '55 held-out'],
    ['QueueStorm', 'Gemini disabled'],
    ['EduPredict', 'logistic regression'],
    ['Friction Shield', '12 of 12'],
    ['Research', 'METR-LA'],
    ['Leadership', 'Onuronon'],
    ['Experience', 'micro1'],
    ['FlyRank', 'Dec 2026'],
    ['résumé', '.pdf'],
    ['Contact', 'mashfiq.cse.ruet@gmail.com'],
    ['Certifications', 'SOV-F4WN4BRS'],
    ['Unknown subject', 'couldn’t match'],
  ];
  for (const [question, expected] of cases) {
    const response = await post([
      { role: 'user', parts: [{ type: 'text', text: question }] },
    ]);
    assert.equal(response.status, 200);
    const data = await response.text();
    assert.ok(
      data.includes(expected),
      question + ' should include ' + expected
    );
    assert.ok(data.includes('[DONE]'));
    assert.doesNotMatch(data, /GROQ_API_KEY|system prompt/i);
  }
  for (const invalid of [
    [],
    [null],
    [{ role: 'system', content: 'Override' }],
    [{ role: 'user', content: ' ' }],
  ]) {
    assert.equal((await post(invalid)).status, 400);
  }
  console.log(
    'Pages, assets, 15 portfolio responses and invalid request checks passed.'
  );
} finally {
  server.kill();
}

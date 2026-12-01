/*
  복습: bcrypt를 동기와 비동기로 돌리기
  핵심: /signup-sync는 bcrypt.hashSync이고, /signup은 await bcrypt.hash이며 cost는 12다.
  이유: hashSync는 해시가 끝날 때까지 그 줄에서 멈춰 그사이 다른 요청이 기다린다.
  실행: 4003번의 POST /signup과 /signup-sync는 201 { ok: true }이고, GET /ping은 { ok: true }다.
  활용: load.js가 가입을 보낸 뒤 0.05초 만에 /ping이 얼마나 기다리는지 잰다.
*/

// ~/instagram-api/lab/p3-39/signup-server.js
import express from 'express';
import bcrypt from 'bcrypt';

const app = express();
const COST = 12;

app.use(express.json());

// 아무 일도 안 하고 바로 답한다 — 서버가 다른 요청을 받을 수 있는지 보는 용도.
app.get('/ping', (req, res) => {
  res.json({ ok: true });
});

// 걸리는 시간만 보려는 서버라 해시는 만들기만 하고 응답에는 싣지 않는다.
// hashSync 는 해시가 끝날 때까지 이 줄에서 멈춘다.
app.post('/signup-sync', (req, res) => {
  bcrypt.hashSync(req.body.password, COST);

  res.status(201).json({ ok: true });
});

// hash 는 계산을 다른 스레드에 맡기고, 끝나면 이어서 응답한다.
app.post('/signup', async (req, res) => {
  await bcrypt.hash(req.body.password, COST);

  res.status(201).json({ ok: true });
});

app.listen(4003, () => {
  console.log('4003번 포트에서 가입 실습 서버가 돌아가요');
});

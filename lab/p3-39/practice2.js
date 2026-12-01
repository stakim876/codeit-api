/*
  복습: 이 컴퓨터에서 bcrypt cost 고르기
  핵심: cost 10부터 15까지 bcrypt.hash 한 번이 LIMIT_MS 250을 넘기 전의 가장 큰 cost를 chosen으로 둔다.
  이유: cost가 너무 낮으면 맞히기 쉽고, 너무 높으면 가입과 로그인이 그 시간만큼 늦어진다.
  실행: 실행하면 cost 10부터의 밀리초와 «이 컴퓨터에서 고를 cost»가 터미널에 나온다.
  활용: cost.js는 8, 10, 12, 14의 시간만 찍고, signup-server.js는 cost 12로 고정한다.
*/

// ~/instagram-api/lab/p3-39/practice2.js
import bcrypt from 'bcrypt';

// 해시 한 번이 이 시간(ms)을 넘지 않는 가장 큰 cost 를 고른다.
const LIMIT_MS = 250;
let chosen = 10;

for (let cost = 10; cost <= 15; cost += 1) {
  const started = performance.now();
  await bcrypt.hash('qwer1234', cost);
  const ms = Math.round(performance.now() - started);

  console.log(`cost ${cost}: ${ms}ms`);
  if (ms > LIMIT_MS) break;
  chosen = cost;
}

console.log(`이 컴퓨터에서 고를 cost: ${chosen}`);

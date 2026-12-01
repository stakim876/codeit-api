/*
  복습: bcrypt 10만 번을 20번으로 짐작하기
  핵심: samplePasswords의 앞 COUNT 20개만 bcrypt.hash(password, 12)하고, 한 번의 시간으로 10만 번을 시간으로 늘린다.
  이유: cost 12로 10만 번을 그대로 돌리면 너무 오래 걸려 앞부분만 재고 비율로 짐작한다.
  실행: 실행하면 한 번에 걸린 밀리초와 10만 번에 걸릴 시간이 두 줄로 나온다.
  활용: homework2.js가 이 20번 짐작을 솔트 없는 SHA-256, 솔트 있는 SHA-256과 나란히 찍는다.
*/

// ~/instagram-api/lab/p3-39/cost-bcrypt.js
import bcrypt from 'bcrypt';
import { samplePasswords } from './words.js';

// bcrypt 로 10만 번은 너무 오래 걸린다 — 앞의 20개만 해시해 보고, 걸린 시간으로 10만 개를 짐작한다.
const COUNT = 20;
const started = performance.now();
let count = 0;

for (const password of samplePasswords()) {
  if (count === COUNT) break;
  await bcrypt.hash(password, 12);
  count += 1;
}

const each = (performance.now() - started) / COUNT;
const hours = (each * 100000) / 1000 / 60 / 60;

console.log(`bcrypt(cost 12)로 ${COUNT}번 해시해 보니 한 번에 ${Math.round(each)}ms 걸렸어요.`);
console.log(`같은 방식으로 10만 번 해시하려면 ${hours.toFixed(1)}시간쯤 걸려요.`);

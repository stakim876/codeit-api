/*
  복습: SHA-256으로 예시 10만 번 해시하기
  핵심: samplePasswords를 돌며 sha256을 부르고, 횟수와 performance.now 차이를 찍는다.
  이유: 솔트도 bcrypt도 없는 해시가 얼마나 빠른지 알아야 뒤의 솔트와 bcrypt와 비교가 된다.
  실행: 실행하면 SHA-256으로 10만 번 해시에 걸린 밀리초가 한 줄로 나온다.
  활용: cost-salted.js는 같은 목록을 다섯 사람의 salt마다 다시 해시한다.
*/

// ~/instagram-api/lab/p3-39/cost-sha256.js
import { createHash } from 'node:crypto';
import { samplePasswords } from './words.js';

const sha256 = (text) => createHash('sha256').update(text).digest('hex');

// 예시 비밀번호 10만 개를 SHA-256 으로 한 번씩 해시하는 데 걸리는 시간.
const started = performance.now();
let count = 0;

for (const password of samplePasswords()) {
  sha256(password);
  count += 1;
}

console.log(`SHA-256으로 ${count}번 해시하는 데 ${Math.round(performance.now() - started)}ms 걸렸어요.`);

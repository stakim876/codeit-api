/*
  복습: 솔트가 다르면 사람마다 다시 해시하기
  핵심: users를 돌며 각 user.salt를 samplePasswords 앞에 붙여 sha256한다.
  이유: 솔트가 사람마다 달라 10만 개 표를 한 번 만들어 다섯 명에게 같이 쓸 수 없다.
  실행: 실행하면 다섯 명의 솔트를 붙인 해시 횟수와 밀리초가 한 줄로 나온다.
  활용: users-salted.js의 salt와 words.js의 samplePasswords를 이 측정이 읽는다.
*/

// ~/instagram-api/lab/p3-39/cost-salted.js
import { createHash } from 'node:crypto';
import { users } from './users-salted.js';
import { samplePasswords } from './words.js';

const sha256 = (text) => createHash('sha256').update(text).digest('hex');

// 솔트가 사람마다 다르니, 같은 예시 10만 개라도 사람마다 그 솔트를 붙여 따로 해시해야 한다.
const started = performance.now();
let count = 0;

for (const user of users) {
  for (const password of samplePasswords()) {
    sha256(user.salt + password);
    count += 1;
  }
}

console.log(`${users.length}명의 솔트를 붙여 ${count}번 해시하는 데 ${Math.round(performance.now() - started)}ms 걸렸어요.`);

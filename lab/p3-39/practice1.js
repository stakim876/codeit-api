/*
  복습: 솔트와 해시로 비밀번호 확인하기
  핵심: checkPassword가 sha256(saved.salt + password)를 saved.hash와 비교한다.
  이유: 저장해 둔 것은 원문이 아니라 솔트와 해시라, 로그인할 때도 같은 솔트를 붙여야 한다.
  실행: qwer1234는 true, qwer1235는 false이고, 같은 비밀번호를 두 번 해시하면 hash가 다르다.
  활용: salt.js의 hashPassword가 이 확인에 필요한 salt와 hash를 만든다.
*/

// ~/instagram-api/lab/p3-39/practice1.js
import { createHash, randomBytes } from 'node:crypto';

const sha256 = (text) => createHash('sha256').update(text).digest('hex');

// 가입할 때 — 솔트를 새로 만들어 비밀번호 앞에 붙인 뒤 해시한다.
function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');

  return { salt, hash: sha256(salt + password) };
}

// 로그인할 때 — 입력한 비밀번호가 저장해 둔 비밀번호와 같은지 알려 준다.
function checkPassword(password, saved) {
  const hash = sha256(saved.salt + password);

  return hash === saved.hash;
}

const saved = hashPassword('qwer1234');

console.log(checkPassword('qwer1234', saved));
console.log(checkPassword('qwer1235', saved));
// 같은 비밀번호를 두 번 해시하면 솔트가 달라서 해시도 달라야 한다.
console.log(hashPassword('qwer1234').hash !== hashPassword('qwer1234').hash);

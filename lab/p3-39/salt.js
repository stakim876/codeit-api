/*
  복습: 가입할 때마다 솔트를 새로 붙이기
  핵심: hashPassword가 randomBytes(16) 솔트를 비밀번호 앞에 붙여 sha256하고 salt와 hash를 함께 돌려준다.
  이유: 솔트가 없으면 같은 비밀번호의 해시가 같아, 표를 한 번 만들면 여러 사람에게 다시 쓴다.
  실행: hashPassword('qwer1234')를 두 번 찍으면 salt와 hash가 둘 다 다르다.
  활용: practice1의 checkPassword가 저장해 둔 salt를 붙여 다시 계산한다.
*/

// ~/instagram-api/lab/p3-39/salt.js
import { createHash, randomBytes } from 'node:crypto';

const sha256 = (text) => createHash('sha256').update(text).digest('hex');

// 가입할 때마다 무작위 16바이트(솔트)를 새로 만들어 비밀번호 앞에 붙인 뒤 해시한다.
// 솔트는 해시와 함께 저장한다 — 로그인할 때 같은 솔트를 붙여 다시 계산해야 하니까.
function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');

  return { salt, hash: sha256(salt + password) };
}

console.log(hashPassword('qwer1234'));
console.log(hashPassword('qwer1234'));

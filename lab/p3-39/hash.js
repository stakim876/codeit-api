/*
  복습: 같은 글자는 같은 SHA-256
  핵심: sha256이 createHash('sha256').digest('hex')로 항상 64글자를 만든다.
  이유: 비밀번호를 그대로 두면 저장소가 드러날 때 원문이 보이고, 해시는 같은 입력을 같은 출력으로 바꾼다.
  실행: jaehoon1234를 두 번 찍으면 같고, jaehoon1235는 다르며, 긴 문장도 64글자다.
  활용: salt.js가 이 sha256 앞에 randomBytes로 만든 솔트를 붙인다.
*/

// ~/instagram-api/lab/p3-39/hash.js
import { createHash } from 'node:crypto';

// 글자를 SHA-256 해시로 바꾼다 — 결과는 16진수 64글자다.
const sha256 = (text) => createHash('sha256').update(text).digest('hex');

console.log(sha256('jaehoon1234'));
console.log(sha256('jaehoon1234'));
console.log(sha256('jaehoon1235'));
console.log(sha256('비밀번호가 아무리 길어도 해시의 길이는 같아요'));

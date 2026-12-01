/*
  복습: 로그인 뒤 돌아갈 주소 거르기
  핵심: isSafe가 URL(next, SITE).origin이 http://localhost:3001과 같을 때만 true다.
  이유: next를 Location에 그대로 쓰면 //evil.example처럼 다른 사이트로 보낸다.
  실행: /jaehoon은 통과이고, https://evil.example, //evil.example, javascript:alert(1), undefined는 거절과 실제 이동 주소가 찍힌다.
  활용: 수업 화면의 로그인 복귀 주소도 우리 origin 안의 경로만 받아야 한다.
*/

// ~/instagram-api/lab/p3-45/practice3.js
const SITE = 'http://localhost:3001';

// 로그인한 뒤 돌아갈 주소로 써도 되는 값인가 — 우리 화면 안의 주소일 때만 true.
function isSafe(next) {
  if (typeof next !== 'string' || !URL.canParse(next, SITE)) return false;

  return new URL(next, SITE).origin === SITE;
}

const values = [
  '/jaehoon',
  '/jaehoon/saved?tab=1',
  'https://evil.example/login',
  '//evil.example/login',
  '/\\evil.example/login',
  'javascript:alert(1)',
  'https://localhost:3001/jaehoon',
  undefined, // 주소에 ?next= 가 없을 때 req.query.next 의 값
];

for (const next of values) {
  // 브라우저가 이 값을 Location 으로 받으면 실제로 가게 되는 주소
  const goes = URL.canParse(next, SITE) ? new URL(next, SITE).href : '(주소가 아니에요)';

  console.log(`${isSafe(next) ? '통과' : '거절'}  ${next}  →  ${goes}`);
}

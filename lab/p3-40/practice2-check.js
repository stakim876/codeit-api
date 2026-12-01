/*
  복습: 비밀번호 찾기 응답이 가입 여부로 갈리는지 재기
  핵심: check가 localhost:4002/password-reset을 TIMES 5번 보내고 마지막 status, message, 평균 밀리초를 찍는다.
  이유: 문장이 같아도 시간 차이가 크면 가입한 이메일을 그 차이로 알 수 있다.
  실행: bomi@example.com과 nobody@example.com 두 줄에 200과 같은 문장, 평균 밀리초가 나온다.
  활용: practice2.js가 메일을 기다리지 않고 같은 JSON을 바로 보내는 쪽을 이 측정이 확인한다.
*/

// ~/instagram-api/lab/p3-40/practice2-check.js
// 가입한 이메일과 가입하지 않은 이메일로 비밀번호 찾기를 다섯 번씩 보내, 응답과 평균 시간을 나란히 찍는다.
const RESET = 'http://localhost:4002/password-reset';
const TIMES = 5;

async function check(email) {
  let total = 0;
  let last;

  for (let i = 0; i < TIMES; i += 1) {
    const started = performance.now();
    const res = await fetch(RESET, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    last = `${res.status} ${(await res.json()).message}`;
    total += performance.now() - started;
  }

  return `${last} · 평균 ${Math.round(total / TIMES)}ms`;
}

console.log('가입한 이메일       ', await check('bomi@example.com'));
console.log('가입하지 않은 이메일', await check('nobody@example.com'));

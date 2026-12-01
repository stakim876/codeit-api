/*
  복습: 로그인 실패 세 가지의 평균 시간
  핵심: averageMs가 localhost:3000/api/v2/auth/login을 TIMES 5번 보내고 평균 밀리초를 찍는다.
  이유: 없는 이름, 비밀번호가 없는 사람, 틀린 비밀번호의 시간이 다르면 그 차이로 계정이 있는지 알 수 있다.
  실행: 없는 사용자 이름, minji, seoyeon 세 줄의 평균 밀리초가 터미널에 나온다.
  활용: homework1.js의 DUMMY_HASH 비교는 없는 이메일도 해시 비교를 하게 해 이 시간 차이를 줄인다.
*/

// ~/instagram-api/lab/p3-40/timing.js
// 로그인이 실패하는 세 경우를 다섯 번씩 보내고, 응답이 오기까지 걸린 시간의 평균을 나란히 찍는다.
const LOGIN = 'http://localhost:3000/api/v2/auth/login';
const TIMES = 5;

async function averageMs(body) {
  let total = 0;

  for (let i = 0; i < TIMES; i += 1) {
    const started = performance.now();
    const res = await fetch(LOGIN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    await res.text();
    total += performance.now() - started;
  }

  return Math.round(total / TIMES);
}

console.log('없는 사용자 이름    ', await averageMs({ username: 'nobody', password: 'wrong-password' }), 'ms');
console.log('비밀번호가 없는 사람', await averageMs({ username: 'minji', password: 'wrong-password' }), 'ms');
console.log('틀린 비밀번호       ', await averageMs({ username: 'seoyeon', password: 'wrong-password' }), 'ms');

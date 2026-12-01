/*
  복습: bcrypt cost가 한 번에 걸리는 시간
  핵심: cost 8, 10, 12, 14마다 bcrypt.hash('qwer1234', cost)의 밀리초와 해시 문자열을 찍는다.
  이유: cost가 1 오를 때마다 계산이 대략 두 배가 되어, 숫자만 보고는 이 컴퓨터의 시간을 모른다.
  실행: 실행하면 cost 네 개의 밀리초와 $2로 시작하는 해시가 터미널에 나온다.
  활용: practice2.js가 250ms를 넘지 않는 가장 큰 cost를 이 시간표에서 고르는 쪽으로 간다.
*/

// ~/instagram-api/lab/p3-39/cost.js
import bcrypt from 'bcrypt';

// cost 를 하나씩 올리며 해시 한 번에 걸리는 시간을 본다.
for (const cost of [8, 10, 12, 14]) {
  const started = performance.now();
  const hash = await bcrypt.hash('qwer1234', cost);

  console.log(`cost ${cost}: ${Math.round(performance.now() - started)}ms  ${hash}`);
}

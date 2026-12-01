/*
  복습: 쿠키 없이 로그인 서비스만 부르기
  핵심: authService.login('jaehoon')의 sessionId를 whoAmI와 logout에 그대로 넘긴다.
  이유: 로그인 흐름이 쿠키에만 있으면 서비스가 세션을 만들고 지우는 순서를 따로 볼 수 없다.
  실행: 로그인과 «나는 누구» 뒤에 로그아웃하면 whoAmI는 error.status를 찍고, hana 로그인도 실패 status다.
  활용: 수업 서버의 로그인 라우트가 이 login, whoAmI, logout을 쿠키와 연결한다.
*/

// ~/instagram-api/lab/p3-36/homework2.js
import * as authService from '../../services/authService.js';
import { prisma } from '../../db.js';

// HTTP 요청 없이 서비스만 불러 로그인 흐름을 차례로 확인한다 — 쿠키는 어디에도 없다.
const { user, sessionId } = await authService.login('jaehoon');
console.log('로그인했어요', user.username, sessionId.length);

const me = await authService.whoAmI(sessionId);
console.log('나는 누구', me.username);

authService.logout(sessionId);
console.log('로그아웃했어요');

try {
  await authService.whoAmI(sessionId);
} catch (error) {
  console.log('나는 누구', error.status, error.message);
}

try {
  await authService.login('hana');
} catch (error) {
  console.log('없는 이름으로 로그인', error.status, error.message);
}

await prisma.$disconnect();

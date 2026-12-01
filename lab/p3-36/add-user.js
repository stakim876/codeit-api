/*
  복습: 터미널에서 회원을 바로 만들기
  핵심: userService.createUser({ username: 'jiho', name: '김지호', phone: '010-5555-1234' })를 HTTP 없이 부른다.
  이유: 관리자가 사람을 넣을 때도 라우트를 거치지 않고 서비스의 검사와 저장을 그대로 써야 한다.
  실행: 실행하면 «가입시켰어요»와 jiho의 사용자 객체가 터미널에 찍힌다.
  활용: homework1의 POST /admin/users가 같은 createUser를 요청 본문으로 부른다.
*/

// ~/instagram-api/lab/p3-36/add-user.js
import * as userService from '../../services/userService.js';
import { prisma } from '../../db.js';

// 관리자가 터미널에서 사람을 바로 가입시킨다 — HTTP 요청 없이 서비스를 부른다.
const user = await userService.createUser({
  username: 'jiho',
  name: '김지호',
  phone: '010-5555-1234',
});

console.log('가입시켰어요', user);

await prisma.$disconnect();

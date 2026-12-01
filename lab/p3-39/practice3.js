/*
  복습: 비밀번호까지 정해 회원 만들기
  핵심: userService.createUser에 username admin.hong, phone, password admin1234!를 함께 넘긴다.
  이유: 관리자 계정도 터미널에서 만들 때 비밀번호를 평문으로 저장하지 않고 서비스가 해시하게 한다.
  실행: 실행하면 «가입시켰어요»와 admin.hong의 사용자 객체가 터미널에 찍힌다.
  활용: p3-40의 set-password.js가 이미 있는 jaehoon의 비밀번호를 userService.setPassword로 정한다.
*/

// ~/instagram-api/lab/p3-39/practice3.js
import * as userService from '../../services/userService.js';
import { prisma } from '../../db.js';

// 관리자가 터미널에서 사람을 바로 가입시킨다 — 이번에는 비밀번호도 정해 준다.
const user = await userService.createUser({
  username: 'admin.hong',
  name: '관리자',
  phone: '010-7777-1234',
  password: 'admin1234!',
});

console.log('가입시켰어요', user);

await prisma.$disconnect();

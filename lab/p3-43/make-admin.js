/*
  복습: 첫 관리자를 터미널에서 정하기
  핵심: userService.setRole(45, 'ADMIN')로 admin.hong의 역할을 바꾼다.
  이유: 역할은 가입 본문으로 받지 않으므로 첫 관리자는 서비스 함수로 정한다.
  실행: 실행하면 «역할을 바꿨어요»와 그 사용자의 객체가 터미널에 찍힌다.
  활용: practice3.js가 /api/v2/auth/me에서 이 역할이 아직 ADMIN인지 다시 읽는다.
*/

// ~/instagram-api/lab/p3-43/make-admin.js
import * as userService from '../../services/userService.js';
import { prisma } from '../../db.js';

// 관리자가 터미널에서 첫 관리자를 정한다 — 45번 admin.hong 의 역할을 ADMIN 으로.
const user = await userService.setRole(45, 'ADMIN');

console.log('역할을 바꿨어요', user);

await prisma.$disconnect();

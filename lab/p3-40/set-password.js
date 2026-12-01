/*
  복습: 이미 있는 사람의 비밀번호 정하기
  핵심: userService.setPassword('jaehoon', 'jaehoon1234')를 HTTP 없이 부른다.
  이유: 수업 계정의 비밀번호도 터미널에서 정할 때 서비스가 해시해 저장해야 한다.
  실행: 실행하면 «비밀번호를 정했어요»와 jaehoon의 사용자 객체가 터미널에 찍힌다.
  활용: timing.js가 seoyeon의 틀린 비밀번호로 수업 서버 로그인을 재기 전에 이런 비밀번호가 필요하다.
*/

// ~/instagram-api/lab/p3-40/set-password.js
import * as userService from '../../services/userService.js';
import { prisma } from '../../db.js';

// 관리자가 터미널에서 이미 있는 사람의 비밀번호를 정해 준다.
const user = await userService.setPassword('jaehoon', 'jaehoon1234');

console.log('비밀번호를 정했어요', user);

await prisma.$disconnect();

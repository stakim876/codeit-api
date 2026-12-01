/*
  복습: jaehoon의 역할을 명령 인자로 바꾸기
  핵심: userService.setRole(2, process.argv[2])가 붙인 ADMIN 또는 USER를 2번 사용자에 저장한다.
  이유: 역할은 토큰에 복사되므로, 바꾼 뒤 새 토큰을 받아야 수업 서버의 role이 바뀐다.
  실행: 실행하면 «역할을 바꿨어요»와 jaehoon의 객체가 터미널에 찍힌다. 붙인 값은 argv의 [2]다.
  활용: practice3.js가 옛 Access로 게시물을 부르면 토큰 안의 role은 아직 옛 값이다.
*/

// ~/instagram-api/lab/p3-44/set-role.js
import * as userService from '../../services/userService.js';
import { prisma } from '../../db.js';

// 관리자가 터미널에서 jaehoon(2번)의 역할을 바꾼다 — 명령 뒤에 붙인 값(ADMIN 또는 USER)으로.
// 파일을 실행하면 process.argv 의 [1] 에는 이 파일의 경로가 들어 있어서, 붙인 값은 [2] 에 있다.
const user = await userService.setRole(2, process.argv[2]);

console.log('역할을 바꿨어요', user);

await prisma.$disconnect();

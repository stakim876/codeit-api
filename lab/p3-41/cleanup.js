/*
  복습: 기한이 지난 세션 행 지우기
  핵심: prisma.session.deleteMany가 expiresAt lte new Date()인 행을 지우고, 남은 개수를 count로 찍는다.
  이유: 기한이 지난 행을 남겨 두면 표가 늘고, 지우는 기준이 getUserId와 다르면 아직 쓸 세션을 지운다.
  실행: 실행하면 지운 개수와 남은 세션 개수가 한 줄로 나온다.
  활용: homework2.js의 deleteMany는 기한이 아니라 비밀번호를 바꾼 사람의 다른 세션을 지운다.
*/

// ~/instagram-api/lab/p3-41/cleanup.js
import { prisma } from '../../db.js';

// 기한이 지난 세션 — expires_at 이 지금이거나 그보다 앞인 행을 한 번에 지운다(getUserId 와 같은 기준).
const { count } = await prisma.session.deleteMany({
  where: { expiresAt: { lte: new Date() } },
});
const left = await prisma.session.count();

console.log(`기한이 지난 세션 ${count}개를 지웠어요. 남은 세션은 ${left}개예요.`);

await prisma.$disconnect();

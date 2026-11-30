/*
  복습: 세션 행을 데이터베이스에 두기
  핵심: 세션 ID로 행을 만들고, 찾고, 지운다. 기한이 지난 행은 없는 것으로 보고 찾은 김에 지운다.
  이유: 메모리에만 두면 서버가 다시 뜨면 로그인 상태가 사라진다.
  실행: createSession, findSession, deleteSession이 sessions 표를 본다.
  활용: 로그아웃하면 그 세션 ID로는 다시 통과하지 못한다.
*/

// ~/instagram-api/services/sessionService.js
import { randomUUID } from 'node:crypto';
import { prisma } from '../db.js';

// 로그인을 남겨 둘 기간 — 7일(밀리초). 로그인 쿠키의 maxAge 도 이 값을 쓴다.
export const SESSION_LIFETIME = 1000 * 60 * 60 * 24 * 7;

// 세션 하나가 sessions 테이블의 한 행이다. 서버가 다시 떠도 테이블은 남는다.
export async function createSession(userId) {
  const session = await prisma.session.create({
    data: {
      id: randomUUID(),
      userId,
      expiresAt: new Date(Date.now() + SESSION_LIFETIME),
    },
  });

  return session.id;
}

// 테이블에 그 세션이 없거나 기한이 지났으면 undefined 가 나온다.
export async function getUserId(sessionId) {
  // 세션 ID 가 없으면 찾을 것도 없다 — findUnique 는 undefined 를 받으면 에러로 멈춘다.
  if (!sessionId) return undefined;

  const session = await prisma.session.findUnique({ where: { id: sessionId } });

  if (!session) return undefined;

  // 기한이 지난 세션은 없는 것과 같다 — 찾은 김에 테이블에서도 지운다.
  if (session.expiresAt <= new Date()) {
    await deleteSession(sessionId);
    return undefined;
  }

  return session.userId;
}

export async function deleteSession(sessionId) {
  // 세션 ID 가 없으면 여기서 끝낸다 — undefined 를 넘기면 조건이 사라져 모든 세션을 지운다.
  if (!sessionId) return;

  await prisma.session.deleteMany({ where: { id: sessionId } });
}

// 한 사람의 세션을 모두 지운다 — 그 사람이 로그인해 둔 기기가 몇 개든 한 번에.
export async function deleteUserSessions(userId) {
  // 사람 번호가 없으면 여기서 끝낸다 — undefined 를 넘기면 조건이 사라져 모든 사람의 세션을 지운다.
  if (userId === undefined) return 0;

  const { count } = await prisma.session.deleteMany({ where: { userId } });

  return count;
}

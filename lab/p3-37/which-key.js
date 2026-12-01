/*
  복습: 409가 어느 고유 키에서 났는지 보기
  핵심: tryCreate가 prisma.user.create 실패의 error.code와 driverAdapterError.cause를 찍는다.
  이유: 가입 409만 보면 사용자 이름이 겹친 것인지 휴대폰 번호가 겹친 것인지 알 수 없다.
  실행: jaehoon과 01042427777을 다시 넣으면 서로 다른 code와 cause가 터미널에 나온다.
  활용: homework2의 FIELD가 USERNAME_TAKEN과 PHONE_TAKEN을 화면 칸으로 나눈다.
*/

// ~/instagram-api/lab/p3-37/which-key.js
import { prisma } from '../../db.js';

// 가입이 409 로 끝날 때 Prisma 가 받는 데이터베이스 에러를 그대로 찍어 본다.
async function tryCreate(data) {
  try {
    await prisma.user.create({ data });
  } catch (error) {
    console.log(error.code, error.meta.driverAdapterError.cause);
  }
}

// 이미 있는 사용자 이름
await tryCreate({ username: 'jaehoon', name: '김재훈' });
// 이미 있는 휴대폰 번호 — 위 envelope.http 에서 가입시킨 번호
await tryCreate({ username: 'taeyang3', name: '한태양', phone: '01042427777' });

await prisma.$disconnect();

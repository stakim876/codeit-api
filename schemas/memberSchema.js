/*
  복습: 사람 찾기 쿼리와 프로필 사진 본문
  핵심: keyword는 없어도 되고 50자까지다. imageUrl은 /uploads/로 시작해야 한다.
  이유: 검색어가 없으면 빈 목록이다. 사진 주소가 우리 업로드가 아니면 다른 서버 주소를 프로필에 심을 수 있다.
  실행: memberSearchQuerySchema와 profileImageSchema를 members 라우터가 쓴다.
  활용: 사람 찾기와 프로필 사진 바꾸기 요청이 이 규칙을 통과해야 한다.
*/

// ~/instagram-api/schemas/memberSchema.js
import { z } from 'zod';

// 사람 찾기 주소의 쿼리 문자열 - 검색어는 없어도 된다(없으면 빈 배열).
export const memberSearchQuerySchema = z.object({
  keyword: z.string().max(50).optional().describe('사용자 이름에 들어 있는 글자'),
});

// 프로필 사진 바꾸기의 본문 - 사진은 먼저 올리고, 받은 주소(/uploads/…)를 보낸다.
export const profileImageSchema = z.object({
  imageUrl: z.string().startsWith('/uploads/').describe('사진 올리기 응답의 imageUrls 에 든 주소 하나'),
});

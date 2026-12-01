/*
  복습: 해시태그 그리드 쿼리
  핵심: limit은 1~50이고 기본은 12다. cursor는 앞 응답의 nextCursor다.
  이유: 그리드가 한 줄에 셋이라 기본 개수는 3의 배수다. 상한이 없으면 한 태그의 글을 한 번에 다 달라고 할 수 있다.
  실행: hashtagPostsQuerySchema를 GET /hashtags/:name/posts가 쓴다.
  활용: 해시태그 화면이 limit과 cursor로 다음 칸을 받는다.
*/

// ~/instagram-api/schemas/hashtagSchema.js
import { z } from 'zod';

// 해시태그 게시물 목록 주소의 쿼리 문자열 - 게시물 목록과 같은 규칙이고 한 페이지의 기본 수만 다르다.
// 그리드가 한 줄에 셋이라 기본값은 셋의 배수인 12 다.
export const hashtagPostsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).optional().describe('한 페이지의 게시물 수 - 없으면 12'),
  cursor: z.string().min(1).optional().describe('앞 응답의 nextCursor 그대로'),
});

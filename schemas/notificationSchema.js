/*
  복습: 알림 목록 쿼리
  핵심: limit은 1~50이고 없으면 20이다. cursor는 앞 응답 그대로다.
  이유: 알림도 시각과 번호 커서라, 푼 값 검사는 커서 함수가 한다. 스키마는 문자열인지만 본다.
  실행: notificationListQuerySchema를 GET /notifications가 쓴다.
  활용: 알림 패널이 다음 페이지에 nextCursor를 그대로 보낸다.
*/

// ~/instagram-api/schemas/notificationSchema.js
import { z } from 'zod';

// 알림 목록 주소의 쿼리 문자열 - 한 페이지는 limit 개이고, 없으면 20개 · 많아야 50개다.
export const notificationListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).optional().describe('한 페이지의 알림 수 - 없으면 20'),
  cursor: z.string().min(1).optional().describe('앞 응답의 nextCursor 그대로'),
});

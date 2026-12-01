/*
  복습: 연결을 막을 초
  핵심: seconds는 0부터 60까지이고 없으면 10초다.
  이유: 막힌 시간이 길면 시험이 끝나고도 연결이 안 된다.
  실행: connectionDropQuerySchema를 개발용 DELETE의 validateQuery가 쓴다.
  활용: devController가 이 초만큼 dropConnections에 넘긴다.
*/

// ~/instagram-api/schemas/devSchema.js
import { z } from 'zod';

// 개발용 연결 끊기 - 몇 초 동안 다시 붙지 못하게 할지. 없으면 10초 · 0 이면 막지 않는다 · 많아야 60초다.
export const connectionDropQuerySchema = z.object({
  seconds: z.coerce.number().int().min(0).max(60).optional().describe('다시 붙지 못하게 할 초 - 없으면 10'),
});

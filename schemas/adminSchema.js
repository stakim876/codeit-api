/*
  복습: 역할 변경 본문
  핵심: role은 Prisma Role enum에 있는 값만 받는다.
  이유: 없는 역할을 저장하면 데이터베이스가 500을 던진다. 스키마에서 400으로 거른다.
  실행: roleSchema를 PATCH /admin/users/:userId/role의 validateBody가 쓴다.
  활용: 관리자 화면이 USER나 ADMIN을 보낸다.
*/

// ~/instagram-api/schemas/adminSchema.js
import { z } from 'zod';
import { Role } from '@prisma/client';

// 역할 바꾸기는 역할 하나만 받는다 — schema.prisma 의 enum Role 에 있는 값이어야 한다.
export const roleSchema = z.object({
  role: z.enum(Role),
});

/*
  복습: zod 쿼리 스키마를 JSON Schema로 뽑기
  핵심: z.toJSONSchema(postListQuerySchema, { io: 'input' })가 입력 규칙을 JSON으로 찍는다.
  이유: 검사에 쓰는 스키마와 문서의 모양을 따로 적으면 한쪽만 고쳐 문서가 틀린다.
  실행: 이 파일을 실행하면 postListQuerySchema의 입력 JSON Schema가 터미널에 나온다.
  활용: practice3의 toSchema가 공지 스키마에 같은 toJSONSchema를 쓴다.
*/

// ~/instagram-api/lab/p3-34/schema.js
import { z } from 'zod';
import { postListQuerySchema } from '../../schemas/postSchema.js';

console.log(JSON.stringify(z.toJSONSchema(postListQuerySchema, { io: 'input' }), null, 2));

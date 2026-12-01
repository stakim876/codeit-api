/*
  복습: 사람 찾기와 프로필 사진 주소
  핵심: GET /search는 keyword 쿼리고, PUT /me/profile-image는 /uploads/로 시작하는 주소만 받는다.
  이유: 사진 파일 자체를 여기로 받지 않는다. 먼저 올린 주소만 프로필에 붙인다.
  실행: 검색은 쿼리 검사, 사진 변경은 본문 검사 뒤에 컨트롤러다. 다른 메서드는 405다.
  활용: 사람 찾기 화면과 프로필 사진 바꾸기가 이 주소를 쓴다.
*/

// ~/instagram-api/routes/members.js
import express from 'express';
import * as memberController from '../controllers/memberController.js';
import { validateQuery, validateBody } from '../middlewares/validate.js';
import { allowOnly } from '../middlewares/methods.js';
import { memberSearchQuerySchema, profileImageSchema } from '../schemas/memberSchema.js';

const router = express.Router();

router.get('/search', validateQuery(memberSearchQuerySchema), memberController.search);
router.put('/me/profile-image', validateBody(profileImageSchema), memberController.updateProfileImage);

router.all('/search', allowOnly('GET'));
router.all('/me/profile-image', allowOnly('PUT'));

export default router;

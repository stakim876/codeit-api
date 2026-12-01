/*
  복습: 관리자 주소 지도
  핵심: 이 라우터에 들어온 요청은 모두 requireAdmin을 먼저 지난다. 역할 변경 본문은 roleSchema다.
  이유: 사람 목록과 역할 변경을 라우트마다 관리자 검사를 빠뜨리면 일반 로그인으로 역할을 바꿀 수 있다.
  실행: GET /users와 PATCH /users/:userId/role만 받는다. 다른 메서드는 405다.
  활용: app.js가 로그인 확인 뒤에 /admin으로 이 라우터를 붙인다.
*/

// ~/instagram-api/routes/admin.js
import express from 'express';
import * as adminController from '../controllers/adminController.js';
import { requireAdmin } from '../middlewares/auth.js';
import { validateBody } from '../middlewares/validate.js';
import { parseUserId } from '../middlewares/params.js';
import { allowOnly } from '../middlewares/methods.js';
import { roleSchema } from '../schemas/adminSchema.js';

const router = express.Router();

// 이 라우터에 들어온 요청은 모두 requireAdmin 부터 지나간다.
router.use(requireAdmin);
router.param('userId', parseUserId);

router.get('/users', adminController.listUsers);
router.patch('/users/:userId/role', validateBody(roleSchema), adminController.changeRole);

router.all('/users', allowOnly('GET'));
router.all('/users/:userId/role', allowOnly('PATCH'));

export default router;

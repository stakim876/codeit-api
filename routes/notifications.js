/*
  복습: 알림 주소 지도
  핵심: 목록, 안 본 수, 패널을 연 표시, 한 건 읽음만 있다. 누구의 알림인지는 라우터가 정하지 않는다.
  이유: 사용자 번호를 주소에 두면 남의 알림을 읽는다. 컨트롤러가 로그인 번호만 넘긴다.
  실행: GET /, GET /unseen, PATCH /seen, PATCH /:id/read만 받는다.
  활용: 알림 패널이 이 주소를 부른다.
*/

// ~/instagram-api/routes/notifications.js
import express from 'express';
import * as notificationController from '../controllers/notificationController.js';
import { validateQuery } from '../middlewares/validate.js';
import { allowOnly } from '../middlewares/methods.js';
import { parseNotificationId } from '../middlewares/params.js';
import { notificationListQuerySchema } from '../schemas/notificationSchema.js';

const router = express.Router();

// 주소에 알림 번호가 있으면 라우트로 들어가기 전에 숫자로 바꿔 둔다.
router.param('id', parseNotificationId);

router.get('/', validateQuery(notificationListQuerySchema), notificationController.list);
router.get('/unseen', notificationController.unseen);
router.patch('/seen', notificationController.seen);
router.patch('/:id/read', notificationController.read);

router.all('/', allowOnly('GET'));
router.all('/unseen', allowOnly('GET'));
router.all('/seen', allowOnly('PATCH'));
router.all('/:id/read', allowOnly('PATCH'));

export default router;

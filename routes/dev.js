/*
  복습: 개발용 연결 끊기 주소
  핵심: DELETE /connections/:username만 받고, 쿼리의 seconds는 0부터 60까지다.
  이유: 이 주소가 배포 서버에 붙으면 다른 사람의 연결을 끊을 수 있다. app.js가 production이 아닐 때만 붙인다.
  실행: validateQuery 뒤에 devController.dropUserConnections다.
  활용: 대화가 끊긴 사이를 시험할 때 이 주소를 부른다.
*/

// ~/instagram-api/routes/dev.js
import express from 'express';
import * as devController from '../controllers/devController.js';
import { validateQuery } from '../middlewares/validate.js';
import { allowOnly } from '../middlewares/methods.js';
import { connectionDropQuerySchema } from '../schemas/devSchema.js';

// 개발할 때만 쓰는 주소 - app.js 가 NODE_ENV 가 production 이 아닐 때만 붙인다.
const router = express.Router();

router.delete('/connections/:username', validateQuery(connectionDropQuerySchema), devController.dropUserConnections);

router.all('/connections/:username', allowOnly('DELETE'));

export default router;

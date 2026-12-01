/*
  복습: 주소와 컨트롤러 함수만 연결하기
  핵심: router.get('/', tagController.list)와 router.post('/', tagController.create)만 적는다.
  이유: 어느 주소가 어느 함수로 가는지와, 이름을 어떻게 저장하는지를 한 파일에 섞지 않는다.
  실행: 이 라우터를 /api/tags에 붙이면 GET /api/tags와 POST /api/tags가 열린다.
  활용: app.js가 app.use('/api/tags', tagsRouter)로 이 라우터를 4002에 단다.
*/

// ~/instagram-api/lab/p3-36/practice2/routes/tags.js
import express from 'express';
import * as tagController from '../controllers/tagController.js';

const router = express.Router();

router.get('/', tagController.list);
router.post('/', tagController.create);

export default router;

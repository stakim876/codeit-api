/*
  복습: 해시태그 게시물 주소 지도
  핵심: GET /:name/posts만 받고, limit과 cursor는 hashtagPostsQuerySchema가 검사한다.
  이유: 태그 이름으로 글을 고르는 일은 서비스에 두고, 라우터는 주소와 쿼리 검사만 적는다.
  실행: 다른 메서드는 405다.
  활용: 해시태그 그리드가 이 주소를 커서로 이어서 부른다.
*/

// ~/instagram-api/routes/hashtags.js
import express from 'express';
import * as hashtagController from '../controllers/hashtagController.js';
import { validateQuery } from '../middlewares/validate.js';
import { allowOnly } from '../middlewares/methods.js';
import { hashtagPostsQuerySchema } from '../schemas/hashtagSchema.js';

const router = express.Router();

router.get('/:name/posts', validateQuery(hashtagPostsQuerySchema), hashtagController.posts);

router.all('/:name/posts', allowOnly('GET'));

export default router;

/*
  복습: 게시물 목록, 한 건, 생성, 수정, 삭제
  핵심: 목록 쿼리는 limit과 커서를 검사한다. 숫자로만 된 옛 커서는 지금 커서로 바꿔 받는다.
  이유: 이미 배포된 화면은 번호 커서를 보내고, 그 요청을 갑자기 400으로 돌리면 그 화면이 멈춘다.
  실행: GET / 는 validateQuery와 legacyCursor를 거친다. 받지 않는 메서드는 405다.
  활용: requests/cursor.http에서 옛 커서와 새 커서를 둘 다 보낸다.
*/

// ~/instagram-api/routes/posts.js
import express from 'express';
import * as postService from '../services/postService.js';
import { validateBody, validateQuery } from '../middlewares/validate.js';
import { parseId } from '../middlewares/params.js';
import { allowOnly } from '../middlewares/methods.js';
import { legacyCursor } from '../middlewares/legacyCursor.js';
import { postCreateSchema, postListQuerySchema, postUpdateSchema } from '../schemas/postSchema.js';

const router = express.Router();

// 주소에 이 이름의 값이 있으면, 라우트로 들어가기 전에 이 함수부터 한 번 부른다.
router.param('id', parseId);

router.get('/', validateQuery(postListQuerySchema), legacyCursor, async (req, res) => {
  const { limit, cursor, username } = res.locals.query;
  const page = await postService.getPosts({
    username,
    // 서버가 로그인 정보를 쓰기 전까지는 «누가 보는지» 를 주소에 실어 받는다.
    userId: Number(req.query.userId) || undefined,
    limit,
    cursor,
  });

  res.json(page);
});

router.get('/:id', async (req, res) => {
  const post = await postService.getPost(req.postId);

  res.json(post);
});

router.post('/', validateBody(postCreateSchema), async (req, res) => {
  const newPost = await postService.createPost(req.body);

  // 새 게시물을 가리키는 주소를 Location 헤더에 싣는다.
  res.status(201).location(`/api/posts/${newPost.id}`).json(newPost);
});

router.patch('/:id', validateBody(postUpdateSchema), async (req, res) => {
  const post = await postService.updatePost(req.postId, req.body);

  res.json(post);
});

router.delete('/:id', async (req, res) => {
  const deleted = await postService.removePost(req.postId);

  res.json(deleted);
});

// 위 라우트가 받지 않은 HTTP 메서드는 여기까지 내려온다 — 라우트보다 «아래» 에 둔다.
router.all('/', allowOnly('GET', 'POST'));
router.all('/:id', allowOnly('GET', 'PATCH', 'DELETE'));

export default router;

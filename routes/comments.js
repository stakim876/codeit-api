/*
  복습: 게시물 댓글 주소 지도
  핵심: mergeParams로 게시물 번호를 받고, 모든 요청이 parseId를 지난다. 답글 목록은 /:commentId/replies다.
  이유: 게시물 번호를 이 라우터가 다시 검사하지 않으면 댓글이 다른 글에 붙는다.
  실행: GET과 POST /, DELETE /:commentId, GET /:commentId/replies만 받는다.
  활용: app.js가 /posts/:id/comments에 이 라우터를 붙인다.
*/

// ~/instagram-api/routes/comments.js
import express from 'express';
import * as commentController from '../controllers/commentController.js';
import { validateBody, validateQuery } from '../middlewares/validate.js';
import { parseCommentId, parseId } from '../middlewares/params.js';
import { allowOnly } from '../middlewares/methods.js';
import { commentCreateSchema, commentListQuerySchema, replyListQuerySchema } from '../schemas/commentSchema.js';

// app.js 가 붙인 주소(/api/posts/:id/comments)의 :id 까지 req.params 로 받는다.
const router = express.Router({ mergeParams: true });

// 이 라우터에 들어온 요청은 모두 어느 게시물의 댓글이라서, 게시물 번호부터 확인한다.
router.use(parseId);

// 주소에 댓글 번호가 있으면 라우트로 들어가기 전에 숫자로 바꿔 둔다.
router.param('commentId', parseCommentId);

router.get('/', validateQuery(commentListQuerySchema), commentController.list);
router.post('/', validateBody(commentCreateSchema), commentController.create);
router.delete('/:commentId', commentController.remove);
router.get('/:commentId/replies', validateQuery(replyListQuerySchema), commentController.listReplies);

router.all('/', allowOnly('GET', 'POST'));
router.all('/:commentId', allowOnly('DELETE'));
router.all('/:commentId/replies', allowOnly('GET'));

export default router;

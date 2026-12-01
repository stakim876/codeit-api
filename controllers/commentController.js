/*
  복습: 댓글 목록, 답글, 작성, 삭제
  핵심: 글쓴이는 본문이 아니라 로그인 정보다. 댓글 하나를 받는 주소가 없어 Location은 싣지 않는다.
  이유: 작성자를 본문으로 받으면 다른 사람 이름으로 댓글을 달 수 있다.
  실행: list와 listReplies는 커서 페이지를, create는 201을, remove는 지운 결과를 보낸다.
  활용: routes/comments.js가 게시물 주소 아래의 댓글 라우터에서 부른다.
*/

// ~/instagram-api/controllers/commentController.js
import * as commentService from '../services/commentService.js';
import { sendData } from '../responses.js';

export async function list(req, res) {
  const { limit, cursor } = res.locals.query;
  const page = await commentService.getComments(req.postId, { limit, cursor });

  sendData(res, page);
}

export async function listReplies(req, res) {
  const { limit, cursor } = res.locals.query;
  const page = await commentService.getReplies(req.postId, req.commentId, { limit, cursor });

  sendData(res, page);
}

export async function create(req, res) {
  // 글쓴이는 게시물 만들기처럼 본문이 아니라 로그인 정보로 정한다.
  const comment = await commentService.createComment(req.postId, res.locals.userId, req.body.content, req.body.parentId);

  // 댓글 하나를 받는 주소가 없어서 Location 헤더는 싣지 않는다.
  res.status(201);
  sendData(res, comment);
}

export async function remove(req, res) {
  const result = await commentService.removeComment(req.postId, req.commentId, res.locals.userId);

  sendData(res, result);
}

/*
  복습: 주소의 번호를 정수로 바꾸기
  핵심: 정수가 아니면 그 자원이 없다는 404를 내고, 정수면 req.postId 같은 속성에 담는다.
  이유: 주소의 값은 문자열이라 그대로 쿼리에 넣으면 다른 글이 맞거나 500이 난다. 없는 번호와 숫자가 아닌 값을 같은 404로 답하면 번호 형식을 알려 주지 않는다.
  실행: parseId, parseUserId, parseCommentId, parseConversationId, parseNotificationId가 각각 다른 NotFound 코드를 쓴다.
  활용: 라우터의 router.param과 router.use가 라우트보다 먼저 이 함수를 부른다.
*/

// ~/instagram-api/middlewares/params.js
import { NotFoundError } from '../errors.js';

export function parseId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    next(new NotFoundError('POST_NOT_FOUND'));
    return;
  }

  req.postId = id;
  next();
}

export function parseUserId(req, res, next) {
  const userId = Number(req.params.userId);

  if (!Number.isInteger(userId)) {
    next(new NotFoundError('USER_NOT_FOUND'));
    return;
  }

  req.userId = userId;
  next();
}

export function parseCommentId(req, res, next) {
  const commentId = Number(req.params.commentId);

  if (!Number.isInteger(commentId)) {
    next(new NotFoundError('COMMENT_NOT_FOUND'));
    return;
  }

  req.commentId = commentId;
  next();
}

export function parseConversationId(req, res, next) {
  const conversationId = Number(req.params.id);

  if (!Number.isInteger(conversationId)) {
    next(new NotFoundError('CONVERSATION_NOT_FOUND'));
    return;
  }

  req.conversationId = conversationId;
  next();
}

export function parseNotificationId(req, res, next) {
  const notificationId = Number(req.params.id);

  if (!Number.isInteger(notificationId)) {
    next(new NotFoundError('NOTIFICATION_NOT_FOUND'));
    return;
  }

  req.notificationId = notificationId;
  next();
}

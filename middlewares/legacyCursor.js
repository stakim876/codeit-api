/*
  복습: 숫자만 있는 옛 게시물 커서를 받기
  핵심: cursor가 숫자만이면 그 게시물의 시각과 번호로 지금 커서를 만들어 바꿔 둔다. 그 글이 없으면 빈 목록으로 끝낸다.
  이유: 이미 배포된 화면은 번호 커서를 보내고, 그 요청을 갑자기 400으로 돌리면 그 화면이 멈춘다.
  실행: 옛 커서에만 Deprecation 헤더를 붙인다. 새 커서는 그대로 next한다.
  활용: routes/posts.js의 GET / 가 validateQuery 다음에 이 미들웨어를 둔다.
*/

// ~/instagram-api/middlewares/legacyCursor.js
import * as postService from '../services/postService.js';
import { sendData } from '../responses.js';
import { setDeprecation } from './deprecation.js';

// 커서가 «게시물 번호» 이던 때의 화면은 cursor=2 처럼 숫자만 보낸다.
// 지금 커서는 base64url 문자열이라, 숫자로만 된 커서는 옛 화면이 보낸 것이다.
const OLD_CURSOR = /^\d{1,9}$/;

export async function legacyCursor(req, res, next) {
  const { cursor } = res.locals.query;

  if (cursor === undefined || !OLD_CURSOR.test(cursor)) {
    next();
    return;
  }

  // 옛 커서로 온 요청에만 알린다 — 이 방식은 곧 사라지니 새 커서로 옮기라고.
  setDeprecation(res);

  const newCursor = await postService.cursorOf(Number(cursor));

  // 커서였던 게시물이 지워졌으면 이어 줄 위치를 모른다 — 옛 서버처럼 빈 목록으로 끝낸다.
  if (newCursor === null) {
    sendData(res, { items: [], hasNext: false, nextCursor: null });
    return;
  }

  // 옛 커서를 지금 커서로 바꿔 둔다 — 뒤의 코드는 옛 화면이 있는지 몰라도 된다.
  res.locals.query.cursor = newCursor;
  next();
}

/*
  복습: 해시태그에 붙은 게시물 목록
  핵심: 주소의 이름과 쿼리의 limit, cursor를 postService.getHashtagPosts에 넘긴다.
  이유: 태그를 고르고 커서로 잇는 일은 서비스에 있고, 컨트롤러는 요청과 응답만 잇는다.
  실행: posts는 그리드 페이지를 보낸다. 없는 태그는 서비스가 404를 던진다.
  활용: GET /hashtags/:name/posts가 이 함수다.
*/

// ~/instagram-api/controllers/hashtagController.js
import * as postService from '../services/postService.js';
import { sendData } from '../responses.js';

export async function posts(req, res) {
  const { limit, cursor } = res.locals.query;
  const page = await postService.getHashtagPosts(req.params.name, { limit, cursor });

  sendData(res, page);
}

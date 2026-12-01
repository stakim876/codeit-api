/*
  복습: 좋아요 목록, 누르기, 취소
  핵심: 누른 사람은 주소가 아니라 res.locals.userId다. like와 unlike는 몇 번을 보내도 같은 상태를 돌려준다.
  이유: 주소에 사용자 번호를 받으면 다른 사람 대신 좋아요를 누를 수 있다.
  실행: list는 사용자 이름 배열이고, like는 liked true, unlike는 liked false다.
  활용: PUT과 DELETE /posts/:id/likes/me가 이 함수를 부른다.
*/

// ~/instagram-api/controllers/likeController.js
import * as likeService from '../services/likeService.js';
import { sendData } from '../responses.js';

export async function list(req, res) {
  const usernames = await likeService.getLikers(req.postId);

  sendData(res, usernames);
}

export async function like(req, res) {
  const status = await likeService.likePost(req.postId, res.locals.userId);

  sendData(res, status);
}

export async function unlike(req, res) {
  const status = await likeService.unlikePost(req.postId, res.locals.userId);

  sendData(res, status);
}

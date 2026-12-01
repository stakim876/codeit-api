/*
  복습: 게시물 목록, 상세, 작성, 수정, 삭제
  핵심: 보는 사람과 글쓴이는 본문이 아니라 로그인 정보다. 생성은 201과 Location이다.
  이유: 작성자를 본문으로 받으면 다른 사람 이름으로 글을 쓸 수 있다. liked는 보는 사람마다 다르다.
  실행: list와 detail은 userId를 넘기고, update와 remove도 그 번호로 작성자를 가른다. 관리자 삭제는 role을 넘긴다.
  활용: routes/posts.js가 이 함수들을 주소에 붙인다.
*/

// ~/instagram-api/controllers/postController.js
import * as postService from '../services/postService.js';
import { sendData } from '../responses.js';

// 요청에서 값을 꺼내 서비스에 넘기고, 돌려받은 결과로 응답을 정한다.

export async function list(req, res) {
  const { limit, cursor, username } = res.locals.query;
  const page = await postService.getPosts({
    username,
    // 보는 사람은 로그인 정보로 정한다 — 그 사람이 누른 좋아요가 liked 로 간다.
    userId: res.locals.userId,
    limit,
    cursor,
  });

  sendData(res, page);
}

export async function detail(req, res) {
  // 상세도 목록과 같다 — 보는 사람은 로그인 정보로 정하고, 그 사람이 누른 좋아요가 liked 로 간다.
  const post = await postService.getPost(req.postId, res.locals.userId);

  sendData(res, post);
}

export async function create(req, res) {
  // 글쓴이는 본문이 아니라 로그인 정보로 정한다.
  const newPost = await postService.createPost({ ...req.body, authorId: res.locals.userId });

  // 새 게시물을 가리키는 주소를 Location 헤더에 싣는다 — 요청이 온 주소(/api/posts · /api/v2/posts) 아래에.
  res.status(201).location(`${req.baseUrl}/${newPost.id}`);
  sendData(res, newPost);
}

export async function update(req, res) {
  const post = await postService.updatePost(req.postId, res.locals.userId, req.body);

  sendData(res, post);
}

export async function remove(req, res) {
  const deleted = await postService.removePost(req.postId, res.locals.userId, res.locals.role);

  sendData(res, deleted);
}

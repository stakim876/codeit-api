/*
  복습: 컨트롤러는 상태 코드만 정하기
  핵심: create가 tagService.addTag(req.body.name)의 created로 201과 200을 고른다.
  이유: 이름 규칙은 서비스에만 두고, 컨트롤러는 요청 값과 응답 코드만 맡긴다.
  실행: list는 이름 배열 JSON이고, 새 이름이면 201, 있던 이름이면 200과 { name, created }다.
  활용: routes/tags.js가 GET /와 POST /를 list와 create에 연결한다.
*/

// ~/instagram-api/lab/p3-36/practice2/controllers/tagController.js
import * as tagService from '../services/tagService.js';

export function list(req, res) {
  res.json(tagService.listTags());
}

export function create(req, res) {
  const result = tagService.addTag(req.body.name);

  res.status(result.created ? 201 : 200).json(result);
}

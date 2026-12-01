/*
  복습: API 응답을 개인 캐시로만 두기
  핵심: Cache-Control을 private, no-cache로 둔다.
  이유: 보는 사람마다 다른 응답을 공유 캐시에 두면 다른 사람의 목록이 나간다. no-cache는 쓰기 전에 서버에 아직 같은지 확인하게 한다.
  실행: privateNoCache가 헤더를 붙이고 next를 부른다.
  활용: app.js가 /api 앞에 이 미들웨어를 붙인다.
*/

// ~/instagram-api/middlewares/cache.js

// API 응답은 브라우저가 받아 둬도 되지만, 쓰기 전에 늘 서버에 아직 같은지 확인하게 한다.
// private — 보는 사람마다 다른 응답이라 그 사람의 브라우저에만 둔다. 가운데 있는 공유 캐시에는 두지 않는다.
export function privateNoCache(req, res, next) {
  res.set('Cache-Control', 'private, no-cache');
  next();
}

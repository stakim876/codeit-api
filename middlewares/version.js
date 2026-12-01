/*
  복습: 요청이 어느 API 버전으로 왔는지 적기
  핵심: apiVersion(2)가 res.locals.apiVersion에 2를 넣는다.
  이유: 성공과 실패의 봉투는 이 값을 보고 고른다. 본문을 읽기 전에 적어 두어야 본문 실패도 새 형식으로 나간다.
  실행: 미들웨어는 버전만 적고 next를 부른다.
  활용: app.js가 /api/v2 앞에 apiVersion(2)를 붙이고, responses.js가 이 값을 본다.
*/

// ~/instagram-api/middlewares/version.js

// 요청이 어느 버전의 주소로 왔는지 적어 둔다 — 응답의 형식을 고르는 쪽이 이 값을 본다.
export function apiVersion(version) {
  return (req, res, next) => {
    res.locals.apiVersion = version;
    next();
  };
}

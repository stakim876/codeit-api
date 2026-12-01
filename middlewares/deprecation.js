/*
  복습: 옛 주소와 옛 커서의 종료일
  핵심: Deprecation, Sunset, Link 헤더로 2026-12-01부터 쓰지 말고 2027-03-01부터 받지 않는다고 알린다.
  이유: 이미 나간 화면은 옛 주소를 쓰므로 바로 끊지 않고 끝나는 날을 응답에 적는다.
  실행: oldApiNotice는 apiVersion이 2가 아닐 때만 setDeprecation을 부른다.
  활용: app.js의 /api와 legacyCursor가 이 헤더를 붙인다.
*/

// ~/instagram-api/middlewares/deprecation.js

// 옛 방식을 언제부터 쓰지 말라고 했는지와, 언제부터 받지 않을지 — 응답 헤더와 API 문서가 이 두 값을 함께 쓴다.
export const DEPRECATED_AT = new Date('2026-12-01T00:00:00Z');
export const SUNSET_AT = new Date('2027-03-01T00:00:00Z');

// 응답에 두 날짜와, 자세한 안내를 읽을 문서 주소를 적는다 — 옛 커서와 옛 주소가 함께 쓴다.
export function setDeprecation(res) {
  res.set('Deprecation', `@${DEPRECATED_AT.getTime() / 1000}`);
  res.set('Sunset', SUNSET_AT.toUTCString());
  res.set('Link', '</api/docs>; rel="deprecation"; type="text/html"');
}

// 옛 주소(/api)로 온 요청에 알린다 — /api 에 붙인 미들웨어는 /api/v2 로 온 요청에도 불리니, 새 주소는 건너뛴다.
export function oldApiNotice(req, res, next) {
  if (res.locals.apiVersion !== 2) {
    setDeprecation(res);
  }
  next();
}

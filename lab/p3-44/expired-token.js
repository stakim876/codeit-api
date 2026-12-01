/*
  복습: 수업 비밀키로 기한이 지난 토큰 만들기
  핵심: jwt.sign이 JWT_SECRET, subject 2, role USER, expiresIn -60, algorithm HS256으로 토큰을 만든다.
  이유: 15분을 기다리지 않고 서명은 맞고 기한만 지난 토큰을 수업 서버에 보내 보려고 한다.
  실행: 실행하면 jaehoon(2번)의 기한 지난 JWT 한 줄이 터미널에 찍힌다.
  활용: practice3.js의 인자로 이 토큰을 넘기면 게시물 응답의 error.code가 TOKEN_EXPIRED다.
*/

// ~/instagram-api/lab/p3-44/expired-token.js
// 기한이 1분 전에 지난 토큰을 만든다 — 15분을 기다리지 않고 «끝난 토큰» 을 서버에 보내 보려고.
import jwt from 'jsonwebtoken';

// 수업 백엔드와 같은 비밀키 · 같은 알고리즘으로 서명한다 — 서명은 맞고, 기한만 지났다.
const token = jwt.sign({ role: 'USER' }, process.env.JWT_SECRET, {
  subject: '2',
  expiresIn: -60,
  algorithm: 'HS256',
});

console.log(token);

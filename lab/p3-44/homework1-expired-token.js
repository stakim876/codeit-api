/*
  복습: 동아리 비밀키로 기한이 지난 토큰 만들기
  핵심: jwt.sign이 CLUB_SECRET, subject 1, role MANAGER, expiresIn -60, algorithm HS256으로 토큰을 만든다.
  이유: ACCESS_LIFETIME 5분을 기다리지 않고 TokenExpiredError와 다른 401을 구분하려면 서명은 맞고 기한만 지난 토큰이 필요하다.
  실행: 실행하면 한 줄짜리 JWT가 터미널에 찍힌다.
  활용: homework1.js의 requireMember가 이 토큰을 TokenExpiredError로 보고 code TOKEN_EXPIRED를 준다.
*/

// ~/instagram-api/lab/p3-44/homework1-expired-token.js
// 동아리 서버의 비밀키로, 기한이 1분 전에 지난 1번 회원의 토큰을 만든다.
import jwt from 'jsonwebtoken';

const token = jwt.sign({ role: 'MANAGER' }, process.env.CLUB_SECRET, {
  subject: '1',
  expiresIn: -60,
  algorithm: 'HS256',
});

console.log(token);

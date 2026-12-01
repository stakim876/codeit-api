/*
  복습: 구글 로그인 설정
  핵심: 구글 userinfo의 sub가 계정 id다. email_verified가 true일 때만 확인된 이메일이다. 계정 선택은 select_account다.
  이유: 이메일은 바뀔 수 있어 사람을 찾는 기준이 아니다. sub는 그 계정의 바뀌지 않는 값이다.
  실행: createSocialStrategy에 구글 주소와 GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET을 넣는다.
  활용: app.js가 passport.use('google', googleStrategy)로 등록한다.
*/

// ~/instagram-api/strategies/google.js
import { createSocialStrategy } from './createSocialStrategy.js';

// 구글 로그인 전략 — 구글의 주소 둘과, 구글 콘솔에서 받은 클라이언트 ID·비밀값을 넣어 만든다.
export const googleStrategy = createSocialStrategy({
  provider: 'google',
  authorizationURL: 'https://accounts.google.com/o/oauth2/v2/auth',
  tokenURL: 'https://oauth2.googleapis.com/token',
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  scope: ['email', 'profile'],
  // 계정 선택 화면을 띄우는 값 — 구글에 로그인한 계정이 하나뿐이어도 «다른 계정 사용» 을 고를 수 있다.
  accountPrompt: 'select_account',
  userInfoURL: 'https://openidconnect.googleapis.com/v1/userinfo',
  // 구글이 준 사용자 정보를 우리가 정한 이름으로 맞춘다 — id 는 구글이 그 계정에 매긴, 바뀌지 않는 값(sub)이다.
  toProfile: (info) => ({
    id: info.sub,
    email: info.email,
    emailVerified: info.email_verified === true,
    name: info.name,
  }),
});

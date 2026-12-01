/*
  복습: 수업 서버에 묻지 않고 JWT만 확인하기
  핵심: requireToken이 Authorization의 Bearer 뒤를 jwt.verify로 HS256과 JWT_SECRET에 맞춘 뒤 sub를 userId로 둔다.
  이유: 서명한 토큰은 수업 서버의 세션 표 없이도 누가 보냈는지와 기한을 확인할 수 있다.
  실행: 4001번의 GET /notices는 누구나 보고, 토큰 없는 POST /notices는 401이다.
  활용: check-tokens.js가 수업 서버 /api/v2/auth/me에 망가진 토큰을 보내 같은 검증이 거절하는지 본다.
*/

// ~/instagram-api/lab/p3-42/practice1.js
import express from 'express';
import jwt from 'jsonwebtoken';

const app = express();

// 수업 서버와 같은 비밀키 — 실행할 때 --env-file=.env 로 같은 .env 를 읽는다.
const SECRET = process.env.JWT_SECRET;

// 비밀키가 없으면 뜨지 않게 — 수업 서버의 tokenService 와 같은 확인
if (!SECRET) {
  throw new Error('.env에 JWT_SECRET이 없어요');
}

// 공지 — 메모리에만 둔다. 이 서버는 데이터베이스에 연결하지 않는다.
const notices = [{ id: 1, title: '서버 점검 안내', authorId: 1 }];

app.use(express.json());

// 토큰을 확인해 누가 보냈는지 정한다 — 수업 서버에 묻지 않고, 서명과 기한만 본다.
function requireToken(req, res, next) {
  const header = req.headers.authorization ?? '';

  try {
    const payload = jwt.verify(header.slice('Bearer '.length), SECRET, { algorithms: ['HS256'] });
    res.locals.userId = Number(payload.sub);
    next();
  } catch {
    res.status(401).json({ message: '로그인이 필요해요' });
  }
}

app.get('/notices', (req, res) => {
  res.json(notices);
});

app.post('/notices', requireToken, (req, res) => {
  const notice = { id: notices.length + 1, title: req.body.title, authorId: res.locals.userId };

  notices.push(notice);
  res.status(201).json(notice);
});

app.listen(4001, () => {
  console.log('4001번 포트에서 공지 서버가 돌아가요');
});

/*
  복습: 가입 때 해시만 저장하고 목록에는 이메일만
  핵심: POST /members가 bcrypt.hash(password, 12)를 passwordHash로 저장하고, 응답과 GET에는 email만 둔다.
  이유: 해시를 응답에 실으면 저장하지 않은 것과 같이 밖으로 나간다.
  실행: 4011번의 POST /members는 201 { email }이고, 8자 미만은 400, 같은 이메일은 409다.
  활용: p3-40의 homework1.js가 이 저장 위에 로그인과 DUMMY_HASH 비교를 얹는다.
*/

// ~/instagram-api/lab/p3-39/homework1.js
import express from 'express';
import bcrypt from 'bcrypt';

const app = express();
const COST = 12;

// 가입한 회원 — 메모리에만 두니 서버를 다시 켜면 비어요.
const members = [];

app.use(express.json());

app.post('/members', async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== 'string' || typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ message: '이메일과 8자 이상의 비밀번호를 보내 주세요' });
  }
  if (members.some((member) => member.email === email)) {
    return res.status(409).json({ message: '이미 가입한 이메일이에요' });
  }

  const passwordHash = await bcrypt.hash(password, COST);
  members.push({ email, passwordHash });
  console.log('저장한 회원', { email, passwordHash });

  res.status(201).json({ email });
});

// 목록에는 이메일만 싣는다 — 해시도 밖으로 내보내지 않는다.
app.get('/members', (req, res) => {
  res.json(members.map(({ email }) => ({ email })));
});

app.listen(4011, () => {
  console.log('4011번 포트에서 동아리 가입 서버가 돌아가요');
});

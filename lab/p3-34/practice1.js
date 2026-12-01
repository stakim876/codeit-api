/*
  복습: 옛 검색어 q를 keyword로 받기
  핵심: legacyQuery가 req.query.q를 res.locals.keyword에 담고, 라우트는 keyword만 본다.
  이유: req.query는 읽을 때마다 주소에서 다시 만들어져서 바꾼 값을 거기에 남겨 둘 수 없다.
  실행: 4001번의 /api/members/search?q=민은 사용자 이름이나 이름에 민이 든 회원 배열이다.
  활용: practice2의 findMember도 찾은 회원을 res.locals.member에 담아 다음 핸들러가 읽게 한다.
*/

// ~/instagram-api/lab/p3-34/practice1.js
import express from 'express';

const app = express();

const members = [
  { id: 1, username: 'jaehoon', name: '김재훈' },
  { id: 2, username: 'minji', name: '이민지' },
  { id: 3, username: 'dahye', name: '박다혜' },
  { id: 4, username: 'minsu', name: '최민수' },
];

// 옛 화면은 검색어를 q 로 보낸다. keyword 로 바꿔 담아 두면 라우트는 keyword 만 보면 된다.
// req.query 는 읽을 때마다 주소에서 새로 만드는 값이라, 바꾼 값은 res.locals 에 담는다.
function legacyQuery(req, res, next) {
  res.locals.keyword = req.query.keyword ?? req.query.q;
  next();
}

app.get('/api/members/search', legacyQuery, (req, res) => {
  const { keyword } = res.locals;

  if (!keyword) {
    res.status(400).json({ message: '검색어를 보내 주세요' });
    return;
  }

  res.json(members.filter((member) => member.username.includes(keyword) || member.name.includes(keyword)));
});

app.listen(4001, () => {
  console.log('실습 서버가 4001번 포트에서 기다리고 있어요.');
});

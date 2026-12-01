/*
  복습: 서비스가 없을 때 에러를 던지기
  핵심: removeTag가 없으면 NotFoundError를 던지고, 에러 미들웨어가 err.status로 JSON을 보낸다.
  이유: 서비스가 res를 직접 쓰면 터미널에서 같은 함수를 부를 때 응답 객체가 없다.
  실행: 4003번이 뜨면 test는 이미 지워져 있고, DELETE /api/tags/없는이름은 404다.
  활용: homework2가 authService.whoAmI의 error.status를 터미널에서 같은 방식으로 본다.
*/

// ~/instagram-api/lab/p3-36/practice3.js
import express from 'express';
import { HttpError, NotFoundError } from '../../errors.js';

const app = express();

const tags = ['seoul', 'busan', 'jeju', 'test'];

// 서비스 — 해시태그를 지운다. 없으면 에러를 던지고, 지웠으면 지운 이름을 돌려준다.
function removeTag(name) {
  const index = tags.indexOf(name);

  if (index === -1) {
    throw new NotFoundError('그런 해시태그는 없어요');
  }

  tags.splice(index, 1);
  return name;
}

// 시험용으로 넣었던 해시태그 — 서버가 뜰 때 서비스를 바로 불러 지운다.
removeTag('test');

app.get('/api/tags', (req, res) => {
  res.json(tags);
});

app.delete('/api/tags/:name', (req, res) => {
  const removed = removeTag(req.params.name);

  res.json({ removed });
});

app.use((err, req, res, next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ message: err.message });
    return;
  }

  console.error(err);
  res.status(500).json({ message: '서버에서 문제가 생겼어요' });
});

app.listen(4003, () => {
  console.log('해시태그 서버가 4003번 포트에서 기다리고 있어요.');
});

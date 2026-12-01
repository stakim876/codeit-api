/*
  복습: 서버가 뜰 때 서비스를 바로 부르기
  핵심: listen 전에 addTag('#Seoul'), addTag('busan '), addTag('JEJU')를 부르고 4002에서 /api/tags를 연다.
  이유: 예전 앱의 태그를 HTTP로 다시 넣으면 라우트와 다른 규칙으로 저장될 수 있다.
  실행: 4002번의 GET /api/tags는 seoul, busan, jeju다.
  활용: add-user.js가 userService.createUser를 요청 없이 같은 방식으로 부른다.
*/

// ~/instagram-api/lab/p3-36/practice2/app.js
import express from 'express';
import tagsRouter from './routes/tags.js';
import { addTag } from './services/tagService.js';

const app = express();

app.use(express.json());

// 예전 앱에서 옮겨 온 해시태그 — 서버가 뜰 때 서비스를 바로 불러 넣는다.
for (const name of ['#Seoul', 'busan ', 'JEJU']) {
  addTag(name);
}

app.use('/api/tags', tagsRouter);

app.listen(4002, () => {
  console.log('해시태그 서버가 4002번 포트에서 기다리고 있어요.');
});

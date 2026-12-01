/*
  복습: 비밀번호 찾기는 가입 여부와 같은 응답
  핵심: POST /password-reset은 회원이 있든 없든 같은 message로 답하고, sendResetMail은 기다리지 않는다.
  이유: 없는 이메일만 다른 문장이나 다른 시간으로 답하면 그 주소의 가입 여부가 드러난다.
  실행: 4002번의 POST /password-reset은 항상 같은 JSON이고, 가입한 이메일이면 터미널에 메일을 보냈다는 줄이 남는다.
  활용: practice2-check.js가 가입한 주소와 없는 주소의 상태 코드와 평균 시간을 나란히 찍는다.
*/

// ~/instagram-api/lab/p3-40/practice2.js
import express from 'express';
import { setTimeout as sleep } from 'node:timers/promises';

const app = express();

const members = [{ email: 'bomi@example.com' }];

// 비밀번호를 다시 정하는 메일을 보낸다 — 진짜 메일 대신 메일 서비스에 다녀오는 시간만큼 기다린다.
async function sendResetMail(email) {
  await sleep(300);
  console.log(`${email} 주소로 비밀번호를 다시 정하는 메일을 보냈어요`);
}

app.use(express.json());

app.post('/password-reset', (req, res) => {
  const member = members.find((m) => m.email === req.body.email);

  // 가입한 사람이면 메일을 보내되 다 보낼 때까지 기다리지 않는다 — 실패하면 서버 터미널에만 남긴다.
  if (member) {
    sendResetMail(member.email).catch((error) => console.error(error));
  }

  // 가입했든 안 했든 같은 상태 코드와 같은 문장으로 바로 답한다.
  res.json({ message: '그 이메일로 가입한 계정이 있다면 비밀번호를 다시 정하는 메일을 보냈어요' });
});

app.listen(4002, () => {
  console.log('4002번 포트에서 비밀번호 찾기 서버가 돌아가요');
});

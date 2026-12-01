/*
  복습: 비밀번호 글자 수와 바이트 수
  핵심: signupSchema.shape.password의 safeParse로 72바이트 근처의 비밀번호가 통과인지 거절인지 가른다.
  이유: bcrypt는 72바이트를 넘긴 뒤를 버리므로, 글자 수만 세면 한글과 이모지에서 한계가 달라진다.
  실행: a 72와 73, 가 24와 25, 이모지 18과 19, 긴 문장의 length, 바이트, 통과 또는 거절이 찍힌다.
  활용: 수업 스키마 signupSchema의 password 규칙을 가입 라우트가 그대로 쓴다.
*/

// ~/instagram-api/lab/p3-40/practice3.js
import { signupSchema } from '../../schemas/authSchema.js';

// 가입 규칙 가운데 비밀번호 규칙만 꺼낸다.
const passwordRule = signupSchema.shape.password;

const passwords = [
  'a'.repeat(72),
  'a'.repeat(73),
  '가'.repeat(24),
  '가'.repeat(25),
  '😀'.repeat(18),
  '😀'.repeat(19),
  '우리집강아지이름은초코이고고양이는나비예요Summer2026!',
];

for (const password of passwords) {
  const bytes = new TextEncoder().encode(password).length;
  const result = passwordRule.safeParse(password).success ? '통과' : '거절';

  console.log(`length ${password.length} · ${bytes}바이트 · ${result}`);
}

/*
  복습: 흔한 비밀번호 10만 개의 예시
  핵심: samplePasswords가 WORDS 20개 뒤에 숫자 0부터 4999를 붙여 비밀번호를 한 개씩 내준다.
  이유: 해시 방법을 비교하려면 사람이 자주 쓰는 모양의 같은 목록으로 시간을 재야 한다.
  실행: 이 파일만 실행하면 출력이 없다. cost-sha256.js, cost-salted.js, cost-bcrypt.js, homework2.js가 이 목록을 읽는다.
  활용: cost-bcrypt.js는 이 목록의 앞 20개만 bcrypt로 해시해 10만 번을 짐작한다.
*/

// ~/instagram-api/lab/p3-39/words.js
// 사람들이 비밀번호로 자주 쓰는 모양을 흉내 낸 예시 10만 개 — 낱말 20개 뒤에 숫자 0~4999 를 붙인다.
// 해시하는 방법마다 «10만 번 해시하는 데 얼마나 걸리나» 를 비교할 때 쓴다.
const WORDS = [
  'password', 'qwerty', 'qwer', 'asdf', 'abcd',
  'iloveyou', 'love', 'admin', 'hello', 'sunshine',
  'dragon', 'monkey', 'instagram', 'insta', 'korea',
  'jaehoon', 'minji', 'dahye', 'seungwoo', 'nayeon',
];

export function* samplePasswords() {
  for (const word of WORDS) {
    for (let number = 0; number < 5000; number += 1) {
      yield `${word}${number}`;
    }
  }
}

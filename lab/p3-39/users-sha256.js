/*
  복습: 솔트 없이 저장한 사용자 다섯 명
  핵심: users의 각 줄은 username과 hash이고, dahye와 seungwoo의 hash는 같은 64글자다.
  이유: SHA-256만 저장하면 같은 비밀번호가 같은 해시로 남아 누가 같은 비밀번호인지 보인다.
  실행: 이 파일은 출력하지 않고, 다른 실습이 import하지도 않는다. 솔트 없는 표만 보여 준다.
  활용: users-salted.js가 같은 다섯 사람에게 salt를 붙인 표를 두고, cost-salted.js와 homework2.js가 그 표를 읽는다.
*/

// ~/instagram-api/lab/p3-39/users-sha256.js
// 비밀번호를 SHA-256 해시로만 바꿔 저장한 users 테이블이 이런 모양이라고 해 보자.
export const users = [
  { username: 'jaehoon', hash: '016027115ca5fef97a54a6495253e97ad34285eca1da2f64110133633f5a2e52' },
  { username: 'minji', hash: '79d340e9a181e7b6ab68e7fa7ee77b0e81a7755304fc579e12e99b8182ace383' },
  { username: 'dahye', hash: '4d4f26369171994f3a46776ee2d88494fb9955800a5bb6261c016c4bb9f30b56' },
  { username: 'seungwoo', hash: '4d4f26369171994f3a46776ee2d88494fb9955800a5bb6261c016c4bb9f30b56' },
  { username: 'nayeon', hash: '367c82350c9dd1f04a2c1fc049dcc60310575b82220694bf8034f5072dfc88ab' },
];

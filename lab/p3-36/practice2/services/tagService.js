/*
  복습: 해시태그 저장 규칙을 서비스에만 두기
  핵심: addTag가 normalize를 거친 이름을 tags에 넣고, 이미 있으면 { name, created: false }를 돌려준다.
  이유: 라우트와 컨트롤러가 이름을 각자 다듬으면 #Seoul과 seoul이 다시 갈라진다.
  실행: addTag('#Seoul')과 addTag('seoul')은 name이 둘 다 seoul이고 두 번째는 created가 false다.
  활용: app.js가 서버가 뜰 때 이 addTag로 예전 태그를 넣는다.
*/

// ~/instagram-api/lab/p3-36/practice2/services/tagService.js
const tags = [];

// 해시태그 이름은 앞뒤 공백과 맨 앞의 # 을 빼고 소문자로 맞춘다 — #Seoul 과 seoul 은 같은 해시태그다.
function normalize(name) {
  return name.trim().replace(/^#/, '').toLowerCase();
}

export function addTag(rawName) {
  const name = normalize(rawName);

  if (tags.includes(name)) {
    return { name, created: false };
  }

  tags.push(name);
  return { name, created: true };
}

export function listTags() {
  return tags;
}

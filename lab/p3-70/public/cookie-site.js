/*
  복습: 브라우저에서 다른 사이트 쿠키가 가는지 본다.
  핵심: tryLogin은 credentials가 include인 POST /api/login 뒤에 GET /api/me를 같은 base로 보낸다.
  이유: #direct-lax는 4077에 Lax라 화면 4076에서 쿠키가 안 실리고, #same은 빈 base라 같은 출처다.
  실행: #log에 로그인 status와 나는 누구 JSON이 한 줄씩 붙는다.
  활용: cookie-site.js가 4077에서 SameSite를 굽고 4076의 /api가 그 쿠키를 대신 넘긴다.
*/

// ~/instagram-api/lab/p3-70/public/cookie-site.js
const log = (line) => {
  document.querySelector('#log').textContent += `${line}\n`;
};

// 로그인한 뒤 «나는 누구» 를 물어 쿠키가 따라갔는지 본다.
async function tryLogin(base, sameSite) {
  const login = await fetch(`${base}/api/login?sameSite=${sameSite}`, { method: 'POST', credentials: 'include' });
  log(`로그인 ${login.status} ${(await login.json()).message}`);
  const me = await fetch(`${base}/api/me`, { credentials: 'include' });
  log(`나는 누구 ${me.status} ${JSON.stringify(await me.json())}`);
}

document.querySelector('#direct-lax').addEventListener('click', () => tryLogin('http://127.0.0.1:4077', 'lax'));
document.querySelector('#direct-none').addEventListener('click', () => tryLogin('http://127.0.0.1:4077', 'none'));
document.querySelector('#same').addEventListener('click', () => tryLogin('', 'lax'));

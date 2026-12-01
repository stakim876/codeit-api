/*
  복습: 재발급이 실패하면 다시 로그인하라고 보여 준다.
  핵심: reissue가 throw하면 setStatus로 다시 로그인해 주세요를 보여 준다.
  이유: sessions가 비면 /api/reissue가 401이라 새 토큰이 없고 연결을 다시 열면 안 된다.
  실행: TOKEN_EXPIRED가 아니면 return하고, 재발급이 되면 socket.connect로 4079에 다시 붙는다.
  활용: practice2.js는 재발급 실패를 잡지 않고, notice-server.js의 /api/dev/end-sessions가 이 실패를 만든다.
*/

// ~/instagram-api/lab/p3-70/public/homework2.js
const log = (line) => {
  document.querySelector('#log').textContent += `${line}\n`;
};
const setStatus = (text) => {
  document.querySelector('#status').textContent = text;
};

// 연결은 로그인한 뒤에 연다 - 처음부터 열면 쿠키가 없어 거절된다.
const socket = io({ autoConnect: false });

socket.on('connect', () => setStatus('연결됐어요'));
socket.on('disconnect', () => setStatus('끊겼어요'));
socket.on('notice', (notice) => {
  const item = document.createElement('li');
  item.textContent = notice.text;
  document.querySelector('#notices').append(item);
});

// 새 토큰을 받는다 - 실패하면 에러를 던진다.
async function reissue() {
  const response = await fetch('/api/reissue', { method: 'POST' });
  if (!response.ok) throw new Error('새 토큰을 받지 못했어요');
  log('새 토큰을 받았어요');
}

// 서버가 연결을 거절하면 socket.io-client 는 스스로 다시 시도하지 않는다.
socket.on('connect_error', async (error) => {
  log(`연결이 거절됐어요 - ${error.data?.code}`);
  if (error.data?.code !== 'TOKEN_EXPIRED') return;

  try {
    await reissue();
    socket.connect();
  } catch {
    // 새 토큰도 못 받았으면 로그인 기록이 끝난 것이다 - 다시 로그인하게 한다.
    setStatus('다시 로그인해 주세요');
    log('새 토큰을 받지 못했어요');
  }
});

document.querySelector('#login').addEventListener('click', async () => {
  await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'sujin' }) });
  log('sujin으로 로그인했어요');
  socket.connect();
});

/*
  복습: 터미널에서 웹소켓으로 한 줄 보낸다.
  핵심: WebSocket이 ws://localhost:4002에 붙으면 open에서 terminal 인사 글자를 send한다.
  이유: 브라우저 없이 chat-ws.js가 프레임을 받는지 보려고 터미널에서 연다.
  실행: 연결되면 연결됐어요가 찍히고, message 이벤트마다 받았어요가 터미널에 나온다.
  활용: chat-ws.js는 4002에서 JSON이 아닌 이 인사 글자를 버린다.
*/

// ~/instagram-api/lab/p3-62/ws-client.js
const socket = new WebSocket('ws://localhost:4002');

socket.addEventListener('open', () => {
  console.log('연결됐어요.');
  socket.send('terminal: 터미널에서도 인사해요');
});

socket.addEventListener('message', (event) => {
  console.log('받았어요 -', event.data);
});

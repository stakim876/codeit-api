/*
  복습: 웹소켓으로 채팅과 입력 중을 나눈다.
  핵심: message의 type이 typing이면 보낸 socket은 빼고 나머지 client.send만 한다.
  이유: JSON이 아니면 catch에서 return해서 그 프레임을 버린다.
  실행: 4002에 붙으면 연결 수가 터미널에 찍히고, typing이 아닌 JSON은 모든 연결로 다시 나간다.
  활용: ws-client.js가 ws://localhost:4002로 인사 한 줄을 보낸다.
*/

// ~/instagram-api/lab/p3-62/chat-ws.js
import express from 'express';
import { WebSocketServer } from 'ws';

const app = express();
app.use(express.static('lab/p3-62/public'));

const server = app.listen(4002, () => {
  console.log('채팅 서버가 http://localhost:4002 에서 기다리고 있어요.');
});

// 같은 서버(같은 포트)로 들어오는 WebSocket 연결을 받는다.
const wss = new WebSocketServer({ server });

wss.on('connection', (socket) => {
  console.log(`연결이 하나 열렸어요. 지금 연결은 ${wss.clients.size}개예요.`);

  // 메시지는 JSON 글자로 주고받고, type 으로 종류를 가른다.
  socket.on('message', (data) => {
    let message;
    try {
      message = JSON.parse(data.toString());
    } catch {
      return; // JSON 이 아니면 버린다
    }

    for (const client of wss.clients) {
      // «입력 중» 은 보낸 사람에게는 돌려보내지 않는다.
      if (message.type === 'typing' && client === socket) {
        continue;
      }
      client.send(JSON.stringify(message));
    }
  });

  socket.on('close', () => {
    console.log(`연결이 하나 닫혔어요. 지금 연결은 ${wss.clients.size}개예요.`);
  });
});

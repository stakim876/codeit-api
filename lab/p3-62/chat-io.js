/*
  복습: 소켓 이벤트 이름으로 채팅, 입력 중, 귓속말을 나눈다.
  핵심: whisper는 받는 사람 방과 내 방에만 chat을 보내고, typing은 socket.broadcast.emit이다.
  이유: 연결로 간 글은 그때 붙어 있던 사람만 봐서 messages에 id를 쌓고 GET /messages로 다시 준다.
  실행: 4003에서 chat은 전원, typing은 나 제외, 귓속말은 그 이름 방과 내 방만 받는다.
  활용: chat-ws.js의 type 분기와 같은 역할을 이벤트 이름이 한다.
*/

// ~/instagram-api/lab/p3-62/chat-io.js
import express from 'express';
import { Server } from 'socket.io';

const app = express();
app.use(express.static('lab/p3-62/public'));

const server = app.listen(4003, () => {
  console.log('채팅 서버가 http://localhost:4003 에서 기다리고 있어요.');
});

const io = new Server(server);

// 연결로 보낸 메시지는 그때 붙어 있던 사람에게만 간다. 지난 이야기는 HTTP 로 다시 받게 기록해 둔다.
const messages = [];
let nextId = 1;

app.get('/messages', (req, res) => {
  const after = Number(req.query.after ?? 0);
  res.json(messages.filter((message) => message.id > after));
});

io.on('connection', (socket) => {
  const name = socket.handshake.query.name;
  console.log(`${name} 연결이 열렸어요. 지금 연결은 ${io.engine.clientsCount}개예요.`);

  // 사람마다 자기 이름의 방에 넣어 둔다. 한 사람에게만 보낼 때 그 방으로 보낸다.
  socket.join(name);

  // 이벤트 이름이 곧 종류다. 값은 객체 그대로 오간다.
  socket.on('chat', (text) => {
    const message = { id: nextId++, name, text };
    messages.push(message);
    io.emit('chat', message);
  });

  socket.on('typing', () => {
    socket.broadcast.emit('typing', { name });
  });

  socket.on('whisper', ({ to, text }) => {
    io.to(to).to(name).emit('chat', { name, text: `(귓속말) ${text}` });
  });

  socket.on('disconnect', () => {
    console.log(`${name} 연결이 닫혔어요. 지금 연결은 ${io.engine.clientsCount}개예요.`);
  });
});

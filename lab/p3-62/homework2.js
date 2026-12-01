/*
  복습: 놓친 입찰을 번호 뒤로 다시 받는다.
  핵심: GET /bids는 after보다 id가 큰 기록만 주고, 소켓은 io.emit으로 bid 한 건을 보낸다.
  이유: 연결이 없던 사이 입찰은 이벤트로 못 받으니 번호로 빈틈을 메운다.
  실행: 4007은 2만 원에서 시작하고, 낮은 금액은 rejected로 지금 price만 돌려준다.
  활용: chat-http.js의 GET /messages도 after보다 큰 id만 준다.
*/

// ~/instagram-api/lab/p3-62/homework2.js
import express from 'express';
import { Server } from 'socket.io';

const app = express();
app.use(express.static('lab/p3-62/public'));

const server = app.listen(4007, () => {
  console.log('경매 서버가 http://localhost:4007 에서 기다리고 있어요.');
});

const io = new Server(server);

// 받아들인 입찰 기록 - 번호가 늘어나는 차례로 쌓인다.
const bids = [];
let nextId = 1;
let price = 20000;

app.get('/bids', (req, res) => {
  const after = Number(req.query.after ?? 0);
  res.json(bids.filter((bid) => bid.id > after));
});

io.on('connection', (socket) => {
  const name = socket.handshake.query.name;

  socket.on('bid', (amount) => {
    if (amount <= price) {
      socket.emit('rejected', price);
      return;
    }

    price = amount;
    const bid = { id: nextId++, name, price };
    bids.push(bid);
    io.emit('bid', bid);
  });
});

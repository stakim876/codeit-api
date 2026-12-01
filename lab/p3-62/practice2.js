/*
  복습: 물건마다 소켓 방을 나눈다.
  핵심: socket.join으로 item 번호 방에 들어간 뒤 입찰이 되면 io.to(room).emit으로 price를 보낸다.
  이유: 없는 item 쿼리면 socket.disconnect해서 다른 물건 가격이 섞이지 않는다.
  실행: 4005에 붙으면 그 방만 price 이벤트로 필름 카메라나 턴테이블을 받는다.
  활용: homework1.js는 입찰을 POST /bids로 받고 io.emit으로 알린다.
*/

// ~/instagram-api/lab/p3-62/practice2.js
import express from 'express';
import { Server } from 'socket.io';

const app = express();
app.use(express.static('lab/p3-62/public'));

const server = app.listen(4005, () => {
  console.log('경매 서버가 http://localhost:4005 에서 기다리고 있어요.');
});

const io = new Server(server);

const items = {
  1: { name: '필름 카메라', price: 10000, bidder: null },
  2: { name: '턴테이블', price: 30000, bidder: null },
};

io.on('connection', (socket) => {
  const { item: id, name } = socket.handshake.query;
  const item = items[id];
  if (!item) {
    socket.disconnect();
    return;
  }

  // 같은 물건을 보는 사람끼리 한 방에 모은다.
  const room = `item:${id}`;
  socket.join(room);
  socket.emit('price', item);

  socket.on('bid', (price) => {
    if (price <= item.price) {
      socket.emit('rejected', item.price);
      return;
    }

    item.price = price;
    item.bidder = name;
    io.to(room).emit('price', item);
  });
});

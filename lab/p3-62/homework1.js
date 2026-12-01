/*
  복습: 입찰은 HTTP로 저장하고 연결로는 알린다.
  핵심: POST /bids는 price가 낮으면 400이고, 201 뒤에 io.emit으로 price를 보낸다.
  이유: 연결이 끊긴 화면은 GET /item으로 지금 가격을 다시 받을 수 있다.
  실행: 4006의 빈티지 자전거는 5만 원에서 시작하고, 낮은 입찰은 지금 가격보다 높게 부르라고 답한다.
  활용: homework2.js는 알림을 bid 한 건씩 쌓아 GET /bids의 after로 빈틈을 채운다.
*/

// ~/instagram-api/lab/p3-62/homework1.js
import express from 'express';
import { Server } from 'socket.io';

const app = express();
app.use(express.json());
app.use(express.static('lab/p3-62/public'));

const item = { name: '빈티지 자전거', price: 50000, bidder: null };

app.get('/item', (req, res) => {
  res.json(item);
});

app.post('/bids', (req, res) => {
  const { name, price } = req.body;
  if (price <= item.price) {
    return res.status(400).json({ message: `지금 가격(${item.price.toLocaleString()}원)보다 높게 불러 주세요.` });
  }

  item.price = price;
  item.bidder = name;
  res.status(201).json(item);

  // 받아들인 입찰은 연결로 모두에게 알린다.
  io.emit('price', item);
});

const server = app.listen(4006, () => {
  console.log('경매 서버가 http://localhost:4006 에서 기다리고 있어요.');
});

const io = new Server(server);

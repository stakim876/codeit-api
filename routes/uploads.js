/*
  복습: 사진 올리기 주소 지도
  핵심: POST / 는 uploadImages 다음에 uploadController.create다. 주소는 /uploads/파일 이름이다.
  이유: 게시물 JSON에는 파일 바이트 대신 이 주소만 싣는다. 서버 주소를 붙이면 도메인이 바뀔 때 주소가 깨진다.
  실행: 사진이 없으면 컨트롤러가 400이다. 다른 메서드는 405다.
  활용: 화면이 이 주소를 imageUrls에 넣어 글을 만든다.
*/

// ~/instagram-api/routes/uploads.js
import express from 'express';
import * as uploadController from '../controllers/uploadController.js';
import { uploadImages } from '../middlewares/upload.js';
import { allowOnly } from '../middlewares/methods.js';

const router = express.Router();

router.post('/', uploadImages, uploadController.create);

router.all('/', allowOnly('POST'));

export default router;

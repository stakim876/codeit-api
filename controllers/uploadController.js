/*
  복습: 올린 사진의 주인과 주소
  핵심: 파일은 uploadImages가 이미 저장했고, 여기서는 올린 사람 번호를 적고 /uploads/이름만 돌려준다.
  이유: 서버 주소를 붙이면 도메인이 바뀔 때 글에 저장된 주소가 깨진다. 주인 기록이 없으면 아무 주소나 글에 쓸 수 있다.
  실행: 파일이 없으면 400이다. 있으면 201과 imageUrls다.
  활용: 화면이 이 주소를 글의 imageUrls나 프로필 사진에 넣는다.
*/

// ~/instagram-api/controllers/uploadController.js
import * as uploadService from '../services/uploadService.js';
import { BadRequestError } from '../errors.js';
import { sendData } from '../responses.js';

// 파일은 앞의 uploadImages 미들웨어가 이미 저장했다 — 여기서는 누가 올렸는지 적고, 저장된 파일의 주소를 돌려준다.
export async function create(req, res) {
  if (!req.files || req.files.length === 0) {
    throw new BadRequestError('NO_IMAGES');
  }

  const fileNames = req.files.map((file) => file.filename);
  await uploadService.recordUploads(res.locals.userId, fileNames);

  // 서버 주소는 빼고 «/uploads/파일 이름» 만 돌려준다 — 게시물의 imageUrls 에 이대로 싣는다.
  const imageUrls = fileNames.map((fileName) => `/uploads/${fileName}`);

  res.status(201);
  sendData(res, { imageUrls });
}

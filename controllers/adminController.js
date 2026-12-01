/*
  복습: 관리자 사람 목록과 역할 바꾸기
  핵심: 목록과 역할 변경은 userService에 넘기고, 바꿀 사람 번호는 주소의 req.userId다.
  이유: 요청을 보낸 관리자(res.locals.userId)와 역할을 바꿀 사람은 다르다.
  실행: listUsers는 사람 목록을, changeRole은 바꾼 사람을 보낸다.
  활용: routes/admin.js의 GET /users와 PATCH /users/:userId/role이 부른다.
*/

// ~/instagram-api/controllers/adminController.js
import * as userService from '../services/userService.js';
import { sendData } from '../responses.js';

export async function listUsers(req, res) {
  const users = await userService.getUsers();

  sendData(res, users);
}

// 역할을 바꿀 사람은 주소의 번호(req.userId)다 — 요청을 보낸 관리자(res.locals.userId)와 다르다.
export async function changeRole(req, res) {
  const user = await userService.setRole(req.userId, req.body.role);

  sendData(res, user);
}

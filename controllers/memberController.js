/*
  복습: 사람 찾기와 내 프로필 사진
  핵심: 검색어는 쿼리고, 프로필 사진 주인은 로그인 정보다.
  이유: 누구의 사진인지를 본문으로 받으면 다른 사람 사진을 바꿀 수 있다.
  실행: search는 최대 20명이고, updateProfileImage는 바꾼 프로필을 보낸다.
  활용: GET /members/search와 PUT /members/me/profile-image가 부른다.
*/

// ~/instagram-api/controllers/memberController.js
import * as userService from '../services/userService.js';
import { sendData } from '../responses.js';

export async function search(req, res) {
  const members = await userService.searchMembers(res.locals.query.keyword);

  sendData(res, members);
}

// 로그인한 사람의 프로필 사진을 바꾼다 - 누구의 사진인지는 주소가 아니라 로그인 정보로 정한다.
export async function updateProfileImage(req, res) {
  const profile = await userService.updateProfileImage(res.locals.userId, req.body.imageUrl);

  sendData(res, profile);
}

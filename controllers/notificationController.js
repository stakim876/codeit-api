/*
  복습: 내 알림 목록, 안 본 수, 봄, 읽음
  핵심: 누구의 알림인지는 로그인 정보로만 정한다.
  이유: 주소에 사용자 번호를 두면 남의 알림을 읽을 수 있다.
  실행: list는 커서 페이지, unseen은 수, seen은 패널을 연 기록, read는 한 건을 읽음으로 바꾼다.
  활용: routes/notifications.js가 이 함수들을 주소에 붙인다.
*/

// ~/instagram-api/controllers/notificationController.js
import * as notificationService from '../services/notificationService.js';
import { sendData } from '../responses.js';

// 내 알림 목록 - 누구의 알림인지는 로그인 정보로 정한다.
export async function list(req, res) {
  const page = await notificationService.getNotifications(res.locals.userId, res.locals.query);

  sendData(res, page);
}

// 아직 안 본 알림의 수 - 화면은 사이드바 «알림» 의 빨간 점을 그릴 때 부른다.
export async function unseen(req, res) {
  const result = await notificationService.countUnseen(res.locals.userId);

  sendData(res, result);
}

// 알림 패널을 열었다 - 화면은 패널을 열 때 부른다.
export async function seen(req, res) {
  const result = await notificationService.markSeen(res.locals.userId);

  sendData(res, result);
}

// 알림 하나를 읽음으로 - 화면은 알림 패널에서 그 알림을 누를 때 부른다.
export async function read(req, res) {
  const result = await notificationService.markAsRead(req.notificationId, res.locals.userId);

  sendData(res, result);
}

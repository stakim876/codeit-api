/*
  복습: 개발용으로 실시간 연결 끊기
  핵심: 사용자 이름의 연결을 끊고 seconds초 동안 다시 붙지 못하게 한다.
  이유: 연결이 끊긴 사이에 온 메시지를 시험하려면 그 사이를 서버가 만들어 줘야 한다.
  실행: dropConnections가 끊은 수와 막은 초를 돌려준다. 기본은 10초다.
  활용: 배포가 아닌 서버의 DELETE /dev/connections/:username이 부른다.
*/

// ~/instagram-api/controllers/devController.js
import * as userService from '../services/userService.js';
import { dropConnections } from '../realtime.js';
import { sendData } from '../responses.js';

// 개발용 - 그 사람의 실시간 연결을 끊고 잠깐 다시 붙지 못하게 한다(«연결이 끊긴 사이» 를 만들어 보려고).
export async function dropUserConnections(req, res) {
  const userId = await userService.findUserIdByUsername(req.params.username);
  const { seconds = 10 } = res.locals.query;

  const closedCount = dropConnections(userId, seconds);

  sendData(res, { closedCount, blockedSeconds: seconds });
}

/*
  복습: 받지 않는 메서드에 405
  핵심: Allow에 받는 메서드를 적고 MethodNotAllowedError를 next로 넘긴다.
  이유: 404로 답하면 주소가 없는 것인지 메서드가 틀린 것인지 요청한 쪽이 모른다.
  실행: allowOnly('GET', 'POST')는 Allow: GET, POST와 405다.
  활용: 각 라우터의 router.all이 라우트보다 아래에 이 함수를 둔다.
*/

// ~/instagram-api/middlewares/methods.js
import { MethodNotAllowedError } from '../errors.js';

// 주소는 맞는데 그 주소가 받지 않는 HTTP 메서드로 온 요청에 405 로 답한다.
// Allow 헤더에 받는 HTTP 메서드를 적어 두면, 요청을 보낸 쪽이 무엇으로 다시 보낼지 안다.
export function allowOnly(...methods) {
  const allow = methods.join(', ');

  return (req, res, next) => {
    res.set('Allow', allow);
    next(new MethodNotAllowedError('METHOD_NOT_ALLOWED'));
  };
}

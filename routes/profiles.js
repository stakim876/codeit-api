/*
  복습: 프로필과 팔로우 주소 지도
  핵심: 팔로우는 PUT과 DELETE /:username/followers/me다. «나»는 로그인 정보다.
  이유: 팔로우하는 사람을 주소 번호로 받으면 다른 사람 이름으로 팔로우할 수 있다. 같은 요청을 여러 번 보내도 결과가 같게 두려고 PUT과 DELETE를 쓴다.
  실행: 헤더, 그리드, 팔로워, 팔로잉은 GET이고 목록 쿼리는 스키마가 검사한다.
  활용: 프로필 화면이 이 주소를 부른다.
*/

// ~/instagram-api/routes/profiles.js
import express from 'express';
import * as profileController from '../controllers/profileController.js';
import { validateQuery } from '../middlewares/validate.js';
import { allowOnly } from '../middlewares/methods.js';
import { profilePostsQuerySchema, followListQuerySchema } from '../schemas/profileSchema.js';

const router = express.Router();

router.get('/:username', profileController.show);
router.get('/:username/posts', validateQuery(profilePostsQuerySchema), profileController.posts);
router.get('/:username/followers', validateQuery(followListQuerySchema), profileController.followers);
router.get('/:username/following', validateQuery(followListQuerySchema), profileController.following);

// 「minji 의 팔로워 가운데 나」 하나를 주소로 가리킨다 - «나» 는 로그인 정보로 정한다.
// 있게 만들기(PUT)와 없게 만들기(DELETE) - 둘 다 몇 번을 보내도 결과가 같다.
router.put('/:username/followers/me', profileController.follow);
router.delete('/:username/followers/me', profileController.unfollow);

router.all('/:username', allowOnly('GET'));
router.all('/:username/posts', allowOnly('GET'));
router.all('/:username/followers', allowOnly('GET'));
router.all('/:username/following', allowOnly('GET'));
router.all('/:username/followers/me', allowOnly('PUT', 'DELETE'));

export default router;

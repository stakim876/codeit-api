/*
  복습: 가입, 로그인, 나, 로그아웃 주소 지도
  핵심: 라우터는 주소와 검사만 적고, 세션과 쿠키와 문장은 컨트롤러와 authService가 맡는다.
  이유: 휴대폰 번호를 맞추는 규칙이 라우트에만 있으면, 서비스를 직접 부르는 스크립트는 그 규칙을 빠뜨린다.
  실행: signup과 login은 validateBody 뒤에 컨트롤러다. 받지 않는 메서드는 405다.
  활용: requests/auth.http로 가입과 로그인을 보낸다.
*/

// ~/instagram-api/routes/auth.js
import express from 'express';
import * as authController from '../controllers/authController.js';
import { validateBody, validateQuery } from '../middlewares/validate.js';
import { allowOnly } from '../middlewares/methods.js';
import { loginSchema, signupSchema, checkDuplicateSchema } from '../schemas/authSchema.js';

const router = express.Router();

router.post('/signup', validateBody(signupSchema), authController.signup);
router.get('/check-duplicate', validateQuery(checkDuplicateSchema), authController.checkDuplicate);
router.post('/login', validateBody(loginSchema), authController.login);
router.get('/me', authController.me);
router.post('/logout', authController.logout);

router.all('/signup', allowOnly('POST'));
router.all('/check-duplicate', allowOnly('GET'));
router.all('/login', allowOnly('POST'));
router.all('/me', allowOnly('GET'));
router.all('/logout', allowOnly('POST'));

export default router;

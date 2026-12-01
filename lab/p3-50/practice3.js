/*
  복습: 사진 기록을 게시물에 한 번만 적는다.
  핵심: attachUpload는 postId가 null인 내 파일만 updateMany하고, count가 1일 때만 true를 돌려준다.
  이유: 같은 사진을 두 게시물에 동시에 적으면 한쪽만 성공해야 한다.
  실행: 적히면 true이고, 이미 적혔거나 남의 파일이면 false다.
  활용: practice3-check.js가 같은 파일을 두 게시물에 Promise.all로 넣어 하나만 true인지 본다.
*/

// ~/instagram-api/lab/p3-50/practice3.js
import { prisma } from '../../db.js';

// 사진 기록 하나에 게시물을 적는다 — 내가 올렸고, 아직 아무 게시물에도 쓰지 않았을 때만.
// 적었으면 true, 못 적었으면 false 를 돌려준다.
export async function attachUpload(fileName, userId, postId) {
  const { count } = await prisma.upload.updateMany({
    where: { fileName, uploaderId: userId, postId: null },
    data: { postId },
  });

  return count === 1;
}

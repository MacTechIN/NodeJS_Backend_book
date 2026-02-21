/**
 * Level 3: Express 프레임워크를 사용한 서버 업그레이드
 * Native http 모듈의 복잡한 조건문을 Express의 직관적인 라우팅으로 교체합니다.
 */

const express = require("express");
const app = express();
const PORT = 3000;

/**
 * Express 라우팅
 * .get(경로, 핸들러) 형태로 매우 직관적인 코드 작성이 가능합니다.
 */

// 홈 경로
app.get("/", (req, res) => {
    res.send("<h1>Express 서버의 홈페이지입니다!</h1>");
});

// 사용자 정보 경로
app.get("/user", (req, res) => {
    res.send("<h1>사용자 정보 (Express)</h1>");
});

// 뉴스 피드 경로
app.get("/feed", (req, res) => {
    res.send("<h1>뉴스 피드 (Express)</h1>");
});

/**
 * 404 처리 (미들웨어 스타일)
 * 위에서 일치하는 경로가 없을 경우 마지막에 실행됩니다.
 */
app.use((req, res) => {
    res.status(404).send("<h1>페이지를 찾을 수 없습니다! (Express 404)</h1>");
});

app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Level 3: Express 서버가 시작되었습니다!`);
    console.log(`🔗 테스트 URL:`);
    console.log(`   - 홈: http://localhost:${PORT}/`);
    console.log(`   - 유저: http://localhost:${PORT}/user`);
    console.log(`   - 피드: http://localhost:${PORT}/feed`);
    console.log(`=========================================`);
});

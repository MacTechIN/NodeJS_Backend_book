/**
 * Level 2: 라우터를 추가하여 요청 URL에 따라 다른 응답을 주는 서버
 * Native http 모듈을 사용하여 수동으로 라우팅을 구현해 봅니다.
 */

const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
    // 1. 요청 경로(Path) 추출
    const path = url.parse(req.url, true).pathname;
    
    // 2. 한글 깨짐 방지를 위한 헤더 설정
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    // 3. 수동 라우팅 (Manual Routing)
    if (path === "/") {
        res.end("<h1>홈페이지에 오신 것을 환영합니다!</h1>");
    } 
    else if (path === "/user") {
        // 동적 응답 예시: 쿼리나 고정 메시지
        res.end("<h1>사용자 정보 페이지입니다.</h1>");
    } 
    else if (path === "/feed") {
        res.end("<h1>뉴스 피드 페이지입니다.</h1>");
    } 
    else {
        // 4. 에러 처리 (404 Not Found)
        res.statusCode = 404;
        res.end("<h1>페이지를 찾을 수 없습니다. (404 Not Found)</h1>");
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Level 2: 라우터 서버가 시작되었습니다!`);
    console.log(`🔗 테스트 URL:`);
    console.log(`   - 홈: http://localhost:${PORT}/`);
    console.log(`   - 유저: http://localhost:${PORT}/user`);
    console.log(`   - 피드: http://localhost:${PORT}/feed`);
    console.log(`=========================================`);
});

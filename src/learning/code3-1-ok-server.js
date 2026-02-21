/**
 * Level 1: 모든 요청에 "OK"를 반환하는 가장 기초적인 Node.js 서버
 * 외부 프레임워크 없이 내장 http 모듈만을 사용합니다.
 */

const http = require("http");

// 서버 인스턴스 생성
const server = http.createServer((req, res) => {
    // 1. 응답 헤더 설정: 컨텐츠 타입을 HTML로 지정
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    
    // 2. "OK" 메시지를 전송하고 응답을 종료
    res.end("OK");
});

// 3. 3000번 포트에서 접속 대기 시작
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`✅ OK 서버가 시작되었습니다!`);
    console.log(`🔗 테스트 URL: http://localhost:${PORT}`);
    console.log(`=========================================`);
});

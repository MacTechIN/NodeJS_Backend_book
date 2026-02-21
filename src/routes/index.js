const express = require('express');
const router = express.Router();

// 기본 루트 경로
router.get('/', (req, res) => {
    res.send('백엔드 마스터 과정: Express 서버에 오신 것을 환영합니다!');
});

// 기존 hello.js 로직 마이그레이션 (동기/비동기 테스트용)
router.get('/hello', (req, res) => {
    setTimeout(() => {
        res.send('Hello from Express (1초 지연 응답)');
    }, 1000);
});

module.exports = router;

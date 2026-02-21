/**
 * 메인 라우터 모듈
 * 모든 API 경로의 분기 기능을 담당합니다.
 */

const express = require('express');
const router = express.Router();

/**
 * @route   GET /
 * @desc    메인 홈페이지 환영 메시지
 */
router.get('/', (req, res) => {
    res.status(200).send('백엔드 마스터 과정: Express 서버에 오신 것을 환영합니다!');
});

/**
 * @route   GET /hello
 * @desc    비동기 성능 테스트를 위한 1초 지연 응답 경로 (Topic 02 마이그레이션)
 */
router.get('/hello', (req, res) => {
    // 1초 후 응답을 반환하여 Node.js의 비동기 논블로킹 특성을 시연
    setTimeout(() => {
        res.status(200).send('Hello from Express (1초 지연 응답)');
    }, 1000);
});

module.exports = router;

/**
 * Level 5: 고도화된 실전 게시판 API (최종 진화형)
 * 중앙 집중식 에러 핸들링과 성능 모니터링 미들웨어를 통합한 형태입니다.
 */

const express = require("express");
const AppError = require("../utils/AppError");
const loggerMiddleware = require("../middlewares/loggerMiddleware");
const errorMiddleware = require("../middlewares/errorMiddleware");

const app = express();
const PORT = 3000;

// 1. 공통 미들웨어
app.use(express.json());
app.use(loggerMiddleware); // 성능 측정 미들웨어 적용

// 2. 가상 데이터베이스
let posts = [
    { id: 1, title: "고도화 완료", content: "에러 핸들링과 로깅이 완벽합니다.", author: "Tech Lead" }
];

// 3. 라우팅
app.get("/posts", (req, res) => {
    res.status(200).json(posts);
});

app.post("/posts", (req, res, next) => {
    const { title, content } = req.body;

    // 객체 지향적 에러 생성 및 전달 (next(new AppError...))
    if (!title || !content) {
        return next(new AppError("제목과 내용은 필수 입력 항목입니다.", 400));
    }

    const newPost = { id: posts.length + 1, title, content };
    posts.push(newPost);
    res.status(201).json(newPost);
});

// 테스트용 강제 에러 엔드포인트
app.get("/error-test", (req, res, next) => {
    next(new AppError("시스템 내부 테스트 에러가 발생했습니다!", 500));
});

// 4. 404 처리 (정의되지 않은 모든 경로)
app.all("*", (req, res, next) => {
    next(new AppError(`경로를 찾을 수 없습니다: ${req.originalUrl}`, 404));
});

// 5. 중앙 집중식 에러 핸들링 미들웨어 (가장 마지막에 위치)
app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 [Topic 03 최종형] 고도화 서버 시작!`);
    console.log(`🔗 테스트 가이드:`);
    console.log(`   - 정상조회: GET http://localhost:${PORT}/posts`);
    console.log(`   - 에러테스트: GET http://localhost:${PORT}/error-test`);
    console.log(`   - 404테스트: GET http://localhost:${PORT}/unknown`);
    console.log(`=========================================`);
});

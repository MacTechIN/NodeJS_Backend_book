/**
 * Express 애플리케이션 메인 엔트리 파일
 * 프로젝트의 설정, 미들웨어 연결, 서버 실행을 담당합니다.
 */

const express = require('express');
const app = express();

// 서버 설정 상수
const PORT = process.env.PORT || 3000;

// 라우터 모듈 불러오기
const indexRouter = require('./routes/index');

/**
 * 전역 미들웨어 설정
 */
// 클라이언트의 JSON 요청 본문을 파싱하여 req.body에 바인딩
app.use(express.json());

/**
 * 라우팅 경로 설정
 */
// 기본 루트 경로 및 하위 라우팅 연결
app.use('/', indexRouter);

/**
 * 전역 에러 처리 미들웨어
 * 애플리케이션 내에서 발생한 처리되지 않은 에러를 포착합니다.
 */
app.use((err, req, res, next) => {
    console.error(`[Error Log] ${err.stack}`);
    
    // 리소스 미비 시 404, 서버 오류 시 500 응답 전략
    const statusCode = err.status || 500;
    const message = err.message || '서버 내부 오류가 발생했습니다.';
    
    res.status(statusCode).json({
        success: false,
        message: message
    });
});

/**
 * 서버 시작
 */
app.listen(PORT, () => {
    console.log(`================================================`);
    console.log(`🚀 Express Server is running on port: ${PORT}`);
    console.log(`🔗 URL: http://localhost:${PORT}`);
    console.log(`================================================`);
});

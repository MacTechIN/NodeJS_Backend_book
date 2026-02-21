/**
 * 중앙 집중식 에러 핸들링 미들웨어
 * 애플리케이션 프레임워크 전역에서 발생하는 에러를 포착하여 일관된 형식으로 응답합니다.
 */
const errorMiddleware = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    console.error(`[Error Log] ${err.statusCode} - ${err.message}`);

    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        // 개발 환경에서는 스택 트레이스 포함 가능 (실습용)
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

module.exports = errorMiddleware;

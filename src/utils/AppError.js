/**
 * AppError: 커스텀 에러 클래스
 * 표준 Error 클래스를 확장하여 HTTP 상태 코드와 운영 에러 여부를 관리합니다.
 */
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true; // 예측 가능한 운영 에러임을 표시

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;

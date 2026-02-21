/**
 * 성능 모니터링 미들웨어 (loggerMiddleware)
 * 모든 요청의 시작과 끝 시간을 측정하여 처리 속도를 콘솔에 기록합니다.
 */
const loggerMiddleware = (req, res, next) => {
    const start = Date.now(); // 요청 시작 시간

    // 응답이 끝났을 때(finish 이벤트) 시간을 계산
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`[Performance Log] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
    });

    next();
};

module.exports = loggerMiddleware;

const express = require('express');
const app = express();
const port = 3000;
const indexRoutes = require('./routes/index');

// 미들웨어 설정: JSON 파싱
app.use(express.json());

// 라우팅 연결
app.use('/', indexRoutes);

// 전역 에러 핸들러
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('서버 내부 오류가 발생했습니다.');
});

app.listen(port, () => {
    console.log(`Express 서버가 http://localhost:${port} 에서 실행 중입니다.`);
});

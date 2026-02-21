const http = require('http');

const server = http.createServer((req, res) => {
    console.log('요청 발생!');
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Hello Node.js! 동시성 테스트를 위한 첫 서버입니다.');
});

const PORT = 8000;
server.listen(PORT, () => {
    console.log('서버가 포트 ' + PORT + '에서 대기 중입니다...');
});
const http = require('http');

let count = 0;

const server = http.createServer((req, res) => {
    // 1초 뒤에 응답을 보내도록 설정 (비동기 논블로킹 체감용)
    setTimeout(() => {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Hello Node.js! 1초 대기 후 응답합니다.');
    }, 1000);
});


const PORT = 8000;

function log(count) {
    console.log(count +=1);
}

server.listen(PORT, () => {
    console.log('Hello Node.js! 동시성 테스트를 위한 첫 서버입니다.');
});
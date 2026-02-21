/**
 * Level 4: 실전 게시판 API 구현
 * Express의 미들웨어와 라우팅 기능을 활용하여 CRUD 기초를 구현합니다.
 */

const express = require("express");
const app = express();
const PORT = 3000;

// 1. 인메모리 데이터베이스 (가상 데이터)
let posts = [
    { id: 1, title: "첫 번째 게시글", content: "Express는 정말 편리하네요.", author: "Sam LEE" },
    { id: 2, title: "비동기 프로그래밍", content: "비동기 논블로킹의 힘!", author: "Tech Lead" }
];

// 2. 미들웨어 설정: JSON 바디 파싱
// 클라이언트가 보내는 JSON 데이터를 req.body로 읽을 수 있게 해줍니다.
app.use(express.json());

/**
 * [GET] /posts
 * @desc 전체 게시글 목록 조회
 */
app.get("/posts", (req, res) => {
    console.log("[API Log] 전체 게시글 조회 요청");
    res.status(200).json(posts);
});

/**
 * [POST] /posts
 * @desc 새로운 게시글 작성
 */
app.post("/posts", (req, res) => {
    const { title, content, author } = req.body;
    
    // 필수 데이터 검증
    if (!title || !content) {
        return res.status(400).json({ error: "제목과 내용은 필수입니다." });
    }

    const newPost = {
        id: posts.length + 1,
        title,
        content,
        author: author || "익명"
    };

    posts.push(newPost);
    console.log(`[API Log] 새 게시글 추가됨: ID ${newPost.id}`);
    res.status(201).json(newPost); // 201 Created
});

/**
 * [DELETE] /posts/:id
 * @desc 특정 게시글 삭제
 */
app.delete("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id); // URL 파라미터 추출
    
    const initialLength = posts.length;
    posts = posts.filter(post => post.id !== id);

    if (posts.length === initialLength) {
        return res.status(404).json({ error: "해당 ID의 게시글을 찾을 수 없습니다." });
    }

    console.log(`[API Log] 게시글 삭제됨: ID ${id}`);
    res.status(200).json({ message: `ID ${id} 게시글이 삭제되었습니다.` });
});

app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🏆 Level 4: 게시판 API 서버가 시작되었습니다!`);
    console.log(`🔗 테스트 가이드:`);
    console.log(`   - 조회: GET http://localhost:${PORT}/posts`);
    console.log(`   - 등록: POST http://localhost:${PORT}/posts (JSON: {title, content})`);
    console.log(`   - 삭제: DELETE http://localhost:${PORT}/posts/1`);
    console.log(`=========================================`);
});

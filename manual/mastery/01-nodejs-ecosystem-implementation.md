# [Topic 01] Node.js & Express 생태계 구현 가이드

이 문서는 Node.js 백엔드 프로젝트의 단계별 구현 절차를 리더의 관점에서 상세히 기록합니다.

---

## 1단계: 프로젝트 초기화 및 필수 의존성 설치

프로젝트의 기초 뼈대를 잡고, 표현식 레이어(Express), 템플릿 엔진(EJS), 그리고 데이터베이스 인터페이스(MySQL2, Sequelize)를 위한 환경을 구축합니다.

### 💻 실행 커맨드

```bash
# 1. 새 프로젝트 디렉토리 생성 및 이동
mkdir my-express-project
cd my-express-project

# 2. npm 프로젝트 초기화 (기본값 설정)
npm init -y

# 3. 필수 핵심 의존성 설치
# express: 웹 서버 프레임워크
# ejs: 템플릿 엔진 (View)
# mysql2: MySQL 드라이버
# sequelize: ORM (Object-Relational Mapping)
npm install express ejs mysql2 sequelize
```

### 💡 리더의 인사이트
- **의존성 선정 이유**: Express는 현재 가장 안정적인 표준이며, Sequelize는 관계형 데이터베이스를 객체 지향적으로 다루기 위한 최적의 선택입니다.
- **구조적 준비**: `npm init`을 통해 생성된 `package.json`은 프로젝트의 신분증과 같으므로, 향후 스크립트(scripts) 섹션을 통해 실행 자동화를 관리할 예정입니다.

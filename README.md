# 사주 명리 분석 앱 🀇

## 구조
```
saju-app/
├── src/
│   ├── App.jsx               ← 메인 앱
│   └── main.jsx
├── netlify/
│   └── functions/
│       └── saju.js           ← API 키 서버 처리 (클라이언트 노출 없음)
├── netlify.toml              ← Netlify 빌드 설정
├── index.html
├── vite.config.js
└── package.json
```

---

## Netlify 배포 방법

### 1단계 — GitHub에 올리기
```
git init
git add .
git commit -m "first commit"
```
GitHub에서 새 repository 만들고:
```
git remote add origin https://github.com/내아이디/saju-app.git
git push -u origin main
```

### 2단계 — Netlify 연결
1. https://netlify.com 로그인
2. "Add new site" → "Import an existing project"
3. GitHub 연결 → saju-app 선택
4. Build command: `npm run build` / Publish directory: `dist`
5. Deploy site 클릭

### 3단계 — API 키 환경변수 설정 (핵심!)
Netlify 대시보드에서:
  Site settings → Environment variables → Add a variable
  Key:   ANTHROPIC_API_KEY
  Value: sk-ant-api...여기에 키 붙여넣기
→ Trigger redeploy (재배포 1회)

이후 API 키는 서버에만 존재, 사용자에게 절대 노출되지 않습니다.

---

## 로컬 테스트 (Functions 포함)

### 설치
```
npm install
npm install -g netlify-cli
```

### .env 파일 생성
```
echo "ANTHROPIC_API_KEY=sk-ant-api...키입력" > .env
```

### 실행
```
netlify dev
```
→ http://localhost:8888

---

## 종료
Ctrl + C

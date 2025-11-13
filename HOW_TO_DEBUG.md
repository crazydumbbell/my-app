# 🔍 디버깅 가이드

## 서버 로그 확인 방법

### 1. 터미널 찾기
`npm run dev` 명령을 실행한 터미널/PowerShell 창을 찾으세요.

### 2. 로그 확인
Contact 폼을 제출한 후 터미널에 다음과 같은 로그가 표시됩니다:

```
📝 Received data: { name: '홍길동', email: 'test@example.com' }
🔑 API Key exists: true
🗄️ Database ID exists: true
🗄️ Database ID: 2aa104f9458e8082bd29e5979a8d8a80
🚀 Calling Notion API...
📦 Notion payload: { ... }
📡 Notion API response status: 200
✅ Successfully created Notion page: xxx
```

### 3. 에러 확인

만약 에러가 발생하면:

#### A) 환경변수 문제
```
❌ Notion API credentials not configured
```
→ `.env` 파일 확인 필요

#### B) Notion API 에러
```
❌ Notion API error: {
  "object": "error",
  "status": 400,
  "code": "validation_error",
  "message": "..."
}
```
→ 데이터베이스 설정 확인 필요

---

## 해결 방법

### 문제 1: 환경변수를 찾을 수 없음

**원인**: `.env` 파일의 따옴표

**해결**:
```bash
# ❌ 잘못된 방식 (따옴표 있음)
NOTION_API_KEY="ntn_xxx"

# ✅ 올바른 방식 (따옴표 없음)
NOTION_API_KEY=ntn_xxx
```

### 문제 2: Notion API 400/404 에러

**원인**: 데이터베이스 설정 문제

**체크리스트**:
- [ ] Integration이 데이터베이스에 연결되었는지 확인
- [ ] 데이터베이스 속성 이름이 정확한지 확인:
  - "이름" (Title 타입)
  - "이메일" (Email 타입)
- [ ] DATABASE_ID가 정확한지 확인

### 문제 3: Notion API 401 에러

**원인**: API 키가 잘못됨

**해결**:
1. https://www.notion.so/my-integrations 에서 새 토큰 생성
2. `.env` 파일에 새 토큰 입력
3. 서버 재시작

---

## 빠른 테스트

터미널에서 환경변수 확인:

### Windows (PowerShell)
```powershell
cd cursur2/my-app
Get-Content .env
```

### 확인 사항
- 파일이 존재하는지
- 따옴표가 없는지
- 값이 올바른지

---

## 다음 단계

1. **터미널 로그 캡처**: 에러 메시지 전체를 복사
2. **Notion 확인**: 
   - 데이터베이스가 열려있는지
   - Integration이 연결되어 있는지
   - 속성 이름이 정확한지
3. **서버 재시작**: 
   ```bash
   Ctrl + C (서버 중지)
   npm run dev (재시작)
   ```


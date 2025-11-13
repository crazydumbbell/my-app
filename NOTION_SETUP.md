# 📘 Notion API 연동 가이드

Contact 모달에서 수집한 정보를 Notion 데이터베이스에 자동으로 저장하는 방법입니다.

---

## 🔑 1단계: Notion Integration 생성

1. [Notion Integrations 페이지](https://www.notion.so/my-integrations) 접속
2. **"+ New integration"** 버튼 클릭
3. 다음 정보 입력:
   - **Name**: 원하는 이름 (예: "Personal Link Page")
   - **Type**: Internal Integration 선택
   - **Associated workspace**: 본인의 워크스페이스 선택
4. **Submit** 클릭
5. 생성된 페이지에서 **"Internal Integration Token"** 복사
   - 형식: `secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
   - ⚠️ 이 토큰은 절대 공개하지 마세요!

---

## 📊 2단계: Notion 데이터베이스 생성

### 데이터베이스 만들기

1. Notion에서 새 페이지 생성
2. `/database` 입력 후 **"Table - Inline"** 선택
3. 데이터베이스 이름 설정 (예: "Contact Form")

### 속성(Properties) 설정

다음 두 개의 속성을 추가하세요:

| 속성 이름 | 타입 | 설명 |
|----------|------|------|
| **이름** | Title | 기본 속성 (Name → "이름"으로 이름 변경) |
| **이메일** | Email | 새로 추가 (+ 버튼 클릭 → Email 타입 선택) |

**속성 추가 방법:**
1. 테이블 우측 상단의 **"+"** 버튼 클릭
2. 속성 이름에 **"이메일"** 입력
3. 타입에서 **"Email"** 선택

---

## 🔗 3단계: Integration 연결

1. 데이터베이스 페이지 우측 상단의 **"⋯"** (More) 클릭
2. **"Add connections"** 또는 **"Connections"** 선택
3. 1단계에서 만든 Integration 검색 후 선택
4. **"Confirm"** 클릭

✅ 이제 Integration이 이 데이터베이스에 접근할 수 있습니다!

---

## 🆔 4단계: 데이터베이스 ID 복사

1. 데이터베이스 페이지를 전체 화면으로 열기 (페이지 제목 클릭)
2. 브라우저 주소창의 URL 확인:
   ```
   https://www.notion.so/워크스페이스이름/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx?v=...
   ```
3. URL에서 **32자리 영숫자 조합** 부분이 데이터베이스 ID입니다
   - 예: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`
   - 하이픈(-)이 포함되어 있어도 그대로 사용 가능

---

## ⚙️ 5단계: 환경변수 설정

### 로컬 개발 환경

1. 프로젝트 루트에 `.env.local` 파일 생성
2. 다음 내용 입력 (실제 값으로 교체):

```bash
NOTION_API_KEY=secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Vercel 배포 환경

1. Vercel 프로젝트 설정으로 이동
2. **Settings** → **Environment Variables** 클릭
3. 다음 변수 추가:
   - `NOTION_API_KEY`: Integration Token
   - `NOTION_DATABASE_ID`: 데이터베이스 ID
4. **Save** 후 재배포

---

## 🧪 6단계: 테스트

1. 개발 서버 재시작:
   ```bash
   npm run dev
   ```

2. 브라우저에서 http://localhost:3000 접속

3. **Contact** 버튼 클릭

4. 폼 작성:
   - 이름: 테스트 이름
   - 이메일: test@example.com

5. **Send** 클릭

6. Notion 데이터베이스에서 데이터 확인!

---

## ✅ 체크리스트

설정이 완료되었는지 확인하세요:

- [ ] Notion Integration 생성 완료
- [ ] Integration Token 복사 완료
- [ ] Notion 데이터베이스 생성 완료
- [ ] 속성 설정 완료: **이름** (Title), **이메일** (Email)
- [ ] Integration을 데이터베이스에 연결 완료
- [ ] 데이터베이스 ID 복사 완료
- [ ] `.env.local` 파일 생성 및 설정 완료
- [ ] 개발 서버 재시작 완료
- [ ] 테스트 데이터 전송 및 확인 완료

---

## 🔍 문제 해결

### "Notion API credentials not configured" 메시지

- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 서버를 재시작했는지 확인 (`npm run dev`)

### "Failed to create Notion page" 오류

1. **Integration이 데이터베이스에 연결되었는지 확인**
   - 데이터베이스 → ⋯ → Connections에서 확인

2. **데이터베이스 속성 이름이 정확한지 확인**
   - 정확히 "이름" (Title 타입)
   - 정확히 "이메일" (Email 타입)

3. **데이터베이스 ID가 올바른지 확인**
   - 32자리 영숫자 조합
   - URL에서 올바르게 복사했는지 확인

### 브라우저 콘솔에서 오류 확인

```bash
F12 → Console 탭에서 오류 메시지 확인
```

---

## 📝 참고 자료

- [Notion API 공식 문서](https://developers.notion.com/)
- [Notion API Database 가이드](https://developers.notion.com/reference/database)
- [Create a page 엔드포인트](https://developers.notion.com/reference/post-page)

---

## 🎉 완료!

이제 웹사이트 방문자가 Contact 폼을 작성하면 자동으로 Notion 데이터베이스에 저장됩니다!


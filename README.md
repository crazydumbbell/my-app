# 📘 Personal Link Page

미니멀하고 세련된 바우하우스 스타일의 개인 링크 페이지입니다.

## ✨ 주요 기능

- 🎨 **다크/라이트 테마 전환**: 수동으로 테마를 전환할 수 있습니다
- 🔗 **소셜 링크 통합**: 오픈카카오톡, YouTube, Threads, LinkedIn 등
- 📧 **Contact 모달**: 노션 API를 통한 이메일 수집
- 📱 **완전 반응형**: 모바일, 태블릿, 데스크탑 지원
- ⚡ **부드러운 애니메이션**: 마이크로 인터랙션과 hover 효과

## 🎨 디자인 컨셉

- **컬러**: Black (#000000) + White (#FFFFFF) + Red (#FF0000)
- **폰트**: Inter (Google Fonts)
- **스타일**: 미니멀, 바우하우스, 텍스트 중심

## 🚀 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경변수 설정 (선택사항)

노션 API 연동을 원하신다면:

1. `.env.local.example` 파일을 복사하여 `.env.local` 생성
2. [Notion Integrations](https://www.notion.so/my-integrations)에서 API 키 발급
3. Notion에서 이메일 수집용 데이터베이스 생성
4. 데이터베이스에 다음 속성 추가:
   - `Email` (Title 타입)
   - `Created` (Date 타입)
5. `.env.local`에 API 키와 데이터베이스 ID 입력

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 열기

## 📝 커스터마이징

### 링크 수정

`app/page.tsx` 파일에서 링크를 수정하세요:

```typescript
const links = [
  { title: '오픈카카오톡', href: 'https://open.kakao.com/your-link' },
  { title: 'YouTube', href: 'https://youtube.com/@your-channel' },
  { title: 'Threads', href: 'https://threads.net/@your-username' },
  { title: 'LinkedIn', href: 'https://linkedin.com/in/your-profile' },
];
```

### 이름과 설명 수정

`app/page.tsx` 파일에서 프로필 정보를 수정하세요:

```typescript
<h1 className="text-4xl md:text-5xl font-bold mb-4">
  Your Name
</h1>
<p className="text-lg opacity-70">
  나의 모든 링크를 한곳에서
</p>
```

### 컬러 커스터마이징

`app/globals.css` 파일에서 CSS 변수를 수정하세요:

```css
:root {
  --background: #FFFFFF;
  --foreground: #000000;
  --accent: #FF0000;
}
```

## 📦 프로젝트 구조

```
my-app/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact API 엔드포인트
│   ├── globals.css               # 전역 스타일
│   ├── layout.tsx                # 루트 레이아웃
│   └── page.tsx                  # 메인 페이지
├── components/
│   ├── ContactModal.tsx          # Contact 모달 컴포넌트
│   ├── LinkButton.tsx            # 링크 버튼 컴포넌트
│   └── ThemeToggle.tsx           # 테마 토글 버튼
├── contexts/
│   └── ThemeContext.tsx          # 테마 컨텍스트
└── .env.local.example            # 환경변수 예시
```

## 🌐 배포

### Vercel (추천)

1. GitHub에 프로젝트 푸시
2. [Vercel](https://vercel.com)에서 import
3. 환경변수 설정 (노션 API 사용 시)
4. 배포!

### 기타 플랫폼

- Netlify
- AWS Amplify
- Cloudflare Pages

## 🛠️ 기술 스택

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Font**: Inter (Google Fonts)
- **API**: Notion API

## 📱 반응형 디바이스

| 디바이스 | 기준 폭 | 특징 |
|---------|---------|------|
| Mobile | < 768px | 버튼 100%, 작은 여백 |
| Tablet | 768-1024px | 버튼 70%, 중간 여백 |
| Desktop | > 1024px | 버튼 50%, 넓은 여백 |

## 📄 라이선스

MIT

## 💬 문의

질문이나 제안사항이 있으시면 Contact 버튼을 통해 연락주세요!

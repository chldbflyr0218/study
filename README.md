# 스터디

고등학생을 위한 5등급제 학습 코칭 및 공부 자료 커뮤니티 프로토타입입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## Supabase 설정

1. `.env.example`을 참고해 `.env.local`을 만듭니다.
2. Supabase 프로젝트의 URL과 anon key를 입력합니다.
3. `supabase/schema.sql`을 Supabase SQL editor에서 실행합니다.

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-1.5-flash
```

환경변수가 없어도 로컬 데모 모드로 성적 입력, 학습 코칭, 커뮤니티 흐름을 테스트할 수 있습니다.

## Gemini AI 분석

성적 입력 화면에서 `AI로 분석하기`를 누르면 서버 API 라우트가 Gemini API를 호출합니다.

- API 키는 브라우저에 노출되지 않도록 `GEMINI_API_KEY` 서버 환경변수에만 저장합니다.
- 로컬에서는 `.env.local`에 `GEMINI_API_KEY`를 넣고 서버를 재시작합니다.
- Vercel 배포 시 Project Settings > Environment Variables에 `GEMINI_API_KEY`와 `GEMINI_MODEL`을 등록합니다.

## Vercel 배포

1. GitHub 저장소를 Vercel에 연결합니다.
2. Framework Preset은 Next.js로 둡니다.
3. Environment Variables에 아래 값을 등록합니다.
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL`
4. 배포 후 `/grades`에서 성적 입력 후 `AI로 분석하기`를 테스트합니다.

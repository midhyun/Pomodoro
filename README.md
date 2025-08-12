# 🍅 뽀모도로 타이머

뽀모도로 기법을 활용한 생산성 향상 타이머 애플리케이션입니다.

## ✨ 주요 기능

- **25분 작업 + 5분 휴식** 사이클 관리
- **4세션 완료 후 30분 긴 휴식** 자동 전환
- **시각적 진행률 표시** 및 애니메이션
- **브라우저 알림** 및 **알림음** 지원
- **커스터마이징 가능한 설정**
- **반응형 디자인** 및 **다크모드** 지원
- **로컬 스토리지**를 통한 설정 저장

## 🚀 시작하기

### 필수 요구사항

- Node.js 18.0.0 이상
- npm 9.0.0 이상

### 설치 및 실행

1. **의존성 설치**
   ```bash
   npm install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   ```

3. **브라우저에서 확인**
   - http://localhost:3000 으로 접속

### 빌드

```bash
npm run build
```

### 테스트

```bash
npm test
```

## 🛠️ 기술 스택

- **Frontend**: React 18, TypeScript, SCSS
- **상태 관리**: Zustand
- **빌드 도구**: Vite
- **테스트**: Jest + React Testing Library
- **아이콘**: Lucide React

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── PomodoroTimer.tsx    # 메인 타이머 컴포넌트
│   └── TimerSettings.tsx    # 설정 컴포넌트
├── pages/              # 페이지 컴포넌트
│   └── HomePage.tsx         # 메인 홈페이지
├── hooks/              # 커스텀 훅
│   └── useTimer.ts          # 타이머 로직 훅
├── store/              # 상태 관리
│   └── timerStore.ts        # Zustand 스토어
├── utils/              # 유틸리티 함수
│   ├── formatTime.ts        # 시간 포맷팅
│   └── notifications.ts     # 알림 관련
├── types/              # TypeScript 타입 정의
│   └── TimerType.ts         # 타이머 관련 타입
└── styles/             # 스타일 파일
    └── *.scss               # SCSS 스타일
```

## 🎯 사용법

### 기본 사용법

1. **타이머 시작**: ▶️ 버튼 클릭
2. **일시정지**: ⏸️ 버튼 클릭
3. **리셋**: 🔄 버튼 클릭
4. **건너뛰기**: ⏭️ 버튼 클릭

### 설정 변경

1. ⚙️ 설정 버튼 클릭
2. 원하는 값으로 수정
3. 저장 버튼 클릭

### 알림 설정

1. 🔔 알림 권한 요청 버튼 클릭
2. 브라우저에서 알림 허용
3. 타이머 완료 시 자동 알림

## ⚙️ 설정 옵션

- **작업 시간**: 1-120분 (기본값: 25분)
- **짧은 휴식**: 1-60분 (기본값: 5분)
- **긴 휴식**: 1-120분 (기본값: 30분)
- **긴 휴식 전 세션 수**: 1-10개 (기본값: 4개)
- **자동 시작**: 휴식/작업 시간 자동 시작 여부
- **알림음 볼륨**: 0-100%

## 🎨 디자인 특징

- **그라데이션 배경**과 **글래스모피즘** 효과
- **부드러운 애니메이션** 및 **호버 효과**
- **반응형 디자인**으로 모바일 지원
- **다크모드** 자동 감지 및 지원
- **접근성** 고려 (ARIA 라벨, 키보드 네비게이션)

## 🔧 개발

### 코드 스타일

- ESLint + Prettier 사용
- TypeScript 엄격 모드
- SCSS 모듈화
- 컴포넌트 단위 개발

### 테스트

```bash
# 전체 테스트
npm test

# 테스트 감시 모드
npm run test:watch

# 커버리지 확인
npm run test:coverage
```

### 린팅

```bash
# 린트 검사
npm run lint

# 린트 자동 수정
npm run lint:fix
```

## 📱 브라우저 지원

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 🙏 감사의 말

- [Pomodoro Technique](https://francescocirillo.com/pages/pomodoro-technique) - Francesco Cirillo
- [React](https://reactjs.org/) - Facebook
- [Vite](https://vitejs.dev/) - Evan You
- [Zustand](https://zustand-demo.pmnd.rs/) - Poimandres

---

**뽀모도로 기법으로 생산성을 높여보세요! 🚀**

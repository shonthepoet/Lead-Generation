# 라이콘(Lycon) 광고 랜딩페이지 디자인 가이드라인

> 기존 홈페이지(lyconplanning.com)의 디자인 시스템을 기반으로 작성

---

## 1. 컬러 시스템

### 브랜드 컬러 (Primary)

| 용도 | HEX | 설명 |
|------|------|------|
| Primary | `#2563eb` | 메인 브랜드 블루. CTA 버튼, 강조 텍스트, 링크 |
| Primary Hover | `#1d4ed8` | 버튼 호버, 활성 상태 |
| Primary Light | `#3b82f6` | 그라디언트, 보조 강조 |
| Primary Pale | `#eff6ff` | 연한 블루 배경, 하이라이트 영역 |
| Primary Tint | `rgba(37,99,235,0.1)` | 뱃지/태그 배경 |

### 중립 컬러 (Neutral)

| 용도 | HEX | 설명 |
|------|------|------|
| Text Primary | `#1a1a1a` | 본문 제목, 핵심 텍스트 |
| Text Secondary | `#525252` | 부제목, 설명 텍스트 |
| Text Tertiary | `#737373` | 보조 설명, 캡션 |
| Text Muted | `#a3a3a3` | 라벨, 비활성 텍스트 |
| Placeholder | `#d4d4d4` | 입력 필드 플레이스홀더 |
| Border | `#e5e5e5` | 기본 테두리 |
| Border Light | `#f0f0f0` | 섹션 구분선, 카드 테두리 |
| BG White | `#ffffff` | 카드, 헤더 배경 |
| BG Light | `#fafafa` | 섹션 배경 |
| BG Subtle | `#f5f5f5` | 보조 버튼 배경, 태그 |

### 시맨틱 컬러

| 용도 | HEX | 설명 |
|------|------|------|
| Success | `#059669` | 체크마크, 완료 상태 |
| Error/Alert | `#dc2626` | 에러, 필수 표시 |
| Error Light | `#ef4444` | 가격 강조, 경고 |
| Accent Amber | `#f59e0b` | 보조 강조 (차트 등) |
| Accent Green | `#22c55e` | 긍정 지표 |

### 기획안 특수 컬러 (A버전 랜딩 전용)

| 용도 | HEX | 설명 |
|------|------|------|
| CTA 강조 텍스트 | `#dc2626` | "지금 신청", "무료 재무 상담" 빨간 강조 |
| CTA 버튼 배경 | `#2563eb` | 기본 CTA 버튼 |

---

## 2. 타이포그래피

### 폰트 패밀리

```css
/* 기본 본문 */
font-family: 'Geist', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;

/* 모노스페이스 (숫자, 코드) */
font-family: 'Geist Mono', monospace;

/* 손글씨 느낌 (포인트 텍스트) */
font-family: 'Gaegu', cursive;
```

### 타이포 스케일

| 요소 | 크기 | 굵기 | 용도 |
|------|------|------|------|
| Hero 제목 | `clamp(32px, 6vw, 60px)` | 800 | 메인 히어로 헤드라인 |
| 섹션 제목 | `clamp(28px, 5vw, 48px)` | 700-800 | 각 섹션 대제목 |
| 서브 제목 | `clamp(24px, 4vw, 36px)` | 700 | 섹션 내 소제목 |
| 카드 제목 | `clamp(20px, 3vw, 28px)` | 700 | 카드/블록 제목 |
| 본문 | `clamp(16px, 2.5vw, 20px)` | 400 | 일반 설명 텍스트 |
| 강조 본문 | `clamp(17px, 2.5vw, 22px)` | 500-600 | 중요 본문 텍스트 |
| 소형 텍스트 | `14px` | 400 | 캡션, 약관, 라벨 |
| 극소형 | `12px` | 400 | 부가 정보, 면책 |
| 통계 숫자 | `clamp(48px, 8vw, 64px)` | 800 | 임팩트 숫자 강조 |

### 행간 & 자간

```css
line-height: 1.5;       /* 본문 기본 */
line-height: 1.3;       /* 제목 */
line-height: 1.7;       /* 긴 본문, 약관 */
letter-spacing: -0.02em; /* 제목 */
letter-spacing: normal;  /* 본문 */
```

---

## 3. 그라디언트

```css
/* 메인 CTA / 히어로 버튼 */
background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);

/* 밝은 블루 포인트 */
background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);

/* 연한 블루 배경 */
background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);

/* 아주 연한 블루 */
background: linear-gradient(135deg, #f0f7ff 0%, #e6f0ff 100%);

/* 다크 (푸터 등) */
background: linear-gradient(135deg, #1a1a1a 0%, #333333 100%);

/* 섹션 배경 */
background: linear-gradient(#ffffff 0%, #fafafa 100%);
```

---

## 4. 그림자 (Box Shadow)

```css
/* 카드 기본 */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

/* 카드 호버 */
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

/* CTA 버튼 */
box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);

/* CTA 버튼 호버 */
box-shadow: 0 4px 16px rgba(37, 99, 235, 0.35);

/* 모달/팝업 */
box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);

/* 입력 필드 inset */
box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08);
```

---

## 5. 모서리 둥글기 (Border Radius)

| 요소 | 값 | 설명 |
|------|-----|------|
| 소형 버튼/태그 | `8px` | 작은 요소 |
| 일반 카드 | `16px` | 기본 카드 |
| 대형 카드 | `24px` | 히어로 카드, 특별 섹션 |
| 입력 필드 | `8px` ~ `12px` | 폼 요소 |
| 원형 | `50%` | 프로필 이미지 |
| 완전 둥근 | `9999px` | 알약형 버튼/뱃지 |

---

## 6. 버튼 스타일

### Primary (CTA)

```css
.btn-primary {
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: clamp(16px, 2.5vw, 20px);
  padding: 16px 32px;
  border: none;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
  cursor: pointer;
  transition: all 0.25s;
}

.btn-primary:hover {
  background: #1d4ed8;
  box-shadow: 0 4px 16px rgba(37, 99, 235, 0.35);
  transform: translateY(-1px);
}
```

### Secondary

```css
.btn-secondary {
  background: #f5f5f5;
  color: #1a1a1a;
  font-weight: 600;
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary:hover {
  background: #e5e5e5;
}
```

### Outline

```css
.btn-outline {
  background: transparent;
  color: #1a1a1a;
  font-weight: 600;
  padding: 14px 28px;
  border: 1.5px solid #e5e5e5;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-outline:hover {
  background: #f5f5f5;
  border-color: #a3a3a3;
}
```

---

## 7. 폼 스타일

```css
/* 입력 필드 */
input, select {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #e5e5e5;
  border-radius: 8px;
  font-size: 16px;
  color: #1a1a1a;
  background: #ffffff;
  transition: all 0.2s;
}

input::placeholder {
  color: #d4d4d4;
}

input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

/* 체크박스 라벨 */
label {
  font-size: 15px;
  color: #525252;
  cursor: pointer;
}

/* 에러 상태 */
input.error {
  border-color: #ef4444;
}
```

---

## 8. 레이아웃 & 간격

### 컨테이너

```css
.container {
  max-width: 480px;       /* 모바일 랜딩 기준 */
  margin: 0 auto;
  padding: 0 20px;
}

/* PC 확장 시 */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 960px;
  }
}
```

### 섹션 간격

| 요소 | 모바일 | PC |
|------|--------|-----|
| 섹션 간 간격 | `48px ~ 64px` | `80px ~ 128px` |
| 섹션 내부 패딩 | `32px ~ 40px` | `56px ~ 80px` |
| 카드 내부 패딩 | `20px ~ 24px` | `32px ~ 40px` |
| 요소 간 간격 | `12px ~ 16px` | `16px ~ 24px` |

### 헤더

```css
header {
  position: fixed;
  top: 0;
  width: 100%;
  height: 64px;             /* 모바일 */
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #f0f0f0;
  z-index: 100;
}

@media (min-width: 768px) {
  header { height: 72px; }
}
```

---

## 9. 애니메이션 & 트랜지션

### 기본 트랜지션

```css
/* 빠른 인터랙션 */
transition: all 0.15s ease;

/* 일반 인터랙션 */
transition: all 0.25s ease;

/* 부드러운 전환 */
transition: all 0.3s ease;

/* 스크롤 등장 */
transition: opacity 0.3s ease, transform 0.8s ease;
```

### CTA 깜빡임 (기획안 요구사항)

```css
/* '>' 화살표 또는 버튼 전체 깜빡임 */
@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

/* 부드러운 펄스 (권장) */
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.85; transform: scale(1.02); }
}

.cta-arrow {
  animation: blink 1s infinite;
}

.cta-button-pulse {
  animation: pulse 2s infinite;
}
```

### 스크롤 등장 애니메이션

```css
.fade-in-up {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.fade-in-up.visible {
  opacity: 1;
  transform: translateY(0);
}
```

---

## 10. 반응형 브레이크포인트

```css
/* 모바일 (기본) */
@media (max-width: 767px) { ... }

/* 태블릿 */
@media (min-width: 768px) { ... }

/* 데스크톱 */
@media (min-width: 1024px) { ... }
```

### 기획안 반응형 요구사항

- **혜택 3가지 영역**: 모바일 → 세로 스택 / PC → 가로 1열 (3컬럼)
- **폼 영역**: 모바일 기준 풀와이드 / PC에서 적절한 max-width 유지
- **이미지/캡처본**: 모바일에서 가로 100%, PC에서 적절히 축소

---

## 11. A버전 랜딩 컴포넌트 구성

```
┌─────────────────────────────┐
│         HEADER (fixed)       │  로고: Lycon | Retirement
├─────────────────────────────┤
│                              │
│     히어로 텍스트 영역        │  "불안한 노후, 부족한 연금..."
│   (빨간 강조: 지금 신청 /     │
│    무료 재무 상담)            │
│                              │
├─────────────────────────────┤
│     📝 상담 신청 폼           │
│  ┌─────────────────────┐    │
│  │ 성명                 │    │
│  └─────────────────────┘    │
│  ┌────┐ ┌────┐ ┌────┐     │
│  │010 │ │    │ │    │      │
│  └────┘ └────┘ └────┘     │
│                              │
│  상담 목적 (중복 가능)        │
│  ☐ 은퇴준비  ☐ 재무 상담     │
│  ☐ 자산 관리 ☐ 연금/투자전략  │
│                              │
│  ☐ 개인정보수집 활용 동의     │
│     [전문▼] ← 드롭다운       │
│                              │
│  ┌─────────────────────┐    │
│  │ 무료 은퇴상담 신청하기 > │  │  ← 깜빡임 애니메이션
│  └─────────────────────┘    │
├─────────────────────────────┤
│                              │
│  무료 상담 시 제공받는        │
│       무료 혜택 3             │
│                              │
│  ┌─────┐┌─────┐┌─────┐    │  ← PC: 3열 / 모바일: 1열
│  │ 은퇴 ││1:1  ││가이드││    │
│  │ 진단 ││상담 ││ 북   ││    │
│  │ 보고서││     ││      ││    │
│  └─────┘└─────┘└─────┘    │
│                              │
├─────────────────────────────┤
│         FOOTER              │
└─────────────────────────────┘
```

---

## 12. 이미지 & 에셋 가이드

| 요소 | 사양 | 비고 |
|------|------|------|
| 은퇴 진단 보고서 | 실제 캡처본 | 여러 장 겹쳐진 레이아웃 |
| 전문가 프로필 사진 | 원형, `border-radius: 50%` | 약 160~200px |
| 가이드북 이미지 | 블러 처리 캡처본 | `filter: blur(4px)` |
| 라이콘 로고 | 텍스트 로고 "Lycon \| Retirement" | 헤더에 배치 |

---

## 13. 접근성 & 성능

- 폰트 크기 최소 `14px` 유지
- 터치 타겟 최소 `44px × 44px`
- 색상 대비 WCAG AA 준수 (`#1a1a1a` on `#ffffff` = 17.15:1)
- 이미지 lazy loading 적용
- Core Web Vitals 최적화 (LCP < 2.5s 목표)

# ROK Submarine Archive — 프로젝트 기획 및 기술 명세서 (SPEC.md)

## 1. 프로젝트 개요
- **프로젝트명**: `rok-submarine-archive` (대한민국 잠수함 역사 아카이브)
- **목적**: 대한민국 잠수함 전력의 도입·독자 건조·주요 훈련 및 작전 흐름을 지도와 시간축 위에서 직관적이고 세련되게 탐색할 수 있는 로컬 실행형 오픈소스 웹 앱.
- **범위**: 대한민국 해군 잠수함 역사 한정, **공개된 오픈소스 정보만** 수록 (군사 기밀 제외).
- **배포 목표**: GitHub Public 저장소 공개 (누구나 `git clone` 후 API 키 없이 로컬에서 즉시 실행 가능 + GitHub Pages 정적 배포 지원).

---

## 2. 디자인 및 UI/UX 방향
- **타깃 분위기**: 깔끔하고 고급스러운 **모던 해양 아카이브 / 에디토리얼 인텔리전스** 스타일 (NYT Interactive, 현대적 해도·전술 디스플레이 감성).
- **절대 피해야 할 요소**: 아동용·학생 학습지 스타일, 과도한 원색·파스텔 톤, 만화풍 일러스트, 퀴즈/게이미피케이션 요소.
- **시각 구성 원칙**:
  - 전체 화면의 70~80% 이상을 지도가 차지하는 **맵 퍼스트(Map-first)** 레이아웃.
  - 깊은 슬레이트/네이비 계열의 절제된 다크 테마 베이스 + `major` 사건을 강조하는 선명한 시안/앰버 포인트 컬러.
  - 날짜·함번·제원 수치는 등폭 숫자(`tabular-nums`)로 정갈하게 정렬.

---

## 3. 핵심 기능 명세

### 3.1 가변 시간축 (Adaptive Timeline) & 화살표 탐색
- 하단 타임라인 컨트롤에서 `← / →` 버튼(및 키보드 좌우 방향키)으로 시간 구간을 순서대로 넘긴다.
- **가변 시간 구간 규칙**:
  - 사건이 적은 해(예: 연간 1~3건) → **1년 단위(`YYYY`)**로 묶어, 해당 연도의 모든 사건 포인트를 지도 위 각 위치에 동시에 표시한다.
  - 사건이 밀집된 해(예: 연간 기준치 이상이거나 특정 월에 복수 사건 집중) → **1개월 단위(`YYYY-MM`)**로 쪼개어, 그달의 사건들(예: 거제·서해·동해)을 각 위치에 동시에 표시한다.
- **필터 연동 자동 재계산**: 사용자가 「핵심 사건만 보기」와 「세부 기록 포함」을 전환할 때, 현재 필터링된 사건 수에 맞춰 연/월 시간 구간이 동적으로 다시 계산되어 빈 화면이 나오지 않도록 한다.

### 3.2 사건 중요도 구분 (`major` vs `minor`)
- 모든 사건은 `importance: "major" | "minor"`로 구분한다.
  - **`major` (핵심 이정표)**: 함급 도입·건조·취역, 잠수함사령부 창설, SLBM 발사 성공, 주요 수출·원해작전 등 전체 흐름을 이해하는 데 필수적인 사건.
  - **`minor` (세부 기록)**: 개별 후속함 진수·취역, 세부 연합훈련, 기항 등 심화 탐색용 기록.
- **필터 토글**: 기본값은 **「핵심 사건만 보기」**, 상단 스위치를 켜면 **「세부 기록 포함(전체 보기)」** 활성화.
- **지도 시각 차별화**: `major`는 크고 강조된 마커(외곽 링/글로우), `minor`는 작고 차분한 점 마커로 구분한다.

### 3.3 직관적인 이동 경로 화살표 (Route Arc)
- 사건에 `origin`(출발지)과 `destination`(도착지) 좌표가 모두 있으면, 두 지점을 잇는 **곡선 이동 화살표**를 지도 위에 표시한다.
- 예시: 독일 킬(HDW) → 진해항 도입, 진해 → 하와이 RIMPAC 참가, 거제 → 인도네시아 수출 인도.

### 3.4 3단계 인터랙션 (Hover → 사건 상세 → 잠수함 도감)
1. **마우스 오버 (Hover)**: 지도 위 포인트나 화살표에 마우스를 올리면 **간단한 툴팁(요약 제목 + 정확한 일시 `YYYY.MM.DD`)**을 즉시 표시.
2. **사건 클릭 (Level 1 — 사건 상세 패널)**: 우측 슬라이드 패널이 열리며 사건 개요, 일시, 장소, 작전/사업명, 관련 잠수함 태그, 공개 출처 링크를 표시.
   - 같은 기간·같은 위치(예: 진해, 거제)에 겹치는 사건도 놓치지 않도록 현재 시간 구간의 사건 목록을 작게 함께 제공.
3. **잠수함 클릭 (Level 2 — 잠수함 상세 도감)**: 사건 상세 패널 안의 잠수함 태그를 누르면 해당 잠수함의 전용 프로필 뷰로 전환:
   - 함명, 함번, 함급, 취역/퇴역 현황
   - **외형/디자인 시각화**: 함급별 측면 실루엣 SVG (및 공개 라이선스 이미지)
   - 핵심 제원(배수량, 전장/선폭, 추진체계, 무장, 승조원) 및 기술적 특징
   - 해당 잠수함이 등장하는 다른 연표 사건 목록 (클릭 시 해당 시점으로 이동)

---

## 4. 권장 기술 스택 (API 키 불필요)
- **Framework**: React 18+ + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Map**: `maplibre-gl` 또는 `leaflet` (`react-leaflet`)
- **Map Tiles (무료 · API 키 불필요)**:
  - CartoDB Dark Matter (`https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png`) 또는 OpenFreeMap 벡터 타일
- **Data**: `src/data/` 내 정적 JSON 파일 (`classes.json`, `submarines.json`, `events.json`)

---

## 5. 데이터 스키마 (TypeScript 인터페이스 기준)

```ts
export interface SubmarineClass {
  id: string;                  // 예: "kss-1", "kss-2", "kss-3-b1", "kss-3-b2"
  nameKo: string;              // 예: "장보고급"
  code: string;                // 예: "KSS-I (Type 209/1200)"
  era: string;                 // 예: "1993–현재"
  displacementSurface: string; // 예: "1,180t"
  displacementSubmerged: string; // 예: "1,290t"
  length: string;              // 예: "55.9m"
  beam: string;                // 예: "6.2m"
  propulsion: string;          // 예: "디젤-전기 추진"
  armament: string[];          // 예: ["533mm 어뢰발사관 8문", "기뢰"]
  crew: string;                // 예: "약 33명"
  designSummary: string;       // 외형 및 기술적 특징 요약
  silhouetteId: string;        // SVG 실루엣 식별자
}

export interface Submarine {
  id: string;                  // 예: "ss-061"
  hullNumber: string;          // 예: "SS-061"
  nameKo: string;              // 예: "장보고함"
  classId: string;             // SubmarineClass.id 참조
  builder: string;             // 예: "독일 HDW (킬 조선소)"
  launchedDate?: string;       // "YYYY-MM-DD" 또는 "YYYY"
  commissionedDate?: string;
  decommissionedDate?: string;
  status: "active" | "decommissioned" | "trials" | "training";
  summary: string;
}

export interface GeoPoint {
  name: string;                // 예: "경남 진해 해군기지"
  lat: number;
  lng: number;
}

export interface TimelineEvent {
  id: string;
  date: string;                // "YYYY-MM-DD" 또는 "YYYY-MM"
  displayDate: string;         // 예: "1993.06.01"
  title: string;               // 툴팁 및 카드에 표시할 간결한 제목
  summary: string;             // 1~2문장 요약
  description: string;         // 상세 설명
  category: "acquisition" | "construction" | "operation" | "organization" | "export" | "milestone";
  importance: "major" | "minor";
  operationName?: string;      // 예: "RIMPAC 98", "장보고-III 사업"
  location: GeoPoint;          // 사건 발생 주요 위치 (도착지)
  origin?: GeoPoint;           // 이동 경로가 있을 경우 출발지
  submarineIds: string[];      // 관련 Submarine.id 배열
  sources: { label: string; url?: string }[];
}
```

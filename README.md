# n.oc — 오리지널 캐릭터 & 소설 아카이브

> 창작 세계관, 오리지널 캐릭터(자캐) 설정, 소설 본문 및 조각글을 체계적으로 기록하고 감상하기 위한 개인 아카이빙 정적 웹사이트.

## 페이지 구성

| 페이지 | 파일 | 설명 |
|---|---|---|
| 홈 | `index.html` | 사이트 소개, 최신 업데이트, 캐릭터 하이라이트 |
| 캐릭터 도감 | `characters.html` | 캐릭터 그리드 + 상세 모달 |
| 세계관 & 소설 | `universe.html` | 세계관 백과사전 + 에피소드 목록 |
| 소설 뷰어 | `viewer.html` | 몰입형 소설 리더 (뷰어 옵션 포함) |
| 조각 기록장 | `log.html` | 타임라인 형식의 창작 메모 |

## 디렉토리 구조

```
noc/
├── index.html
├── characters.html
├── universe.html
├── viewer.html
├── log.html
├── css/
│   ├── style.css       # 공통 스타일 (CSS 변수, 레이아웃, 컴포넌트)
│   ├── home.css
│   ├── characters.css
│   ├── universe.css
│   ├── viewer.css
│   └── log.css
├── js/
│   ├── data.js         # 모든 콘텐츠 데이터 (캐릭터, 에피소드, 로그 등)
│   ├── nav.js          # 공통 네비게이션 로직
│   ├── home.js
│   ├── characters.js
│   ├── universe.js
│   ├── viewer.js
│   └── log.js
├── data/
│   └── episodes/       # 소설 본문 Markdown 파일
│       ├── ep01.md
│       ├── ep02.md
│       └── ...
└── assets/
    └── images/         # 캐릭터 이미지 등 에셋
```

## 콘텐츠 추가 방법

### 캐릭터 추가
`js/data.js`의 `CHARACTERS` 배열에 새 캐릭터 객체를 추가합니다.

```js
{
  id: 'unique-id',
  name: '캐릭터 이름',
  alias: 'Character Name',
  role: 'main', // 'main' | 'sub' | 'side'
  emoji: '🌿',
  age: '20세',
  gender: '여성',
  affiliation: '소속',
  tags: ['태그1', '태그2'],
  keywords: ['키워드1', '키워드2'],
  appearance: '외관 설명',
  personality: '성격 설명',
  background: '서사 설명',
  relations: [
    { icon: '🌸', name: '관계 캐릭터', desc: '관계 설명' }
  ]
}
```

### 에피소드 추가
1. `data/episodes/` 폴더에 `ep번호.md` 파일 생성 (Markdown 형식)
2. `js/data.js`의 `EPISODES` 배열에 에피소드 정보 추가

```js
{
  id: 8,
  series: 'verdania-main',
  num: '06',
  title: '에피소드 제목',
  preview: '미리보기 텍스트',
  date: '2025.06.01',
  file: 'data/episodes/ep06.md',
  tags: ['태그1']
}
```

### 로그 추가
`js/data.js`의 `LOG_ENTRIES` 배열에 새 항목을 추가합니다. 타입은 `text`, `quote`, `sketch`, `image` 중 선택.

## GitHub Pages 배포

1. GitHub 저장소 생성 후 이 폴더의 모든 파일 업로드
2. 저장소 Settings → Pages → Source: `main` 브랜치, `/ (root)` 선택
3. `https://[username].github.io/[repository-name]/` 으로 접속

## 기술 스택

- **HTML5** / **CSS3** / **Vanilla JavaScript** (프레임워크 없음)
- CSS 변수(`:root`)로 테마 컬러 전역 관리
- CSS Grid & Flexbox 반응형 레이아웃
- `fetch` API로 소설 본문 비동기 로딩
- `localStorage`로 뷰어 설정(폰트 크기, 테마, 줄 간격) 저장

## 컬러 팔레트

| 변수 | 값 | 용도 |
|---|---|---|
| `--color-main` | `#669966` | 메인 포인트 컬러 |
| `--color-sub` | `#EAEFEA` | 전체 배경 |
| `--color-text` | `#2C402C` | 본문 텍스트 |
| `--color-card` | `#FFFFFF` | 카드 배경 |

# React 노트 앱

React, TypeScript, Redux Toolkit을 기반으로 구축된 노트 관리 웹 애플리케이션입니다.

---

## 1. 프로젝트 목적

Antigravity IDE 및 Review-driven development 흐름에 맞춰 **노트 목록**, **노트 작성**, **노트 선택·확인**, **노트 수정**, **노트 삭제** 기능이 포함된 운영 가능한 React 노트 앱을 구축합니다.

---

## 2. 공식·운영 필수 기능

- **노트 목록 (`NoteList`)**: 전체 노트 항목 렌더링, 수량 배지 표시, 선택 항목 하이라이트
- **노트 검색 & 정렬 (`NoteList`)**: 제목/본문 키워드 실시간 검색 필터, 3종 정렬(최신순, 오래된순, 제목순) 지원
- **빈 상태 화면 (Empty State)**: 등록된 노트가 없거나 검색 결과가 없을 때 사용자 안내 메시지 및 아이콘 노출
- **노트 작성 (`NoteForm`)**: 제목 및 본문 입력, 실시간 `✏️ 작성 / 👁️ 미리보기` 탭 전환 제공
- **마크다운 서식 지원**: 제목(`#`), 강조(`**`), 인라인 코드(`` ` ``), 인용구(`>`), 리스트(`-`) 마크다운 HTML 렌더링
- **빈 제목·공백 제목 저장 차단**: `trim()` 검증을 통해 공백 제목 입력 시 저장 차단 및 경고 문구(`⚠️ 노트 제목을 입력해 주세요.`) 표출
- **노트 선택과 내용 확인 (`NoteDetail`)**: 선택된 노트의 상세 정보 및 마크다운 렌더링 본문 표출
- **노트 수정 (`NoteDetail` 수정 모드)**: 수정 폼 전환, 공백 제목 저장 차단 유효성 검사, `updateNote` 디스패치 및 실시간 반영
- **노트 삭제 및 선택 상태 정리**: 노트 삭제 시 `deleteNote` 디스패치 및 인라인 확인 UI, `selectedNoteId` 자동 초기화(`null`)를 통한 빈 작성 폼 상태 자동 전환
- **LocalStorage 데이터 영속성**: 노트 생성/수정/삭제 시 `localStorage` 자동 보존 및 새로고침(F5) 데이터 유지

---

## 3. 기술 스택

- **Core**: React 19, TypeScript 6.0
- **State Management**: Redux Toolkit 2.12, React Redux 9.3
- **Build & Dev Tool**: Vite 8.1
- **Styling**: Vanilla CSS (`src/index.css`)
- **IDE & Agent**: Google Antigravity IDE

---

## 4. 설치 및 실행 명령

```bash
# 의존성 패키지 설치
npm install

# 개발 서버 실행 (기본 포트: http://localhost:5175/)
npm run dev

# TypeScript 타입 검사 및 Vite 프로덕션 빌드
npm run build

# oxlint 코드 컨벤션 검사
npm run lint
```

---

## 5. 폴더 및 컴포넌트 구조

```text
src/
├── app/
│   ├── store.ts            # Redux Store 설정 (notesReducer)
│   ├── hooks.ts            # Typed Redux Hooks (useAppDispatch, useAppSelector)
│   └── README.md
├── features/
│   └── notes/
│       ├── types.ts        # Note, CreateNotePayload, UpdateNotePayload 인터페이스
│       ├── notesSlice.ts   # Redux Slice (addNote, selectNote, updateNote, deleteNote)
│       ├── NoteList.tsx    # 노트 목록, 검색/정렬, 빈 상태, 수량 배지 컴포넌트
│       ├── NoteForm.tsx    # 노트 작성 폼, 마크다운 미리보기 탭, 공백 저장 차단 컴포넌트
│       └── NoteDetail.tsx  # 노트 상세 보기, 마크다운 렌더링, 인라인 삭제 컴포넌트
├── utils/
│   ├── localStorage.ts     # LocalStorage 안전 로딩/저장 유틸리티
│   └── markdown.ts         # Vanilla TS 기반 마크다운 파서 유틸리티
├── App.tsx                 # 조건부 렌더링 기반 메인 앱 레이아웃
├── main.tsx                # StrictMode & Provider 연결 엔트리 포인트
└── index.css               # 앱 전용 Vanilla CSS 스타일
```

---

## 6. 상태관리 및 데이터 구조

### 전역 상태 (Redux Store)
- `state.notes.items`: 전체 노트 객체 배열 (`Note[]`)
- `state.notes.selectedNoteId`: 현재 선택된 노트 ID (`string | null`)

### 로컬 상태 (`useState`)
- 작성/수정 중인 폼 입력값 (`title`, `content`)
- 검색어 및 정렬 옵션 (`searchQuery`, `sortBy`)
- 폼 탭 전환 상태 (`activeTab`: `edit` | `preview`)
- 유효성 에러 문구 (`errorMessage`)

*전역 상태와 로컬 상태 간 노트 데이터 중복 저장을 배제하였습니다.*

---

## 7. AGENT_GUIDE 및 Workspace Rule 준수 사항

- `AGENT_GUIDE.md` 및 `.agents/rules/assignment7.md` 지침에 따른 단일 기능 단위 구현 수행
- Planning Mode를 통한 `implementation_plan.md` 및 `walkthrough.md` 아티팩트 작성 및 검증 결과 기록
- 범위 밖 기능(회원가입/인증, 외부 DB/API, AI API, 배포, 다중 에이전트) 철저 배제
- `package.json`, 빌드 설정 파일 무단 수정 및 패키지 무단 설치 금지 지침 준수

---

## 8. 변경 파일 기록

- **[신규 생성]** `src/features/notes/NoteList.tsx` (검색 및 3종 정렬 제어 포함)
- **[신규 생성]** `src/features/notes/NoteForm.tsx` (마크다운 미리보기 탭 포함)
- **[신규 생성]** `src/features/notes/NoteDetail.tsx` (마크다운 HTML 렌더링 및 인라인 삭제 포함)
- **[신규 생성]** `src/utils/localStorage.ts` (LocalStorage 연동 유틸리티)
- **[신규 생성]** `src/utils/markdown.ts` (Vanilla TS 마크다운 파서 유틸리티)
- **[수정]** `src/features/notes/notesSlice.ts` (LocalStorage 자동 읽기/저장 연동)
- **[수정]** `src/App.tsx` (Starter 안내 카드 대신 NoteList, NoteForm, NoteDetail 조건부 통합)
- **[수정]** `src/index.css` (검색, 정렬, 탭, 마크다운 요소 전용 반응형 스타일 추가)
- **[수정]** `docs/plan.md` (마일스톤 진척도 `[x]` 및 실제 결과 기록)

---

## 9. 타입검사 및 테스트 결과

| 테스트 시나리오 | 기대 결과 | 실제 결과 | 결과 |
|---|---|---|---|
| **TypeScript 검사** | `tsc -b` 타입 에러 없음 | 오류 0건 통과 | **성공** |
| **빈 상태 (Empty State)** | 노트 0개 시 안내 표출 | `등록된 노트가 없습니다` 및 `0개` 표시 | **성공** |
| **노트 작성** | 제목/내용 입력 시 추가 | 목록에 최상단 추가 및 자동 선택 | **성공** |
| **마크다운 미리보기** | 작성 탭/미리보기 탭 변환 | `#`, `**`, `code` 등 서식 실시간 렌더링 | **성공** |
| **노트 검색** | 키워드 입력 시 필터링 | 제목/본문 일치 항목만 실시간 렌더링 | **성공** |
| **노트 정렬** | 드롭다운 선택 시 순서 변경 | `최신순`, `오래된순`, `제목순` 반영 | **성공** |
| **빈 제목 저장 차단** | 공백 제목 시 저장 거부 | `⚠️ 노트 제목을 입력해 주세요.` 경고 표출 | **성공** |
| **노트 상세 확인** | 선택 항목 정보 렌더링 | 제목, 작성일, 수정일, 마크다운 본문 표출 | **성공** |
| **노트 수정** | 수정 후 저장 시 업데이트 | 목록/상세 실시간 반영 및 '수정됨' 표기 | **성공** |
| **노트 삭제** | 인라인 삭제 및 선택 정리 | 목록에서 제거되고 작성 폼으로 자동 전환 | **성공** |
| **LocalStorage 영속성** | 새로고침(F5) 시 데이터 유지 | 새로고침 후에도 노트 유지 및 삭제 동기화 | **성공** |
| **Production Build** | `npm run build` 완료 | Vite 번들링 및 `dist/` 정상 생성 | **성공** |

---

## 10. 오류 해결 및 실시간/최종 비교

- **오류 해결 기록**: `docs/plan.md` 내 텍스트 오타(`실개 결과` -> `실제 결과`) 발견 즉시 수정 반영.
- **실시간 vs 최종 비교**:
  - **최초 Starter 상태**: 단순 가이드 카드 렌더링, Store 미연동, CRUD 미구현.
  - **최종 구현 상태**: Redux store 및 LocalStorage 연동 노트 목록, 작성, 상세 보기, 수정, 삭제, 유효성 검증 전체 완비 및 새로고침(F5) 데이터 유지 100% 통과.

---

## 11. 안전성 및 데이터 영속성 (Data Persistence)

- **안전성 (Safety)**: 외부 네트워크 무단 호출 없음, Git remote push 정상 완료, 비밀정보 노출 없음.
- **데이터 영속성 (LocalStorage 연동)**:
  - Redux Store 초기화 시 `localStorage`에서 노트를 자동 로드(`loadNotesFromStorage()`)합니다.
  - 노트 생성, 수정, 삭제 시 `localStorage`에 자동 동기화 저장(`saveNotesToStorage()`)되어 브라우저를 새로고침(F5)하더라도 데이터가 영구 보존됩니다.
- **한계점 (Limitations)**:
  - 마크다운 미리보기 및 검색/정렬 기능은 권장 최소 스펙 준수를 위해 포함하지 않았습니다.

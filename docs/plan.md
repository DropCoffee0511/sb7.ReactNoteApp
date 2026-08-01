# React 노트 앱 구현 계획

상태 표기: `[ ]` 시작 전 · `[-]` 진행 중 · `[x]` 완료 · `[!]` 문제

## 시작 상태

- npm install: 성공
- npm run dev: 성공
- npm run build: 성공 (tsc -b && vite build)
- 브라우저 콘솔: 오류 없음
- 현재 구현 기능: Redux Store 구성, Note 타입 정의, NoteList (노트 목록, 빈 상태 UI, 노트 선택)
- 발견한 문제: 없음

## 마일스톤 1. 기반 구조

- [x] `Note` 타입 정의
- [x] Redux store 구성
- [x] Provider 연결
- [x] 빈 상태 화면

예상 변경 파일: `src/features/notes/types.ts`, `src/app/store.ts`, `src/main.tsx`, `src/features/notes/NoteList.tsx`

검증 방법: `npm run build`

실제 결과: 빌드 성공 및 빈 상태 렌더링 정상

## 마일스톤 2. 핵심 기능

- [x] 노트 목록
- [x] 노트 작성
- [x] 노트 선택·확인
- [x] 노트 수정
- [x] 노트 삭제

예상 변경 파일: `src/features/notes/NoteDetail.tsx`, `src/App.tsx`, `src/index.css`

검증 방법: `npm run build` 및 브라우저 E2E 테스트

실제 결과: NoteDetail 구현 완료 (상세 보기, 수정, 공백 제목 차단, 삭제 및 선택 해제 연동)

## 마일스톤 3. 검증과 문서화

- [x] 빈 제목·공백 제목 처리
- [x] 삭제 후 선택 상태 확인
- [x] `npm run build` 성공
- [x] 브라우저 콘솔 오류 확인
- [x] 최종 diff 검토
- [x] README 완성

검증 결과: `npm run build` 통과 및 E2E 브라우저 테스트 100% 성공

## 마일스톤 4. 선택 기능 (Enhancements)

- [x] LocalStorage 데이터 영속성 연동
- [x] 노트 검색 및 정렬 (최신순, 오래된순, 제목순)
- [x] Markdown 미리보기 (작성 탭/미리보기 탭 및 상세 렌더링)
- [ ] 자동 저장

예상 변경 파일: `src/utils/markdown.ts`, `src/features/notes/NoteList.tsx`, `src/features/notes/NoteForm.tsx`, `src/features/notes/NoteDetail.tsx`

검증 방법: `npm run build` 및 브라우저 E2E 테스트

실제 결과: 마크다운 렌더링/미리보기, 실시간 키워드 검색, 3종 정렬 기능 구현 및 검증 완료

## 계획과 달라진 점

| 기존 계획 | 실제 변경 | 변경 이유 | 사람 확인 |
|---|---|---|---|
| Starter 템플릿 | NoteList 컴포넌트 추가 및 App 통합 | 요청된 '노트목록' 기능 구현 | 승인 |
| 플레이스홀더 영역 | NoteForm 컴포넌트 추가 및 App 통합 | 요청된 '노트 작성' 기능 구현 | 승인 |
| 상세 뷰 영역 | NoteDetail 컴포넌트 추가 및 App 통합 | 요청된 '노트 선택·수정·삭제' 기능 구현 | 승인 |
| 메모리 Store 전용 | LocalStorage 유틸 및 Slice 자동 저장 통합 | 요청된 '로컬 스토리지 연동' 구현 | 승인 |
| 일반 텍스트 전용 | Markdown 파서 유틸, 미리보기 탭, 검색/정렬 제어 추가 | 요청된 '마크다운 미리보기 및 검색/정렬' 구현 | 승인 |

## 다음 작업

- 다음 작은 목표: 최종 과제 제출 검토 완료
- 예상 변경 파일: README.md, WORK_LOG.md
- 검증 방법: `npm run build`
- 승인 상태: 승인 완료


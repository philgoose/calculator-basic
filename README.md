# Calculator Basic

인터넷 연결 없이 사용하는 기초 계산기입니다.

## 실행

1. `index.html`, `app.js`, `styles.css`를 같은 폴더에 둡니다.
2. 브라우저에서 `index.html`을 엽니다.

## 이번 수정
- 0으로 나누기 오류 처리와 오류 후 숫자 입력 회복
- 반복 등호, 연산자 변경, 키보드, 퍼센트(현재 수 ÷ 100)
- 계산 기록 20건, 결과 복사, 기록 삭제
- 외부 폰트 제거: 오프라인 사용 가능

정밀 수치/회계용이 아닌 일반 실습용입니다. Node VM 테스트는 통과했으며 실제 브라우저 화면 검증은 별도 필요합니다.

## 2026-12-28 · 사용자 중심 개선

사칙연산·퍼센트·기록을 이용해 계산 정확도를 확인합니다.

**[사용 안내 및 직접 검수 도구 열기](guide.html)** — 단계별 시나리오, 검수 체크리스트, 검수 TXT 내려받기.

### 실제 사용 흐름
1. 숫자와 연산 입력
2. 결과 확인
3. 복사
4. 기록 지우기

### 검수할 항목
- [ ] 12+8=20
- [ ] 0 나누기 오류
- [ ] 소수점과 반복 등호

### 사용 범위
회계·정밀 수치에는 검증된 별도 도구 사용.

### UI/UX 참고 자료
- [Primer CSS](https://github.com/primer/css) — 디자인 토큰과 명확한 컨트롤 계층 참고 (MIT).
- [Tabler](https://github.com/tabler/tabler) — 반응형 대시보드·카드·상태 표시 패턴 참고.
- [W3C WCAG 2.2: Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible), [Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) — 키보드 초점과 조작 대상 크기 참고.

위 자료의 설계 원칙만 참고하여 자체 코드를 작성했으며 원본 UI·이미지·라이브러리 코드의 복제나 새로운 외부 의존성 추가는 하지 않았습니다.


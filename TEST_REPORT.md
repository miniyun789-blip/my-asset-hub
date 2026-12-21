# v0.10.0 · 20261221-01 · 2026-12-21 KST

대상: main d00add7 기반 feature/v0.10.0-automation. 합성 자산으로 검증. 운영 배포 없음.

| 검사 | PASS | FAIL | 확인 범위 |
|---|---:|---:|---|
| npm test | 97 | 0 | Worker 17, SW 4, v07 29, v08 12, beta2 13, v09 15, v010 7 |
| npm run test:browser | 17 | 0 | 기존 모바일 2개 시나리오, browser-beta2 14건, 실제 PWA 1개 시나리오 |
| npm run test:live | 7 | 0 | USD/KRW, 삼성전자, 에코프로비엠, AAPL, SPY, 국내 ETF 069500, KRW-BTC |

- PASS: npm run check, git diff --check. 버전, 빌드, 로컬 Worker health 일치. 종목 검색은 저장소 목록 기준. 네트워크 실호출은 위 7건에 한정하며 최신 상장 목록 전체나 시세의 실시간성을 보증하지 않습니다.
- PASS: KST 2월 28·29일, 4월 30일 지급 및 납입 순서·중복 방지. 현금/유동 은행 잔액과 고정자산, 원/비율 최소 현금, 납입 보호, 수수료, 부분체결, 날짜가 지난 계획 차단.
- PASS: Chromium 390×844 터치 이동, 취소/확인/재실행, JSON·Excel 복원, 2억 원 근처 40만 원 변동 및 과거 0원 보존, 월 투자 자동 계산, 시세 응답 중 실제 체결 입력 유지, 가로 넘침 없음.
- PASS: localhost에서 서비스 워커 등록 및 제어, 오프라인 재실행과 Excel 라이브러리 로드, 설정 저장. 업데이트 메시지 처리는 모의 SW 검사로 확인.
- NOT TESTED: 실기기 Android/iPhone 설치, 운영 HTTPS에서 버전 간 전환, 결제·상업용 데이터 사용 권한. 과거 HTML 전용 단독 스크립트(data.cjs/ui.cjs)는 현행 테스트 명령에 포함되지 않습니다.
- LIMITATION: 기기별 저장, 앱을 닫은 동안 자동 거래·백그라운드 기록 없음. 출시 전 실기기에서 기존 데이터 백업 후 동일 출처 업데이트를 점검하세요.

# v0.9.0 검증 · 2026-11-06 KST

- `npm run check`: PASS
- `npm test`: **86 PASS / 0 FAIL** (Worker 17 + v07 29 + v08 12 + beta2 13 + v09 15).
- v09의 1개 테스트는 고정 seed로 100개 포트폴리오를 월 투자/전체 조정 양쪽에서 검사합니다. 이를 별도 200 PASS로 부풀리지 않았습니다.
- 기존 테스트는 유지하고, 의도적으로 제거한 STEP2·제외목록에 대한 DOM assertion만 새 UX에 맞췄습니다.
- 추가 검증: 그룹 목표만 사용, 낮은 수익률 우선, 초과 그룹 손실종목 미매수, 현금/은행 합계, 유동/고정 재원과 reserve, 주식 정수/코인 소수점, 예산, 결정성, 수량 유지, 고정 초과 경고, 같은 그룹 내부이동 오인 방지, 대체/건너뛰기, 자동 undo 후 재실행 방지, 공통 실제체결·수수료, 원본 백업, 안전그룹 증권 매도로 다른 그룹 재원 확보.

## 브라우저 수동 확인 (Chromium, 테스트 데이터)

PASS: 현금 2,000,000 입력 콤마, 그룹 목표 40/20/40 합계 검증, 단계 없는 화면, 종목별 목표 없는 월 투자, 테스트 삼성전자 검색/현재가 채움, 7주 추천 후 3주 부분체결+100원 수수료 반영, 총자산 2,100,000 → 2,099,900, 현금 1,699,900, reload 뒤 단일 거래 이력 보존.
추천/체결 테스트는 정적 preview 전용 API fixture입니다. 외부 실시간 시세 PASS로 간주하지 않습니다. fixture는 production 소스에 포함하지 않았습니다.

## NOT TESTED / LIMITATION

- 390px 실제 viewport 및 모바일 touch drag 재검증, Android/iPhone 실제 설치.
- 기존 `npm run test:browser` 전체 자동 실행. 제거된 UI 관련 스크립트는 갱신했지만 실행 PASS를 주장하지 않습니다.
- 외부 시장 API 실제 호출. 기존 Worker 검색/시세 로직은 변경하지 않았습니다.
- Cloudflare 운영 배포, 운영 `/api/health` 및 설치된 PWA build 일치.
- 기존 사용자 기기에서 보고한 은행 누락의 정확한 원인은 개인 저장 데이터를 받지 않아 재현하지 못했습니다. 새 화면은 모든 자산 합계를 함께 표시하고 계산/추천이 같은 items를 사용합니다.
- 추천은 전역 최적화가 아닙니다. 그룹별 부족금액 배분, 수익률 순위, 정수 수량 때문에 목표 오차와 잔여 현금이 발생할 수 있습니다.
- 그룹 건너뛰기와 수량 유지는 현재 계획용 메모리 설정이며 장기 목표를 변경하지 않습니다.

## 이전 버전 기록 (아래 결과는 현재 버전 PASS 수에 합산하지 않음)

# My Asset Hub 검증 기록

## v0.8.1 UX 보완 검토 · build 20260928-prod-02

이번 변경은 v0.8.0의 계산/체결 엔진을 유지하고 UI와 목표비중 자동 재배분 흐름을 보완한 사용자 테스트 빌드다.

- 현금·은행 자산: 단일 목록 구조로 변경, 기존 risk/liquidity 데이터는 그대로 유지.
- 월 투자: 목표 포트폴리오 완성 여부를 선검증하고 유동자산/최소현금/실사용 가능금액을 먼저 표시. 결과는 실제 매수 종목만 우선 표시.
- 전체 리밸런싱: 수량 유지 시 같은 그룹의 나머지 목표를 기존 비율로 자동 재배분. 고정자산 목표 입력 제거.
- app/portfolio/cashflow/service-worker 및 변경된 테스트 파일 JavaScript syntax 검증 PASS.
- package/app/Worker/manifest/footer/service-worker version/build = `0.8.1 / 20260928-prod-02` 일치 확인.

v0.8.0-beta.2의 93개 자동/브라우저/실시세 검증 결과는 아래에 보존한다. v0.8.1 변경분의 실제 Android/iPhone 손가락 조작과 배포 후 Worker/PWA 동시 일치는 사용자 테스트에서 최종 확인한다.

## v0.8.0-beta.2 독립 검증

Build: `20260928-beta-02`

대상 브랜치: `feature/v0.8.0-asset-flow-rebalance`. 검증 시작 및 push 전 원격 HEAD는 `1a8b6e3d8ad3f7b08eb275aa7fa585f12cba477f`. main 기준은 `985c32104e24325ac99851ec562286e3dba48bcd`이며 병합·운영 배포는 수행하지 않았다.

## 최종 결과

| 검사 | PASS | FAIL | 범위 |
|---|---:|---:|---|
| Worker/API/metadata | 17 | 0 | 실제 제공된 종목 카탈로그 검색, 모의 시세 검증, health/version/build, CORS |
| 기존 v0.7 회귀 | 29 | 0 | 평단, 목표, 실행, 부분체결, 수수료, migration, 위험군 이름, Excel, undo |
| 기존 v0.8 회귀 | 12 | 0 | 현재 잔액, 유동/고정, 월급/정기납입, 중복 방지, popup, undo, 수량 유지 |
| 추가 beta.2 단위/DOM | 13 | 0 | 유동 재원, 실제 차감 순서, 수수료·최소현금, Excel 복원, KRW 평단, Worker 분리 |
| 기존 Chromium 모바일 시나리오 | 2 | 0 | 검색·시세 fixture, Excel 왕복, 체결·undo·저장, 은행 편집 |
| 독립 Chromium 모바일 시나리오 | 13 | 0 | 아래 실제 터치·자금흐름·파일 복원 검사 |
| 외부 시세/환율 실제 호출 | 7 | 0 | USD/KRW, 삼성전자, KOSDAQ, AAPL, 국내/미국 ETF, KRW-BTC |
| **합계** | **93** | **0** | 테스트 케이스/시나리오 수; 개별 assertion 수와 다름 |

- `npm run check`: PASS.
- `npm test`: 71 PASS / 0 FAIL.
- `npm run test:browser`: 15 PASS / 0 FAIL.
- `npm run test:live`: 7 PASS / 0 FAIL. 2026-09-27 UTC 외부 응답 원본은 `test-evidence/beta2/live-results.json`. 현재가라는 명칭은 제공처의 최근 시세이며 응답의 `asOf` 기준 시각을 보존한다.
- 로그: `test-evidence/beta2/unit.txt`, `browser.txt`, `check.txt`.

## 모바일 390 × 844 검증

새 `browser-beta2.cjs`는 CDP의 **실제 touchStart/touchMove/touchEnd 이벤트**를 사용한다. `moveAsset()`을 직접 호출하거나 `elementFromPoint()`를 바꾸지 않는다. 이동 시 화면 스크롤로 목적지를 노출하고 실제 브라우저 hit test와 pointer capture를 거친다.

- 삼성전자·AAPL·QQQ·KRW-BTC·은행·cash: 교차 위험군 이동 popup, 취소 시 전체 state 동일, 승인 시 stable risk 변경, dashboard 비중·계산 입력 갱신, reload 유지 PASS.
- 투자자산 같은 그룹 정렬: displayOrder 변경 및 reload 유지, allocations 불변 PASS.
- 현금/은행 같은 그룹 정렬 및 목표비중 불변 PASS.
- 전체 리밸런싱: legacy 월 투자 선택지 없음, 수량 유지 checkbox, 목표비중 입력 너비 80px 이상, QQQ 5주 유지, 부분체결·수수료·undo PASS.
- 월 투자: 기존 투자자산 매도 없음, 현금부터 은행 잔액 사용, 고정은행 유지, undo PASS.
- 설정의 월급 및 적금 편집, 자동 반영 popup, undo, 다시 실행 후 월별 중복 반영 없음 PASS.
- JSON 실제 다운로드·가져오기·reload, cash 수정 실시간 콤마 및 숫자 저장 PASS.
- JavaScript page error 없음, 문서 가로 overflow 없음 PASS.

## 재현한 오류와 최소 수정

1. `moveAsset()`이 stocks를 찾지 못함 → 통합 자산 ID 조회로 변경.
2. 같은 그룹 정렬이 목표비중을 덮어씀 → 정렬에서는 순서만 변경. 교차 이동은 이전·이후 그룹에만 목표 재분배.
3. 전체 리밸런싱에 legacy 월 투자 옵션 노출 → 제거하고 `mode='rebalance'`로 고정. 엔진은 공통 사용.
4. 유동 은행이 재원에서 제외됨 → 공통 유동 잔액/차감 함수를 계획·체결에 사용. 실제 사용은 `funding`에 기록.
5. 테스트 설정의 Worker 이름이 운영과 같음 → `my-asset-hub-v08-test`로 분리.
6. 새 기기 Excel의 custom risk ID 오류, 구버전 적금 평가액 축소, Excel 목표금액 수정 무시 → 가져오는 백업의 context/legacy 잔액을 사용.
7. 소수점 원화 평단을 숫자 문자열에서 지우며 자릿수가 늘어남 → 원화 표시 반올림, 수정하지 않은 내부 평단 보존.
8. 현금 prompt가 실시간 콤마를 지원하지 않음 → 기존 편집 dialog 재사용.
9. 모바일 수량 유지 행의 목표 입력칸이 24px로 좁아짐 → 해당 grid 위치만 명시.

## 최종 투자 재원 정책

`cash.amount + liquid 은행 balance`에서 최소 현금을 남긴다. 월 투자는 입력 예산과 이 가용 잔액 중 작은 금액만 사용한다. 차감은 cash → liquid 자산 displayOrder → 같은 순서이면 stable ID 순이다. fixed 자산은 차감하지 않는다. 매도 순유입은 cash로 들어간다. 실제 체결 가격과 수수료를 다시 검증하며 실패하면 원본을 변경하지 않는다. 외부 가격이 동일하고 수수료가 0이면 투자 전후 총자산은 보존된다.

## NOT TESTED

- 실제 Android/iPhone 기기의 홈 화면 설치, 손가락 조작 및 OS별 standalone 동작.
- 배포된 테스트/production Worker의 `/api/health`와 설치된 PWA의 동시 일치. 이번 작업에서는 배포하지 않았다. 로컬 Worker 핸들러의 health 응답과 app/manifest/package/footer/SW cache 일치는 테스트했다.
- 이번 범위의 서비스 워커 오프라인 설치·업데이트 전환. 이번 변경은 cache 버전 갱신이며 네트워크/캐시 동작 로직은 그대로 유지했다.

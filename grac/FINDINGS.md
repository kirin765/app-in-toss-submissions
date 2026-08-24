# GRAC OpenAPI 조회 실측 결과 (2026-08-24)

스킬: `grac-openapi` (공식 Game OpenAPI `GameSearchSvc.asmx/game`)

## 대상
앱인토스 제출 6종 (gitHub kirin765): bee, Hold-seconds, Mini-Golf, spin-clock, Spin-Dodge, water-check

## 검색 내역 (모든 조건 tcount=0)

| 게임 | gametitle 시도 | entname 시도 |
|---|---|---|
| bee | 비 슈터 / Bee Shooter / bee / 슈터 | happylife2080 (2025-12-01~2026-08-24) |
| Hold seconds | 홀드 잇 / Hold It / hold / 홀드 | happylife2080 |
| Mini Golf | 미니 골프 / Mini Golf / golf / 골프 | happylife2080 |
| spin clock | 스핀 클락 / Spin Clock / 스핀 / clock | happylife2080 |
| water check | 퍼펙트 포어 / Perfect Pour / 퍼펙트 / pour | happylife2080 |
| Spin Dodge | 스핀 닷지 / Spin Dodge / 닷지 / dodge | happylife2080 |

## 대조 검색 (결정적)

| 검색어 | tcount | 해석 |
|---|---|---|
| 브롤스타즈 (Brawl Stars) | 0 | 모바일 대작이자 Google 자체등급분류 대상 → **API가 자체등급분류 기록을 포함하지 않음**을 입증 |
| 로블록스 (Roblox) | 0 | 동일 — 오픈마켓 자체등급분류 대상이지만 API 0건 |
| happylife2080 (날짜 제한 없음) | 0 | 동일 |

## 결론

1. **6종 모두 정식 등급분류결정(심의) 기록 없음** — 증명서 PDF 경로 대상 아님. (기대된 결과)
2. **Google Play 자체등급분류 기록은 이 OpenAPI에 없음** — 자체등급분류는 GRAC 사이트의
   '자체등급분류 게임물 조회'(SelfRateGameStatistics.aspx) 별도 DB. 앱인토스 콘솔 게임
   등급분류 단계에서 자동 대조되므로 그 시점에 조회 입력.
3. **신규 확인**: 5종(Play 출시)의 Play 개발자명 = `happylife2080` (동일 개발자).
   자체등급분류 등록자명 후보 = `happylife2080`. 이용등급 = 전체이용가 (Play 노출 확인).
4. Spin Dodge: Play 미출시 → 자체등급분류 기록 없음. 정식심의(개인 45,000원) 또는 Play 출시 후 경로.

## 산출물
- `summary.json` — 게임별 gametitle 검색 결과 (tcount/item)
- `devnames.json` — Play 개발자명 추출 결과
- `ent__*.json` / `ctl-*.json` — 엔트·대조 검색 원본
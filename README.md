# App In Toss Submissions — 5 Unity Games (kirin765)

앱인토스(App in Toss) SDK 3 제출 키트 — Unity 게임 5종 (WebGL 기반 .ait 번들).

| appName | 한글명 | .ait | GRAC 등급분류번호 | 상태 |
|---|---|---|---|---|
| `bee-shooter` | 비 슈터 | ✓ | GOOG-SG-260205-0233 | 등록 완료 |
| `hold-seconds` | 홀드 잇 | ✓ | GOOG-SG-251231-0500 | 등록 완료 |
| `mini-golf-putt` | 미니 골프 | ✓ | GOOG-SG-260116-0126 | 등록 완료 (mini-golf 선점 → 변경) |
| `spin-clock` | 스핀 클락 | ✓ | GOOG-SG-260107-0546 | 등록 완료 |
| `water-check` | 퍼펙트 포어 | ✓ | GOOG-SG-260124-0254 | 등록 완료 |

> Spin Dodge(`spin-dodge`)는 Play 미출시·GRAC 기록 없음으로 제출 보류 — 정식 심의 후 추가 예정.

## 구성

- `apps/<appName>/` — 제출 키트: `.ait` 번들 · 스토어 자산(icon/thumbnail/screenshots) · `form-data.md`(콘솔 입력값) · `manifest.json`
- `grac/` — GRAC 조회 실측(`FINDINGS.md`) + 자체등급분류 확정 기록(`selfrate-records.json`)
- `configs/` — 앱별 `apps-in-toss.config.ts` (SDK 3)

## 배포 (콘솔)

1. 앱 등록(appName 불변·위 표와 정확 일치) 후:
   ```bash
   cd packager  # 로컬 ~/ait-toss-submit/packager
   npx ait token add                 # 콘솔 '키'에서 발급
   npx ait deploy -m "<메모>"        # 각 앱 디렉터리에서
   ```
2. 테스트: `intoss-private://<appName>?_deploymentId=…` (토스 앱에서 QR/링크)
3. 앱 정보(부제·설명·카테고리·사용 연령 = 전체이용가·게임 등급분류 기재) → 검토 요청 → 출시

## 유의

- appName 등록 후 변경 불가 — 번들 appName = 콘솔 appName = 딥링크 `intoss://<appName>`
- 5종 모두 자체등급분류(구글, GOOG-SG) / 이용등급 전체이용가 / 등록자명 `happylife2080`
- 스크린샷 2종(hold-seconds·water-check)은 합성 프리뷰 — 검토 전 실캡처 교체 권장

*2026-08-24 · Apps in Toss SDK 3*
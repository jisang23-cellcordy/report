# report.cellcordy.com — OTC 주간 리포트

셀코디 **OTC 주간 마켓 인텔리전스 리포트** 정적 사이트입니다.
GitHub(`cellcordy/report`) → Vercel 자동 배포 → `report.cellcordy.com` 서비스.

## 구성 파일
```
otc-report.html      리포트 렌더러 (루트에서 자동 표시 — vercel.json 리라이트)
otc-report-data.js   리포트 데이터 (window.OTC_REPORT = { META, CATEGORIES })
vercel.json          "/" → "/otc-report.html" 리라이트 (루트 접속 시 리포트 표시)
README.md            이 문서
```
외부 의존성은 폰트 CDN(Google Fonts, Pretendard)뿐. 이미지·기타 자산 없음.

## 🔁 주간 갱신 (가장 중요)
리포트 내용은 **`otc-report-data.js` 한 파일만** 교체하면 됩니다.

1. `otc-report-data.js` 수정
   - `META.issueId`, `META.week` (발행호·주차) 갱신
   - `CATEGORIES[]` 내 시그널/성분/제품 데이터 갱신
2. 커밋 & 푸시 → **Vercel이 자동 재배포** (수 초~수 분)
3. `https://report.cellcordy.com` 새로고침으로 확인

> 스키마: `change.dir` = `up`(인상)|`down`(인하)|`flat`(동결),
> `stock.level` = `good`|`normal`|`low`|`caution`, `store` = 최저가구매처.

## ⚠️ 팜셀매니저 챗봇 데이터는 별개
팜셀매니저 앱의 AI 챗봇도 같은 형식의 `otc-report-data.js`(→ `window.OTC_REPORT`)를 쓰지만,
그건 **앱(exe)에 번들된 별도 사본**입니다. 이 저장소를 갱신해도 챗봇에는 반영되지 않으며,
챗봇 갱신은 팜셀매니저 쪽 `otc-report-data.js` 교체 + exe 재빌드가 필요합니다.

## 임베드 (팜셀매니저)
팜셀매니저 `settings.js`의 `_renderMap['otc-report']`에서
`<iframe src="https://report.cellcordy.com">` 로 이 사이트를 본문에 임베드합니다.
- Vercel은 기본적으로 `X-Frame-Options`/`frame-ancestors` 프레임 차단을 걸지 않으므로 iframe 임베드가 동작합니다.

## 배포 메모
- GitHub 레포: `cellcordy/report`
- Vercel: New Project → 이 레포 연결 → Deploy (자동)
- 커스텀 도메인: Vercel 프로젝트에 `report.cellcordy.com` 추가 후,
  Cafe24 DNS에 CNAME `report` → `cname.vercel-dns.com` (Vercel 안내값) 설정.

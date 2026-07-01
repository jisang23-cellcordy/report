/* ============================================================================
 * otc-report-data.js  —  OTC 주간 리포트 데이터 (셀코디 큐레이션)
 * ============================================================================
 * otc-report.html(리포트 렌더)와 챗봇(pharmcell-chatbot.js)이 공유한다.
 * 주간 갱신 시 이 파일 하나만 교체하면 리포트·챗봇 양쪽에 반영된다.
 *   window.OTC_REPORT = { META, CATEGORIES }
 * 데이터는 "주간 참고 기준"(META.issueId). 가격DB(products_sku_test)와 무관.
 * ========================================================================== */
(function () {
  'use strict';

const META = {
  issueId: "ISSUE 2026.W24",
  week: "2026 · 6월 2주차",
  meta: "발행: 팜셀매니저 인텔리전스팀",
  programSub: "Weekly OTC Market Intelligence"
};

/* ============================================================
   카테고리별 리포트 — 탭에 그대로 반영됨
   ------------------------------------------------------------
   change.dir : 'up'(인상) | 'down'(인하) | 'flat'(동결)
   stock.level: 'good'(원활) | 'normal'(보통) | 'low'(부족) | 'caution'(품절주의)
   store      : 최저가구매처
   ============================================================ */
const CATEGORIES = [
  /* ===== 해열진통제 ===== */
  {
    id:"analgesic", tab:"해열진통제",
    summaryTitle:"해열진통제 군 집중 분석",
    group:{icon:"💊", name:"해열진통", tag:"NSAIDs 계열 및 단일제"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"아세트아미노펜 계열 원료가 인상",
       html:"원료가 인상 여파로 일부 중소 제약사 제품이 <span class='em'>▲ 3~5% 기습 인상</span>되었습니다. 매입 단가 반영 여부를 점검하세요."},
      {type:"stock", kind:"품절 · 물류", title:"탁센(나프록센) 품절 일부 해소",
       html:"도매상 품절 현상이 일부 해소됐으나 <strong>대형 직거래처 위주 우선 공급</strong> 중입니다. 온라인몰 주문 시 수량 제한을 확인하세요."}
    ],
    ingredients:[
      {no:"①", name:"아세트아미노펜", en:"Acetaminophen",
       feature:"위장 장애가 적어 기본 상비약 수요가 가장 높음. 최근 서방정(650mg)의 공급 불안정이 간헐적으로 발생.",
       products:[
        {dose:"AAP 500mg", name:"타이레놀정", maker:"한국존슨앤드존슨", form:"정제 / 10T", supply:2100, change:{dir:"flat",amount:0}, store:"백제약품", stock:{level:"good",text:"원활"}, note:"안정적 공급 중"},
        {dose:"AAP 500mg", name:"타세놀정", maker:"삼진제약", form:"정제 / 10T", supply:1600, change:{dir:"up",amount:50}, store:"한미몰", stock:{level:"normal",text:"보통"}, note:"원료가 인상으로 공급가 반영"},
        {dose:"AAP 650mg 서방정", name:"타이레놀 8시간 이알서방정", maker:"한국존슨앤드존슨", form:"서방정 / 6T", supply:2000, change:{dir:"flat",amount:0}, store:"지오영", stock:{level:"caution",text:"품절 주의"}, note:"약국당 5박스 제한 배송"},
        {dose:"AAP 650mg 서방정", name:"써스펜 8시간 이알서방정", maker:"한미약품", form:"서방정 / 6T", supply:1750, change:{dir:"flat",amount:0}, store:"한미몰", stock:{level:"good",text:"원활"}, note:"타이레놀 대체품으로 주문 급증"}
       ]},
      {no:"②", name:"이부프로펜", en:"Ibuprofen",
       feature:"소염진통 효과 겸비. 빠른 흡수를 돕는 연질캡슐 제형이 시장을 주도함.",
       products:[
        {dose:"Ibu 400mg", name:"이지엔6 애니", maker:"대웅제약", form:"연질캡슐 / 10C", supply:2200, change:{dir:"flat",amount:0}, store:"대웅더샵", stock:{level:"good",text:"원활"}, note:"주말 직거래 프로모션 예정"},
        {dose:"Ibu 400mg", name:"애드빌 리퀴겔", maker:"화이자", form:"연질캡슐 / 10C", supply:3100, change:{dir:"flat",amount:0}, store:"유한양행", stock:{level:"low",text:"부족"}, note:"수입 물량 통관 지연으로 소량 입고"},
        {dose:"Ibu 200mg 소아용", name:"부루펜시럽", maker:"삼일제약", form:"시럽제 / 90ml", supply:3800, change:{dir:"down",amount:100}, store:"도매몰 공통", stock:{level:"good",text:"원활"}, note:"비시즌 진입으로 단가 소폭 인하"}
       ]},
      {no:"③", name:"덱시부프로펜", en:"Dexibuprofen",
       feature:"이부프로펜의 활성 성분만 추출해 위장 부작용을 줄임. 치통·생리통 타깃 마케팅 활발.",
       products:[
        {dose:"Dex 300mg", name:"이지엔6 프로", maker:"대웅제약", form:"연질캡슐 / 10C", supply:2300, change:{dir:"flat",amount:0}, store:"대웅더샵", stock:{level:"good",text:"원활"}, note:""},
        {dose:"Dex 300mg", name:"덱스피드", maker:"제일약품", form:"연질캡슐 / 10C", supply:1800, change:{dir:"flat",amount:0}, store:"지오영", stock:{level:"normal",text:"보통"}, note:""}
       ]},
      {no:"④", name:"나프록센", en:"Naproxen",
       feature:"반감기가 길어 통증 지속 시간이 김(편두통·관절염·심한 생리통). 최근 약국가에서 가장 피드백이 빠른 성분.",
       products:[
        {dose:"Nap 250mg", name:"탁센 연질캡슐", maker:"녹십자", form:"연질캡슐 / 10C", supply:1900, change:{dir:"flat",amount:0}, store:"녹십자 직거래", stock:{level:"normal",text:"일시 품절 해소"}, note:"도매몰 순차 입고 중"},
        {dose:"Nap 250mg", name:"아나프록스정", maker:"종근당", form:"정제 / 10T", supply:1300, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:"탁센 품절 시 대체 조제 및 판매 권장"}
       ]}
    ],
    strategy:[
      {pill:"확보 우선", title:"아세트아미노펜 이알서방정(650mg) 확보",
       html:"타이레놀 이알정의 <strong>제한 배송</strong>이 공급처별로 시작됐습니다. 처방조제용·일반 매대 재고가 부족할 경우 동일 성분인 <strong>써스펜 이알(한미)</strong>·<strong>세토펜 이알(삼아)</strong>로 빠르게 전환해 매대 공백을 막으세요."},
      {pill:"재고 알림", title:"나프록센 계열 역매칭",
       html:"녹십자 탁센 공급이 이번 주 목요일부터 재개됐습니다. 도매상마다 할당량이 다르니 자주 쓰는 도매몰의 <strong>'알림 신청'</strong>을 켜두고 입고 즉시 <strong>2~3달치 미니멈 재고</strong>를 확보하세요."}
    ]
  },

  /* ===== 감기약 ===== */
  {
    id:"cold", tab:"감기약",
    summaryTitle:"감기약 군 집중 분석",
    group:{icon:"🤧", name:"감기약", tag:"종합 · 증상별 OTC"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"종합감기약 성수기 마감 단가 안정",
       html:"환절기 수요 둔화로 일부 종합감기약 공급가가 <span class='em'>소폭 인하</span>되었습니다. 회전 빠른 라인 위주로 묶음 매입을 검토하세요."},
      {type:"stock", kind:"품절 · 물류", title:"비강 스프레이 일부 품절",
       html:"코감기·비염 겸용 제품에 수요가 몰려 <strong>일부 품절</strong>입니다. 경구 항히스타민제로 대체 매대를 확보하세요."}
    ],
    ingredients:[
      {no:"①", name:"종합감기약", en:"Multi-symptom",
       feature:"발열·콧물·기침을 한 번에 잡는 상비 수요 1위. 액제와 정제 회전율이 가장 높음.",
       products:[
        {dose:"내복액", name:"판콜에이 내복액", maker:"동화약품", form:"액제 / 30ml×3", supply:1100, change:{dir:"flat",amount:0}, store:"백제약품", stock:{level:"good",text:"원활"}, note:"상비약 회전율 최상위"},
        {dose:"정제", name:"판피린티정", maker:"동아제약", form:"정제 / 3T", supply:900, change:{dir:"down",amount:50}, store:"지오영", stock:{level:"good",text:"원활"}, note:"성수기 마감 단가 인하"}
       ]},
      {no:"②", name:"코감기 · 비염", en:"Nasal",
       feature:"콧물·코막힘·재채기 타깃. 항히스타민제와 비충혈제거제 조합이 핵심.",
       products:[
        {dose:"캡슐", name:"코메키나캡슐", maker:"코오롱제약", form:"캡슐 / 20C", supply:3200, change:{dir:"flat",amount:0}, store:"한미몰", stock:{level:"normal",text:"보통"}, note:""},
        {dose:"점비액", name:"오트리빈 멘톨", maker:"GSK", form:"점비액 / 10ml", supply:4100, change:{dir:"up",amount:200}, store:"유한양행", stock:{level:"low",text:"부족"}, note:"수요 집중으로 입고 지연"}
       ]},
      {no:"③", name:"기침 · 가래", en:"Antitussive",
       feature:"마른기침과 가래(거담)를 분리 대응. 시럽·정제 라인 병행 보유 권장.",
       products:[
        {dose:"시럽", name:"코푸시럽에스", maker:"유한양행", form:"시럽 / 100ml", supply:2800, change:{dir:"flat",amount:0}, store:"유한양행", stock:{level:"good",text:"원활"}, note:""},
        {dose:"정제", name:"뮤코펙트정", maker:"사노피", form:"정제 / 20T", supply:2400, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:""}
       ]},
      {no:"④", name:"인후염", en:"Throat",
       feature:"인후통·목감기 초기 대응. 트로키 제형 단가 안정적.",
       products:[
        {dose:"트로키", name:"스트렙실 트로키", maker:"옥시레킷벤키저", form:"트로키 / 16T", supply:3600, change:{dir:"flat",amount:0}, store:"도매몰 공통", stock:{level:"good",text:"원활"}, note:""}
       ]}
    ],
    strategy:[
      {pill:"확보 우선", title:"코감기·비염 대체 라인 확보",
       html:"비강 스프레이 품절이 이어지고 있습니다. <strong>경구 항히스타민제·종합 코감기약</strong>으로 매대 공백을 막고, 점비액 입고 알림을 켜두세요."},
      {pill:"회전 관리", title:"종합감기약 단가 인하 시즌 활용",
       html:"환절기 마감으로 단가가 내려간 지금, <strong>회전율 높은 액제·정제</strong>를 묶음 매입해 매대 마진을 확보하세요."}
    ]
  },

  /* ===== 소화제 ===== */
  {
    id:"digestive", tab:"소화제",
    summaryTitle:"소화제 군 집중 분석",
    group:{icon:"🍽️", name:"소화제", tag:"제산 · 효소 · 정장"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"제산제 원료 안정",
       html:"제산제·효소제 원료가 안정세로 <strong>공급가 동결</strong> 품목이 많습니다. 단가 변동 부담이 낮은 시기입니다."},
      {type:"stock", kind:"품절 · 물류", title:"냉장 유산균 입고 지연",
       html:"<span class='em'>냉장 유통 프로바이오틱스</span> 일부 제품의 입고가 지연되고 있습니다. 상온 보관형 대체 라인을 점검하세요."}
    ],
    ingredients:[
      {no:"①", name:"제산제", en:"Antacid",
       feature:"속쓰림·위산과다에 즉효. 현탁액과 정제 제형 병행 수요.",
       products:[
        {dose:"현탁액", name:"겔포스엠 현탁액", maker:"보령", form:"현탁액 / 15ml×10", supply:3400, change:{dir:"flat",amount:0}, store:"백제약품", stock:{level:"good",text:"원활"}, note:""},
        {dose:"정제", name:"개비스콘 더블액션", maker:"옵타파마", form:"정제 / 24T", supply:5200, change:{dir:"flat",amount:0}, store:"지오영", stock:{level:"normal",text:"보통"}, note:""}
       ]},
      {no:"②", name:"소화효소제", en:"Enzyme",
       feature:"과식·소화불량 대응. 식후 상비 수요 꾸준.",
       products:[
        {dose:"정제", name:"훼스탈플러스정", maker:"한독", form:"정제 / 40T", supply:2900, change:{dir:"flat",amount:0}, store:"한미몰", stock:{level:"good",text:"원활"}, note:""},
        {dose:"정제", name:"베아제정", maker:"대웅제약", form:"정제 / 30T", supply:2600, change:{dir:"down",amount:100}, store:"대웅더샵", stock:{level:"good",text:"원활"}, note:"직거래 프로모션 단가"}
       ]},
      {no:"③", name:"정장제 · 유산균", en:"Probiotics",
       feature:"장 기능 개선과 설사/변비 균형. 냉장·상온 유통 구분 필요.",
       products:[
        {dose:"산제", name:"미야리산U", maker:"일동제약", form:"산제 / 90포", supply:8500, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"normal",text:"보통"}, note:""},
        {dose:"캡슐", name:"비오비타", maker:"일동제약", form:"캡슐 / 40C", supply:4300, change:{dir:"flat",amount:0}, store:"도매몰 공통", stock:{level:"low",text:"부족"}, note:"냉장 유통 입고 지연"}
       ]},
      {no:"④", name:"지사제", en:"Antidiarrheal",
       feature:"급성 설사 대응. 현탁액 회전율 안정적.",
       products:[
        {dose:"현탁액", name:"스멕타 현탁액", maker:"대웅제약", form:"현탁액 / 15g×10", supply:4800, change:{dir:"flat",amount:0}, store:"대웅더샵", stock:{level:"good",text:"원활"}, note:""}
       ]},
      {no:"⑤", name:"액상소화제", en:"Liquid",
       feature:"과식·체함에 즉효인 생약·탄산 소화액. 카운터 즉시구매 회전율이 가장 높은 라인.",
       products:[
        {dose:"액제", name:"까스활명수큐액", maker:"동화약품", form:"액제 / 75ml", supply:480, change:{dir:"flat",amount:0}, store:"백제약품", stock:{level:"good",text:"원활"}, note:"상비 회전율 최상위"},
        {dose:"액제", name:"베나치오에프액", maker:"동아제약", form:"액제 / 75ml", supply:430, change:{dir:"down",amount:20}, store:"지오영", stock:{level:"good",text:"원활"}, note:"프로모션 단가"},
        {dose:"액제", name:"속청액", maker:"동아제약", form:"액제 / 100ml", supply:600, change:{dir:"flat",amount:0}, store:"한미몰", stock:{level:"normal",text:"보통"}, note:"탄산 소화액"}
       ]}
    ],
    strategy:[
      {pill:"확보 우선", title:"상온 보관형 유산균 라인 확보",
       html:"냉장 유산균 입고가 지연되는 동안 <strong>상온 보관형 정장제</strong>로 공백을 메우고, 냉장 제품은 입고 알림을 활용하세요."},
      {pill:"회전 관리", title:"식후 소화불량 효소제 묶음 매입",
       html:"단가 동결 시기를 활용해 <strong>회전 좋은 효소제·제산제</strong>를 묶음으로 확보해 두면 매대 운영이 안정적입니다."}
    ]
  },

  /* ===== 영양제 ===== */
  {
    id:"supplement", tab:"영양제",
    summaryTitle:"영양제 군 집중 분석",
    group:{icon:"💪", name:"영양제", tag:"비타민 · 미네랄 · 기능성"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"수입 원료 환율 영향",
       html:"환율 상승으로 일부 종합비타민·고함량 제품이 <span class='em'>▲ 인상</span>되었습니다. 추가 인상 전 선매입을 검토하세요."},
      {type:"stock", kind:"수요 · 회전", title:"마그네슘 단일제 회전 가속",
       html:"눈떨림·근육경련 관련 수요로 <strong>마그네슘 단일제</strong> 회전이 빨라지고 있습니다. 진열 비중을 늘려두세요."}
    ],
    ingredients:[
      {no:"①", name:"비타민 B군", en:"Vitamin B",
       feature:"피로회복·신경통 타깃. 약국 매출의 핵심 마진 라인.",
       products:[
        {dose:"고함량", name:"임팩타민정", maker:"대웅제약", form:"정제 / 60T", supply:12000, change:{dir:"flat",amount:0}, store:"대웅더샵", stock:{level:"good",text:"원활"}, note:"활성비타민 수요 상위"},
        {dose:"정제", name:"아로나민골드", maker:"일동제약", form:"정제 / 100T", supply:15000, change:{dir:"up",amount:500}, store:"공통 도매", stock:{level:"normal",text:"보통"}, note:"원료 환율 영향 반영"}
       ]},
      {no:"②", name:"비타민 C", en:"Vitamin C",
       feature:"항산화·면역 관리. 대용량 정제 가성비 수요.",
       products:[
        {dose:"정제", name:"고려은단 비타민C", maker:"고려은단", form:"정제 / 60T", supply:8000, change:{dir:"flat",amount:0}, store:"도매몰 공통", stock:{level:"good",text:"원활"}, note:""}
       ]},
      {no:"③", name:"마그네슘 · 미네랄", en:"Mineral",
       feature:"눈떨림·근육경련 대응. 최근 회전 가속 중.",
       products:[
        {dose:"정제", name:"마그비 스피드", maker:"고려은단", form:"정제 / 90T", supply:9500, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"normal",text:"보통"}, note:"수요 증가로 회전 빠름"}
       ]},
      {no:"④", name:"오메가3", en:"Omega-3",
       feature:"혈행개선 기능성. 고용량 제품 단가 안정.",
       products:[
        {dose:"연질캡슐", name:"오마코 연질캡슐", maker:"건일제약", form:"연질캡슐 / 100C", supply:21000, change:{dir:"flat",amount:0}, store:"백제약품", stock:{level:"good",text:"원활"}, note:""}
       ]}
    ],
    strategy:[
      {pill:"매출 강화", title:"피로회복 B군 고함량 진열 강화",
       html:"마진이 큰 <strong>고함량 활성비타민 B군</strong>은 약국 매출 핵심입니다. 카운터 인근 진열로 권유 판매를 늘리세요."},
      {pill:"확보 우선", title:"환율 영향 종합비타민 선매입",
       html:"환율 영향으로 추가 인상이 예상되는 <strong>종합비타민</strong>은 인상 전 선매입을 검토할 만합니다."}
    ]
  },

  /* ===== 파스류 ===== */
  {
    id:"patch", tab:"파스류",
    summaryTitle:"파스류 군 집중 분석",
    group:{icon:"🩹", name:"파스류", tag:"첩부제 · 외용 진통"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"부직포 원자재 안정",
       html:"첩부제 부직포 원자재가 안정세로 일반 파스류는 <strong>공급가 동결</strong>입니다."},
      {type:"stock", kind:"품절 · 물류", title:"케토프로펜 첩부제 도매 품절",
       html:"<span class='em'>케토프로펜 첩부제</span> 일부가 도매 품절 상태로 <strong>직거래처 우선 공급</strong> 중입니다. 대체 효능 라인을 확보하세요."}
    ],
    ingredients:[
      {no:"①", name:"쿨 · 핫 파스", en:"Cool/Hot",
       feature:"근육통·타박상 기본 수요. 회전율 높은 상비 라인.",
       products:[
        {dose:"첩부제", name:"제일쿨파프", maker:"제일헬스사이언스", form:"첩부제 / 8매", supply:2300, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:""},
        {dose:"첩부제", name:"신신파스 아렉스", maker:"신신제약", form:"첩부제 / 20매", supply:3100, change:{dir:"flat",amount:0}, store:"도매몰 공통", stock:{level:"good",text:"원활"}, note:""}
       ]},
      {no:"②", name:"케토프로펜 첩부제", en:"Ketoprofen",
       feature:"관절·근육 소염진통이 강력. 약국 권유 빈도 높음.",
       products:[
        {dose:"카타플라스마", name:"케토톱 플라스타", maker:"한독", form:"첩부제 / 7매", supply:5800, change:{dir:"flat",amount:0}, store:"한미몰", stock:{level:"low",text:"부족"}, note:"도매 품절, 직거래 우선"},
        {dose:"플라스타", name:"케펜텍 플라스타", maker:"제일약품", form:"첩부제 / 20매", supply:4900, change:{dir:"flat",amount:0}, store:"지오영", stock:{level:"normal",text:"보통"}, note:""}
       ]},
      {no:"③", name:"디클로페낙", en:"Diclofenac",
       feature:"겔·첩부 소염진통. 국소 도포 선호 고객 타깃.",
       products:[
        {dose:"겔", name:"볼타렌 에멀겔", maker:"GSK", form:"겔 / 50g", supply:6200, change:{dir:"up",amount:300}, store:"유한양행", stock:{level:"normal",text:"보통"}, note:"수입 단가 반영"}
       ]},
      {no:"④", name:"살리실산메틸 (외용액)", en:"Topical",
       feature:"액상 도포형. 가성비 상비 수요 꾸준.",
       products:[
        {dose:"액제", name:"안티프라민", maker:"유한양행", form:"액제 / 100ml", supply:2700, change:{dir:"flat",amount:0}, store:"유한양행", stock:{level:"good",text:"원활"}, note:""}
       ]}
    ],
    strategy:[
      {pill:"확보 우선", title:"케토프로펜 대체 라인 확보",
       html:"케토프로펜 첩부제 도매 품절 동안 <strong>케펜텍·디클로페낙 라인</strong>으로 효능 대체 매대를 유지하고, 직거래 입고 알림을 켜두세요."},
      {pill:"회전 관리", title:"야외활동 시즌 쿨파스 전면 배치",
       html:"야외활동이 늘어나는 시기, <strong>쿨파스 대용량</strong>을 매대 전면에 배치해 즉시 구매를 유도하세요."}
    ]
  },

  /* ===== 피부외용제 ===== */
  {
    id:"skin_topical", tab:"피부외용제",
    summaryTitle:"피부외용제 군 집중 분석",
    group:{icon:"🩹", name:"피부외용제", tag:"상처 · 항진균 · 가려움 · 흉터"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"항진균제 여름 수요 단가 강세",
       html:"무좀 성수기 진입으로 일부 <span class='em'>항진균제가 ▲ 인상</span>되었습니다. 매입 단가 반영 여부를 점검하세요."},
      {type:"stock", kind:"품절 · 물류", title:"무좀 외용액 입고 지연",
       html:"<strong>1회 도포형 무좀 외용액</strong> 수요 집중으로 입고가 지연되고 있습니다. 크림 제형으로 대체 라인을 확보하세요."}
    ],
    ingredients:[
      {no:"①", name:"상처 연고", en:"Antibiotic",
       feature:"베인 상처·찰과상 2차 감염 예방. 상비 수요 꾸준, 흉터 재생 라인 병행.",
       products:[
        {dose:"연고", name:"후시딘연고", maker:"동화약품", form:"연고 / 10g", supply:3900, change:{dir:"flat",amount:0}, store:"백제약품", stock:{level:"good",text:"원활"}, note:""},
        {dose:"연고", name:"마데카솔케어연고", maker:"동국제약", form:"연고 / 8g", supply:3600, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:"흉터·재생 수요"}
       ]},
      {no:"②", name:"항진균제 (무좀)", en:"Antifungal",
       feature:"무좀·완선. 여름철 수요가 급증하는 시즌 핵심 라인.",
       products:[
        {dose:"크림", name:"카네스텐크림", maker:"바이엘", form:"크림 / 15g", supply:4200, change:{dir:"up",amount:200}, store:"유한양행", stock:{level:"normal",text:"보통"}, note:"여름 수요로 단가 강세"},
        {dose:"외용액", name:"라미실원스", maker:"GSK", form:"외용액 / 4g", supply:9500, change:{dir:"flat",amount:0}, store:"지오영", stock:{level:"low",text:"부족"}, note:"성수기 진입 입고 지연"}
       ]},
      {no:"③", name:"가려움 · 벌레물림", en:"Anti-itch",
       feature:"벌레물림·두드러기 진정. 여름철 상비 수요 최상위.",
       products:[
        {dose:"겔", name:"버물리겔", maker:"유한양행", form:"겔 / 20ml", supply:2200, change:{dir:"flat",amount:0}, store:"유한양행", stock:{level:"good",text:"원활"}, note:"여름 상비 수요 최상위"}
       ]},
      {no:"④", name:"흉터 관리", en:"Scar",
       feature:"경미한 상처·흉터 관리. 단가 안정, 객단가 높은 라인.",
       products:[
        {dose:"겔", name:"노스카나겔", maker:"일동제약", form:"겔 / 10g", supply:8800, change:{dir:"flat",amount:0}, store:"도매몰 공통", stock:{level:"normal",text:"보통"}, note:""}
       ]}
    ],
    strategy:[
      {pill:"확보 우선", title:"무좀 항진균제 성수기 선확보",
       html:"무좀 외용액 입고 지연이 이어집니다. <strong>크림 제형으로 대체 라인</strong>을 확보하고 외용액은 입고 알림을 켜두세요."},
      {pill:"매대 배치", title:"벌레물림·상처 연고 카운터 전면",
       html:"여름 상비 수요가 몰리는 <strong>버물리·상처 연고</strong>를 카운터 전면에 배치해 즉시 구매를 유도하세요."}
    ]
  },

  /* ===== 액상비타민류 ===== */
  {
    id:"liquid_vitamin", tab:"액상비타민류",
    summaryTitle:"액상비타민류 군 집중 분석",
    group:{icon:"🍯", name:"액상비타민", tag:"드링크 · 앰플 · 시럽"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"비타민C 드링크 원료 안정",
       html:"주력 비타민C 드링크 단가가 <strong>동결</strong> 상태입니다. 회전 물량을 안정적으로 확보할 수 있습니다."},
      {type:"stock", kind:"수요 · 회전", title:"환절기 면역 수요로 앰플 회전 가속",
       html:"<strong>고용량 비타민C 앰플</strong> 회전이 빨라지고 있습니다. 진열 비중을 늘려두세요."}
    ],
    ingredients:[
      {no:"①", name:"비타민C 액상·드링크", en:"Vitamin C",
       feature:"흡수 빠른 고용량 비타민C. 환절기 면역·피로 수요. 충동구매 비중 높음.",
       products:[
        {dose:"드링크", name:"비타500", maker:"광동제약", form:"드링크 / 100ml", supply:380, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:"드링크 회전 최상위"},
        {dose:"앰플", name:"메가도스 비타민C 앰플", maker:"고려은단", form:"앰플 / 25ml×10", supply:8500, change:{dir:"flat",amount:0}, store:"도매몰 공통", stock:{level:"normal",text:"보통"}, note:"환절기 회전 가속"}
       ]},
      {no:"②", name:"어린이 액상 종합비타민", en:"Kids",
       feature:"시럽·드롭 제형으로 복용 편의. 가족 단위 반복 구매 유도.",
       products:[
        {dose:"드롭", name:"비타민D 드롭", maker:"종근당건강", form:"드롭 / 30ml", supply:9000, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:"영유아 가족 수요"}
       ]},
      {no:"③", name:"액상 칼슘·미네랄", en:"Mineral",
       feature:"액상 칼슘·마그네슘 흡수 보조. 성장기·중장년 수요.",
       products:[
        {dose:"액제", name:"칼슘마그네슘 액상", maker:"종근당건강", form:"액제 / 240ml", supply:11000, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"normal",text:"보통"}, note:""}
       ]}
    ],
    strategy:[
      {pill:"매대 배치", title:"계산대 옆 드링크 단품 진열",
       html:"<strong>비타민C 드링크 단품</strong>을 계산대 옆에 진열해 충동구매를 유도하세요. 박스 단위 매입이 유리합니다."},
      {pill:"확보 우선", title:"어린이 액상비타민 시즌 확보",
       html:"가족 단위 반복 구매가 많은 <strong>어린이 시럽·드롭</strong>은 환절기 전에 미리 확보해 두세요."}
    ]
  },

  /* ===== 자양강장제 ===== */
  {
    id:"tonic", tab:"자양강장제",
    summaryTitle:"자양강장제 군 집중 분석",
    group:{icon:"⚡", name:"자양강장제", tag:"생약 드링크 · 간 건강 · 활력"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"주력 드링크 단가 동결",
       html:"박카스·구론산 등 주력 자양강장 드링크 공급가가 <strong>동결</strong>입니다. 일부 비타민 강장 드링크는 원료가 인상 반영."},
      {type:"stock", kind:"수요 · 회전", title:"회식 시즌 숙취·간 건강 가속",
       html:"여름·회식 수요로 <strong>숙취·간 건강 라인</strong> 회전이 빨라지고 있습니다. 박스 단위 확보를 권합니다."}
    ],
    ingredients:[
      {no:"①", name:"자양강장 드링크", en:"Tonic drink",
       feature:"피로회복·자양강장. 카운터 회전 최상위 상비 라인.",
       products:[
        {dose:"드링크", name:"박카스D", maker:"동아제약", form:"드링크 / 100ml", supply:480, change:{dir:"flat",amount:0}, store:"동아 직거래", stock:{level:"good",text:"원활"}, note:"회전 최상위, 박스 단위 확보"},
        {dose:"드링크", name:"영진구론산바몬드", maker:"영진약품", form:"드링크 / 100ml", supply:420, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:""}
       ]},
      {no:"②", name:"간 건강 · 숙취", en:"Liver",
       feature:"음주 후 간 기능·숙취 해소. 회식·여름 성수기 수요.",
       products:[
        {dose:"드링크", name:"여명808", maker:"그래미", form:"드링크 / 140ml", supply:1100, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:"회식 시즌 수요"},
        {dose:"정제", name:"복합우루사정", maker:"대웅제약", form:"정제 / 30T", supply:5200, change:{dir:"flat",amount:0}, store:"대웅더샵", stock:{level:"good",text:"원활"}, note:"피로·간 기능 일반약"}
       ]},
      {no:"③", name:"비타민 강장 드링크", en:"Vitamin tonic",
       feature:"비타민 함유 활력 드링크. 중장년 반복 수요.",
       products:[
        {dose:"드링크", name:"원비디", maker:"일양약품", form:"드링크 / 100ml", supply:520, change:{dir:"up",amount:30}, store:"한미몰", stock:{level:"normal",text:"보통"}, note:"원료가 인상 반영"}
       ]}
    ],
    strategy:[
      {pill:"회전 관리", title:"주력 드링크 박스 단위 확보",
       html:"회전 최상위인 <strong>박카스·구론산 드링크</strong>는 박스 단위로 확보해 결품을 방지하세요."},
      {pill:"매대 배치", title:"회식 시즌 숙취·간 건강 전면 배치",
       html:"여름 회식 수요가 몰리는 <strong>숙취·간 건강 라인</strong>을 카운터 전면에 배치하세요."}
    ]
  },

  /* ===== 한방제제 ===== */
  {
    id:"herbal", tab:"한방제제",
    summaryTitle:"한방제제 군 집중 분석",
    group:{icon:"🌿", name:"한방제제", tag:"생약 · 한방 일반약"},
    signals:[
      {type:"price", kind:"공급가 변동", title:"일부 한약재 원료가 변동",
       html:"우황 등 일부 한약재 원료가 강세로 <span class='em'>우황청심원 계열이 ▲ 인상</span>되었습니다. 매입 단가 반영 여부를 점검하세요."},
      {type:"stock", kind:"수요 · 회전", title:"환절기 쌍화탕·갈근탕 가속",
       html:"환절기 몸살감기 수요로 <strong>쌍화탕·갈근탕</strong> 회전이 빨라지고 있습니다. 액제 박스 단위 확보를 권합니다."}
    ],
    ingredients:[
      {no:"①", name:"감기 · 몸살", en:"Cold/Body",
       feature:"몸살감기·초기감기 생약 처방. 환절기 회전율 상위.",
       products:[
        {dose:"액제", name:"광동 쌍화탕", maker:"광동제약", form:"액제 / 75ml×10", supply:4500, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:"환절기 회전 상위"},
        {dose:"과립", name:"갈근탕", maker:"한풍제약", form:"과립 / 10포", supply:5200, change:{dir:"flat",amount:0}, store:"한미몰", stock:{level:"normal",text:"보통"}, note:""}
       ]},
      {no:"②", name:"소화 · 위장", en:"Digestion",
       feature:"속쓰림·소화불량 생약 처방. 위장약과 병행 권유.",
       products:[
        {dose:"과립", name:"반하사심탕", maker:"한중제약", form:"과립 / 30포", supply:6800, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:""}
       ]},
      {no:"③", name:"보양 · 기력", en:"Tonic",
       feature:"중장년 보양·기력 회복. 객단가 높은 상담 판매 라인.",
       products:[
        {dose:"액제", name:"십전대보탕", maker:"경방신약", form:"액제 / 75ml×10", supply:6500, change:{dir:"flat",amount:0}, store:"도매몰 공통", stock:{level:"good",text:"원활"}, note:"중장년 보양 수요"}
       ]},
      {no:"④", name:"진정 · 순환", en:"Sedative",
       feature:"긴장·어지럼·순환 개선. 우황 원료가에 단가 민감.",
       products:[
        {dose:"현탁액", name:"우황청심원 현탁액", maker:"광동제약", form:"현탁액 / 30ml", supply:3200, change:{dir:"up",amount:150}, store:"공통 도매", stock:{level:"normal",text:"보통"}, note:"우황 원료가 인상 반영"},
        {dose:"환", name:"우황청심원 환", maker:"조선무약", form:"환 / 3환", supply:8000, change:{dir:"flat",amount:0}, store:"지오영", stock:{level:"good",text:"원활"}, note:""}
       ]}
    ],
    strategy:[
      {pill:"확보 우선", title:"환절기 쌍화탕·갈근탕 선확보",
       html:"몸살감기 수요가 몰리는 <strong>쌍화탕·갈근탕</strong>은 환절기 전에 액제 박스 단위로 확보해 두세요."},
      {pill:"상담 판매", title:"중장년 보양 라인 상담 판매",
       html:"객단가 높은 <strong>십전대보탕·보양 한방제</strong>는 중장년 고객 상담을 통해 권유 판매로 연결하세요."}
    ]
  },

  /* ===== 세트제품류 (증상별 치료 세트) ===== */
  {
    id:"set", tab:"세트제품류",
    summaryTitle:"세트제품류 군 집중 분석",
    group:{icon:"🧩", name:"세트제품류", tag:"증상별 2~3종 치료 구성"},
    signals:[
      {type:"price", kind:"객단가 · 마진", title:"증상별 세트 권유로 객단가 상승",
       html:"단품 대비 2~3종 세트 권유 시 <strong>객단가와 마진이 함께 상승</strong>합니다. 회전 빠른 증상부터 세트를 구성하세요."},
      {type:"stock", kind:"구성 · 재고", title:"세트 주약 결품은 매출 직결",
       html:"세트의 <strong>주약(나프록센·종합감기약·지사제 등)</strong>이 결품되면 세트 전체 판매가 막힙니다. 주약 재고를 우선 확보하세요."}
    ],
    ingredients:[
      {no:"①", name:"근육통·요통 세트", en:"나프록센 + 근이완제",
       feature:"통증 지속이 긴 나프록센에 근이완제를 더해 요통·근육통을 함께 잡는 구성.",
       products:[
        {dose:"주약·진통", name:"탁센 연질캡슐", maker:"녹십자", form:"연질캡슐 / 10C", supply:1900, change:{dir:"flat",amount:0}, store:"녹십자 직거래", stock:{level:"normal",text:"보통"}, note:"세트 주약 (나프록센)"},
        {dose:"보조·근이완", name:"근이완 복합제", maker:"", form:"정제 / 10T", supply:1500, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"good",text:"원활"}, note:"근육 긴장 완화"}
       ]},
      {no:"②", name:"감기 초기 세트", en:"종합감기약 + 갈근탕",
       feature:"양약 종합감기약에 갈근탕을 더해 몸살·오한 초기 대응력을 높이는 구성.",
       products:[
        {dose:"주약·종합감기", name:"판콜에이 내복액", maker:"동화약품", form:"액제 / 30ml×3", supply:1100, change:{dir:"flat",amount:0}, store:"백제약품", stock:{level:"good",text:"원활"}, note:"세트 주약"},
        {dose:"보조·한방", name:"갈근탕", maker:"한풍제약", form:"과립 / 10포", supply:5200, change:{dir:"flat",amount:0}, store:"한미몰", stock:{level:"normal",text:"보통"}, note:"몸살·오한 보조"}
       ]},
      {no:"③", name:"급성 설사 세트", en:"지사제 + 오령산",
       feature:"지사제로 증상을 멈추고 오령산으로 수분 대사를 잡는 구성.",
       products:[
        {dose:"주약·지사", name:"스멕타 현탁액", maker:"대웅제약", form:"현탁액 / 15g×10", supply:4800, change:{dir:"flat",amount:0}, store:"대웅더샵", stock:{level:"good",text:"원활"}, note:"세트 주약"},
        {dose:"보조·한방", name:"오령산", maker:"한중제약", form:"과립 / 30포", supply:6000, change:{dir:"flat",amount:0}, store:"공통 도매", stock:{level:"normal",text:"보통"}, note:"수분 대사 보조"}
       ]},
      {no:"④", name:"소화불량 세트", en:"소화효소제 + 액상소화제",
       feature:"소화효소제에 즉효성 액상소화제를 더해 더부룩함을 빠르게 케어하는 구성.",
       products:[
        {dose:"주약·효소", name:"훼스탈플러스정", maker:"한독", form:"정제 / 40T", supply:2900, change:{dir:"flat",amount:0}, store:"한미몰", stock:{level:"good",text:"원활"}, note:"세트 주약"},
        {dose:"보조·액상", name:"까스활명수큐액", maker:"동화약품", form:"액제 / 75ml", supply:480, change:{dir:"flat",amount:0}, store:"백제약품", stock:{level:"good",text:"원활"}, note:"즉효 보조"}
       ]},
      {no:"⑤", name:"피로·기력 세트", en:"비타민B + 자양강장 드링크",
       feature:"고함량 비타민B군에 자양강장 드링크를 더한 피로회복 구성. 객단가 높은 권유 라인.",
       products:[
        {dose:"주약·비타민B", name:"임팩타민정", maker:"대웅제약", form:"정제 / 60T", supply:12000, change:{dir:"flat",amount:0}, store:"대웅더샵", stock:{level:"good",text:"원활"}, note:"세트 주약"},
        {dose:"보조·강장", name:"박카스D", maker:"동아제약", form:"드링크 / 100ml", supply:480, change:{dir:"flat",amount:0}, store:"동아 직거래", stock:{level:"good",text:"원활"}, note:"즉효 보조"}
       ]}
    ],
    strategy:[
      {pill:"권유 판매", title:"증상 상담 시 세트로 연결",
       html:"통증·감기·설사 등 <strong>증상 상담</strong>에서 단품 대신 2~3종 세트를 제안하면 객단가와 만족도가 함께 올라갑니다."},
      {pill:"구성 관리", title:"주약 중심 재고 확보",
       html:"세트 매출은 <strong>주약 재고</strong>에 좌우됩니다. 주약을 우선 확보하고 보조 제품은 대체 가능하도록 구성하세요."}
    ]
  }
];

  window.OTC_REPORT = { META: META, CATEGORIES: CATEGORIES };
})();

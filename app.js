/* =========================================================
   분양라운지 — app (v53 · Supabase 회원가입·로그인 실연동 · 아이디 전용)
   오실(osil.kr) 실거래가와 함께 보는 분양 현장 구인 보드
   · 데이터: 분양라인 공개 공고 12곳(서울 3·대구 3·부산 3·대전 3) + 분양가 vs 구 84㎡ 최근 12개월 최고 실거래 비교 단지
   · PC(>=1024px): 2단 마스터-디테일 / 모바일: 앱형 피드 + 상세 화면
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- data ---------------- */

  var NATIONAL = {"date": "12.20", "period": "12.17~12.19", "newCount": "8", "newHigh": "1", "saleCount": "7", "rentCount": "1", "source": "국토교통부 실거래가 공개시스템 · 오실(osil.kr)", "url": "https://osil.kr/"};

  var SITES = [{"id": "553805", "img": "img/apt-3.jpg", "region": "서울", "district": "마포구", "districtFull": "서울 마포구", "osilCode": "11440", "name": "마포한강리버파크", "type": "아파트", "hot": true, "roles": ["본부장", "팀장"], "roleText": "본부장 · 팀장", "condChips": ["계약 수수료", "중식 제공", "경력무관"], "sub": "계약 수수료 · 팀수수료 1,320만 · 중식 제공 · 경력무관", "location": "서울 마포구 상수동 334-11 일원", "office": "홍보관 · 서울 마포구 합정동 414-4", "fee": "팀수수료 1,320만원 (팀장 400 / 직원 920)", "dayPay": "미제공", "stayPay": "미제공", "meal": "중식 제공", "career": "경력무관", "org": "대행 (주)블루도시개발 · 시행 상수동지역주택조합 · 시공 (주)대우산업개발", "contactName": "총괄이사", "contactPhone": "010-2489-0038", "points": ["전체 1,853세대 · 10개동, 전세대 리버뷰", "27년 상반기 지구단위 접수 예정", "유보 없음(구필증) · 직원 수수료 7일 후 선지급 가능", "광고비 50% 선지원 · 중식 제공"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553805/", "osil": {"code": "11440", "district": "마포구", "districtFull": "서울 마포구", "url": "https://osil.kr/?r=11440", "lat": 37.546382, "lng": 126.922249, "z": 5, "market": {"area": "84㎡", "areaSub": "기준 평형 · 마포구", "price": "현장 문의", "priceSub": "이 현장 조합원 모집가", "nearby": "29억 9,000", "nearbySub": "비교 단지 · 래미안마포리버웰", "banner": "💡 조합원 모집가는 현장 문의로만 안내돼요 — 비교 단지 래미안마포리버웰 84㎡ 실거래는 29억 9,000만원이에요", "tone": "info", "rowsTitle": "마포구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "래미안마포리버웰", "kind": "매매", "area": "85㎡", "floor": "12층", "dong": "용강동", "price": "29억 9,000", "date": "01.24", "rate": "100%", "isNew": true}, {"name": "마포프레스티지자이", "kind": "매매", "area": "84.8㎡", "floor": "7층", "dong": "염리동", "price": "28억 5,000", "date": "01.30", "rate": "96.3%", "isNew": false}], "note": "※ 조합원 모집가: 2026.12 현재 유선 문의(홍보관) · 2024.11 공개 모집가 기준 84타입 8억대~ (현재가와 다를 수 있음). 마포구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 래미안마포리버웰 29억 9,000 · 01.24 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 1320, "feeShort": "팀 1,320만", "mx": 24.5, "my": 21.0, "short": "마포리버", "stay": false, "mealOk": true, "highFee": true, "pinSub": "조합원 · 비교가 29.9억"}, {"id": "550038", "img": "img/apt-1.jpg", "region": "서울", "district": "영등포구", "districtFull": "서울 영등포구", "osilCode": "11560", "name": "대림역 디올시티", "type": "아파트", "hot": true, "roles": ["본부장", "팀장"], "roleText": "본부장 · 팀장", "condChips": ["수수료 100%", "일비 1만", "경력무관"], "sub": "계약 수수료 100% · 일비 1만원 · 경력무관", "location": "서울 영등포구 대림동 700-1 일원", "office": "홍보관 · 서울 영등포구 국회대로 587 파인빌딩", "fee": "팀장 330만원 · 직원 650만원 (수수료 100%)", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 우정디앤씨 · 시행 렌하우스산업개발 · 신탁 무궁화신탁", "contactName": "최본부장", "contactPhone": "010-4823-1747", "points": ["B4~39F 861세대 (59㎡·84㎡) · 2·7호선 대림역 더블역세권", "12월 28일 그랜드오픈 · 01월 08일 계약서 발행 예정", "수수료 한 달 2번 결재 · 광고비 50% 지원", "중도금 무이자 · 가전제품 무상(선착순)"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/550038/", "osil": {"code": "11560", "district": "영등포구", "districtFull": "서울 영등포구", "url": "https://osil.kr/?r=11560", "lat": 37.494798, "lng": 126.90042, "z": 5, "market": {"area": "84㎡", "areaSub": "기준 평형 · 영등포구", "price": "5억대", "priceSub": "이 현장 임대가 (84㎡)", "nearby": "43억", "nearbySub": "비교 단지 · 브라이튼여의도", "banner": "💡 민간임대(임대가 84㎡ 5억대)예요 — 비교 단지 브라이튼여의도 84㎡ 실거래 43억원 · 인근 전세 시세 중위 5억 5,000이에요", "tone": "info", "rowsTitle": "영등포구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "브라이튼여의도", "kind": "매매", "area": "84.1㎡", "floor": "47층", "dong": "여의도동", "price": "43억", "date": "04.28", "rate": "100%", "isNew": true}, {"name": "목화", "kind": "매매", "area": "89.9㎡", "floor": "8층", "dong": "여의도동", "price": "31억", "date": "06.03", "rate": "100%", "isNew": true}], "note": "※ 민간임대(임대가): 84㎡ 5억대 · 59㎡ 4억대 (현장 안내 기준, 2026.12) — 매매가 아니라 임대보증금. 인근 전세 시세 중위 5억 5,000 (1km · 84㎡ · 43건). 영등포구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 브라이튼여의도 43억 · 04.28 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 980, "feeShort": "팀장 330 · 직원 650", "mx": 29.0, "my": 29.5, "short": "디올시티", "stay": false, "mealOk": false, "highFee": false, "pinSub": "민간임대 5억대"}, {"id": "542597", "img": "img/officetel-1.jpg", "region": "서울", "district": "성동구", "districtFull": "서울 성동구", "osilCode": "11200", "name": "왕십리역 어반홈스", "type": "오피스텔", "hot": false, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 3,000만", "일비 1만", "경력무관"], "sub": "계약 수수료 3,000만 · 일비 1만원 · 경력무관", "location": "서울 성동구 왕십리로22길 13 (도선동)", "office": "A동 2층 · 왕십리역 어반홈스", "fee": "팀 3,000만원 (5:5 지급 · 익일)", "dayPay": "10,000원", "stayPay": "상담 시 안내", "meal": "미제공", "career": "경력무관", "org": "대행 태성개발 · 신탁 교보자산신탁 · 시공 대건산업개발", "contactName": "인사담당", "contactPhone": "010-2355-6562", "points": ["총 84실 · 지하3층~13층 2개동", "왕십리역 4개 노선(추후 동북선·GTX-C) 도보 2분", "투룸 1억 할인 (5억1천~5억9천) · 26년 1월 준공", "10% 잔금유예 · 전세 4억 8,000"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/542597/", "osil": {"code": "11200", "district": "성동구", "districtFull": "서울 성동구", "url": "https://osil.kr/?r=11200", "lat": 37.563354, "lng": 127.034849, "z": 5, "market": {"area": "전용 36㎡", "areaSub": "오피스텔 · 아파트 59㎡ 참고 시세", "price": "5억 1,000", "priceSub": "이 현장 분양가 · 1억 할인 후", "nearby": "30억 2,000", "nearbySub": "참고 단지 · 서울숲아이파크리버포레1차 (59㎡)", "banner": "ℹ️ 오피스텔 실거래 정보가 정확하지 않습니다 — 주변 아파트 시세는 참고용으로만 확인해 주세요", "tone": "info", "rowsTitle": "성동구 59㎡ 아파트 참고 실거래", "rowsLabel": "59㎡ 최근 12개월 · 최고가순", "rows": [{"name": "서울숲아이파크리버포레1차", "kind": "매매", "area": "60.0㎡", "floor": "22층", "dong": "성수동1가", "price": "30억 2,000", "date": "11.09", "rate": "96.5%", "isNew": false}, {"name": "강변임광", "kind": "매매", "area": "59.7㎡", "floor": "6층", "dong": "성수동2가", "price": "29억 8,000", "date": "08.25", "rate": "100%", "isNew": true}], "note": "※ 분양가: 2026.12 입주자모집공고 최고 5억 7,018~5억 9,520 → 투룸 1억 할인 적용 5억 1,000~5억 9,000 · 전세 4억 8,000(분양가 80%) · 오피스텔(전용 32~38㎡) — 오피스텔(전용 36㎡ · 약 11평)은 아파트 전용 59㎡(약 18평)와 유형·면적이 달라 직접 비교하지 않고 참고 시세로만 안내합니다. 성동구 59㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 59㎡(55~65㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 서울숲아이파크리버포레1차 30억 2,000 · 11.09 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 3000, "feeShort": "팀 3,000만", "mx": 34.0, "my": 21.5, "short": "어반홈스", "stay": false, "mealOk": false, "highFee": true, "pinSub": "오피스텔 36㎡ · 분양 5.1억~"}, {"id": "549062", "img": "img/apt-2.jpg", "region": "대구", "district": "동구", "districtFull": "대구 동구", "osilCode": "27140", "name": "e편한세상 동대구역 센텀스퀘어", "type": "아파트", "hot": true, "roles": ["팀원"], "roleText": "팀원", "condChips": ["수수료 3,000만", "일비 1만", "경력무관"], "sub": "계약 수수료 3,000만 · 일비 1만원 · 경력무관", "location": "대구 동구 신천동 (동부로 140)", "office": "단지 내 상가 홍보관", "fee": "직원 3,000만원 · 상가 4% (사이드 대환영)", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 위더스씨앤디 · 시행 청우 · 시공 DL이앤씨 · 신탁 KB부동산신탁", "contactName": "본부장", "contactPhone": "010-5586-2674", "points": ["잔금유예 30% (2년 무이자 · 약 3억 5천만원 상당)", "계약금 10% — 1,000만원 계약서 발행 가능", "중도금 60% 대출 시 즉시 입주 · 동대구역 초역세권", "125타입 제외 마감 · 상가 임대가능"], "posted": "2026-12-17", "link": "https://www.bunyangline.com/recruit/view/549062/", "osil": {"code": "27140", "district": "동구", "districtFull": "대구 동구", "url": "https://osil.kr/?r=27140", "apt": "27140|e편한세상동대구역센텀스퀘어", "lat": 35.876517, "lng": 128.627557, "market": {"area": "84㎡", "areaSub": "기준 평형 · 동구", "price": "6억 9,800", "priceSub": "이 현장 분양가 · 84A 최저", "nearby": "8억 3,500", "nearbySub": "비교 단지 · 더샵디어엘로", "banner": "💡 더샵디어엘로 실거래 대비 약 1억 3,700만원 저렴해요 (-16.4%)", "tone": "low", "rowsTitle": "동구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "더샵디어엘로", "kind": "매매", "area": "85㎡", "floor": "18층", "dong": "신천동", "price": "8억 3,500", "date": "10.20", "rate": "100%", "isNew": true}, {"name": "동대구이안센트럴D", "kind": "매매", "area": "85㎡", "floor": "12층", "dong": "신암동", "price": "8억 3,000", "date": "11.06", "rate": "100%", "isNew": true}], "note": "※ 분양가: 2025.2 입주자모집공고 84A 6억 9,800~7억 2,800 (84B 7억 600~7억 1,300 · 84C 7억 1,500~7억 2,200) · 현재 79·84·107㎡ 분양완료, 125㎡ 잔여. 동구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 더샵디어엘로 8억 3,500 · 10.20 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 3000, "feeShort": "팀 3,000만", "mx": 68.0, "my": 54.0, "short": "센텀스퀘어", "stay": false, "mealOk": false, "highFee": true, "pinSub": "인근 실거래대비 -16.4% (1.37억↓)"}, {"id": "553260", "img": "img/mixed-1.jpg", "region": "대구", "district": "중구", "districtFull": "대구 중구", "osilCode": "27110", "name": "더샵 중앙로역 센터폴", "type": "아파트·오피스텔", "hot": false, "roles": ["팀원"], "roleText": "팀원", "condChips": ["수수료 600만", "일비 1만", "경력 6개월+"], "sub": "계약 수수료 600만 · 일비 1만원 · 경력 6개월 이상", "location": "대구 중구 사일동 (국채보상로 585)", "office": "중앙로역 센터폴 (모델하우스)", "fee": "직원 600만원 (아파트·오피스텔 동일)", "dayPay": "10,000원 (월 2회 지급)", "stayPay": "미제공", "meal": "간식", "career": "6개월 이상", "org": "대행 (주)감성 · 시공 포스코이앤씨 · 신탁 KB부동산신탁", "contactName": "김인현 팀장", "contactPhone": "010-4263-6667", "points": ["최대 22% 할인분양 · 일부 세대 주택수 미포함", "1호선 유일 지하철 직결 아파트 · 대구 최중심 입지", "수수료 월 2회 지급 (2차 계약금 입금일 기준)", "오피스텔 2주 만에 완판 · 사이드 환영"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553260/", "osil": {"code": "27110", "district": "중구", "districtFull": "대구 중구", "url": "https://osil.kr/?r=27110", "apt": "27110|더샵중앙로역센터폴", "lat": 35.871319, "lng": 128.594514, "market": {"area": "84㎡", "areaSub": "기준 평형 · 중구", "price": "5억 7,790", "priceSub": "이 현장 분양가 · 84C 최저", "nearby": "9억 3,400", "nearbySub": "비교 단지 · 남산롯데캐슬센트럴스카이", "banner": "💡 남산롯데캐슬센트럴스카이 실거래 대비 약 3억 5,610만원 저렴해요 (-38.1%)", "tone": "low", "rowsTitle": "중구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "남산롯데캐슬센트럴스카이", "kind": "매매", "area": "84.9㎡", "floor": "20층", "dong": "남산동", "price": "9억 3,400", "date": "11.14", "rate": "100%", "isNew": true}, {"name": "청라힐스자이", "kind": "매매", "area": "85㎡", "floor": "13층", "dong": "남산동", "price": "9억 2,000", "date": "10.17", "rate": "100%", "isNew": true}], "note": "※ 분양가: 2026.5 변경공급금액 84㎡ 5억 7,790(84C)~6억 8,330(84A) · 현재 할인분양가 84㎡ 5~6억대(최대 1.7억원 할인 · 계약금 5% · 중도금 없음). 중구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 남산롯데캐슬센트럴스카이 9억 3,400 · 11.14 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 600, "feeShort": "600만", "mx": 62.0, "my": 59.0, "short": "센터폴", "stay": false, "mealOk": false, "highFee": false, "pinSub": "인근 실거래대비 -38.1% (3.56억↓)"}, {"id": "547326", "img": "img/apt-4.jpg", "region": "대구", "district": "중구", "districtFull": "대구 중구", "osilCode": "27110", "name": "동인힐스테이트 더 스카이", "type": "아파트·오피스텔", "hot": false, "roles": ["팀원"], "roleText": "팀원", "condChips": ["계약 수수료", "일비 1만", "경력무관"], "sub": "계약 수수료 · 일비 1만원 · 경력무관 (전세분양)", "location": "대구 중구 동인동1가 (태평로 240)", "office": "상가 153호 · 동인힐스테이트 더 스카이", "fee": "수수료 현장 문의 (계약 수수료)", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 삼원알디에이 · 시행 동인동디엠 · 시공 현대엔지니어링 · 신탁 하나자산신탁", "contactName": "박팀장", "contactPhone": "010-5155-1292", "points": ["회사보유분 전세분양 — 주변 시세보다 1억 이상 저렴", "오피스텔 25평 1억 9,600~2억 3,900만원 · 대출 최대 70% · 이자지원 400", "아파트 35평 2억 5,500~3억 4,900만원 · 대출 최대 80% · 이자지원 600", "즉시 투입 · 사이드 환영"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/547326/", "osil": {"code": "27110", "district": "중구", "districtFull": "대구 중구", "url": "https://osil.kr/?r=27110", "apt": "27110|힐스테이트동인더스카이", "lat": 35.872253, "lng": 128.603297, "market": {"area": "84㎡", "areaSub": "기준 평형 · 중구", "price": "2억 5,500", "priceSub": "이 현장 전세분양가 · 84㎡ 최저", "nearby": "9억 3,400", "nearbySub": "비교 단지 · 남산롯데캐슬센트럴스카이", "banner": "💡 전세분양 보증금 2억 5,500~3억 4,900 — 인근 전세 시세 중위 2억 9,700과 비슷한 수준이에요 (비교 단지 남산롯데캐슬센트럴스카이 84㎡ 실거래 9억 3,400만원)", "tone": "near", "rowsTitle": "중구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "남산롯데캐슬센트럴스카이", "kind": "매매", "area": "84.9㎡", "floor": "20층", "dong": "남산동", "price": "9억 3,400", "date": "11.14", "rate": "100%", "isNew": true}, {"name": "청라힐스자이", "kind": "매매", "area": "85㎡", "floor": "13층", "dong": "남산동", "price": "9억 2,000", "date": "10.17", "rate": "100%", "isNew": true}], "note": "※ 전세분양(임대보증금): 아파트 84㎡ 2억 5,500(3층)~3억 4,900(30층 이상) · 2026.10.31 기준 · 인근 전세 시세 중위 2억 9,700 (1km · 84㎡ · 65건). 중구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 남산롯데캐슬센트럴스카이 9억 3,400 · 11.14 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 0, "feeShort": "수수료 협의", "mx": 64.0, "my": 63.5, "short": "동인힐스", "stay": false, "mealOk": false, "highFee": false, "pinSub": "전세분양 2.55~3.49억"}, {"id": "553708", "img": "img/apt-1.jpg", "region": "부산", "district": "사상구", "districtFull": "부산 사상구", "osilCode": "26530", "name": "엄궁역 트라비스 하늘채", "type": "아파트", "hot": false, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 960만", "일비 1만", "경력무관"], "sub": "계약 수수료 880~960만 · 일비 1만원 · 경력무관", "location": "부산 사상구 엄궁동 412 일원", "office": "견본주택 · 부산 사상구 괘법동 544-15", "fee": "판상형 팀 880만(270/610) · 타워형 팀 960만(320/640)", "dayPay": "10,000원 (한 달 2회)", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 진광 · 시공 코오롱글로벌 · 시행 엄궁1구역 재개발", "contactName": "노영진 본부장", "contactPhone": "010-5001-1382", "points": ["지하5층~지상36층 13개동 · 1,670세대(일반분양 1,061세대)", "2030년 3월 입주 예정 · 부산지하철 5호선 직통연결", "수수료 매월 15일 결제 · 일비 한 달 2회", "광고비 50% 지원 · 수수료 인상"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553708/", "osil": {"code": "26530", "district": "사상구", "districtFull": "부산 사상구", "url": "https://osil.kr/?r=26530", "apt": "26530|엄궁역 트라비스 하늘채", "lat": 35.127754, "lng": 128.971483, "market": {"area": "84㎡", "areaSub": "기준 평형 · 사상구", "price": "5억 9,650", "priceSub": "이 현장 분양가 · 84B 최저", "nearby": "7억 4,000", "nearbySub": "비교 단지 · 사상중흥에스-클래스그랜드센트럴", "banner": "💡 사상중흥에스-클래스그랜드센트럴 실거래 대비 약 1억 4,350만원 저렴해요 (-19.4%)", "tone": "low", "rowsTitle": "사상구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "사상중흥에스-클래스그랜드센트럴", "kind": "매매", "area": "85㎡", "floor": "17층", "dong": "덕포동", "price": "7억 4,000", "date": "01.22", "rate": "100%", "isNew": true}, {"name": "주례롯데캐슬골드스마트", "kind": "매매", "area": "84.9㎡", "floor": "26층", "dong": "주례동", "price": "6억 4,000", "date": "03.19", "rate": "94.1%", "isNew": false}], "note": "※ 분양가: 2026.3 입주자모집공고 84B 5억 9,650~6억 8,540 · 84A 6억 2,290~6억 9,780 · 84C 6억 2,110~6억 8,970 · 선착순 분양 · 계약금 5% · 중도금 무이자. 사상구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 사상중흥에스-클래스그랜드센트럴 7억 4,000 · 01.22 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 960, "feeShort": "880~960만", "mx": 73.0, "my": 77.0, "short": "트라비스", "stay": false, "mealOk": false, "highFee": false, "pinSub": "인근 실거래대비 -19.4% (1.44억↓)"}, {"id": "552562", "img": "img/apt-4.jpg", "region": "부산", "district": "연제구", "districtFull": "부산 연제구", "osilCode": "26470", "name": "연제갤러리자이", "type": "아파트", "hot": true, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 550만", "일비 1만", "경력무관"], "sub": "계약 수수료 550만 · 일비 1만원 · 경력무관", "location": "부산 연제구 연산동 1123-1", "office": "모델하우스 · 부산 수영구 망미동 640-14", "fee": "팀원 380만원 · 팀장 170만원", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 엠비 · 시행·시공 GS건설", "contactName": "전준우 본부장", "contactPhone": "010-3067-9004", "points": ["연산역 7번출구 도보 4분 · 청약 가장 많이 나간 현장", "계약금 1,000만원(1차) · 중도금 무이자 · 옵션 대부분 무상", "광고비 50% 지원 · 즉시 투입", "모델하우스 문의 051-791-1000"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/552562/", "osil": {"code": "26470", "district": "연제구", "districtFull": "부산 연제구", "url": "https://osil.kr/?r=26470", "lat": 35.189463, "lng": 129.07981, "z": 5, "market": {"area": "84㎡", "areaSub": "기준 평형 · 연제구", "price": "8억 9,160", "priceSub": "이 현장 분양가 · 84B 최저", "nearby": "12억 8,800", "nearbySub": "비교 단지 · 레이카운티(2단지)", "banner": "💡 레이카운티(2단지) 실거래 대비 약 3억 9,640만원 저렴해요 (-30.8%)", "tone": "low", "rowsTitle": "연제구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "레이카운티(2단지)", "kind": "매매", "area": "85㎡", "floor": "30층", "dong": "거제동", "price": "12억 8,800", "date": "01.17", "rate": "100%", "isNew": true}, {"name": "레이카운티(1단지)", "kind": "매매", "area": "85㎡", "floor": "24층", "dong": "거제동", "price": "11억 1,600", "date": "03.19", "rate": "96.4%", "isNew": false}], "note": "※ 분양가: 2026.10 입주자모집공고 84㎡ 8억 9,160(84B)~9억 1,560(84A) · 459세대 · 입주 2030.10 예정. 연제구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 레이카운티(2단지) 12억 8,800 · 01.17 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 550, "feeShort": "550만", "mx": 81.0, "my": 74.0, "short": "갤러리자이", "stay": false, "mealOk": false, "highFee": false, "pinSub": "인근 실거래대비 -30.8% (3.96억↓)"}, {"id": "551837", "img": "img/officetel-1.jpg", "region": "부산", "district": "부산진구", "districtFull": "부산 부산진구", "osilCode": "26230", "name": "아뜰리에933", "type": "오피스텔", "hot": true, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 2,000만", "숙소비 30만", "일비 1만"], "sub": "계약 수수료 2,000만 · 숙소비 30만 · 일비 1만원 · 경력무관", "location": "부산 부산진구 양정동 406-5", "office": "상가 홍보관 · 중앙대로 933 (양정동)", "fee": "팀 2,000만원 (팀장 700 / 직원 1,300 · 주 1회)", "dayPay": "10,000원", "stayPay": "300,000원 (타지역 거주자)", "meal": "미제공", "career": "경력무관", "org": "대행 하임그룹 · 시행·시공 대성문", "contactName": "김용성 본부장", "contactPhone": "010-9434-8333", "points": ["2025년 12월 준공 · 총 230세대 (아파트 72·오피스텔 158)", "전용 84.61㎡ 주거용 오피스텔", "분양가 2억 할인 · 잔금 30% 4년 유예 · 선납할인 약 5,600만원", "풀옵션 · 광고비 50% 선지원"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/551837/", "osil": {"code": "26230", "district": "부산진구", "districtFull": "부산 부산진구", "url": "https://osil.kr/?r=26230", "apt": "26230|아틀리에933", "lat": 35.173544, "lng": 129.070686, "market": {"area": "84.61㎡", "areaSub": "오피스텔 · 부산진구 59㎡ 비교", "price": "6억 9,900", "priceSub": "이 현장 분양가 · 84.61㎡", "nearby": "8억 4,580", "nearbySub": "비교 단지 · 동원 (59㎡)", "banner": "💡 동원(59㎡) 실거래 대비 약 1억 4,680만원 저렴해요 (-17.4%) — 주거용 오피스텔 전용 84.61㎡는 서비스 면적 차이로 아파트 전용 59㎡와 실사용 면적이 비슷해 59㎡ 기준으로 비교했어요", "tone": "low", "rowsTitle": "부산진구 59㎡ 주요 매매 실거래", "rowsLabel": "59㎡ 최근 12개월 · 최고가순", "rows": [{"name": "동원", "kind": "매매", "area": "62.2㎡", "floor": "5층", "dong": "범전동", "price": "8억 4,580", "date": "05.22", "rate": "100%", "isNew": true}, {"name": "양정자이더샵SKVIEW아파트(1단지)", "kind": "매매", "area": "60.0㎡", "floor": "31층", "dong": "양정동", "price": "7억 6,000", "date": "10.17", "rate": "100%", "isNew": true}], "note": "※ 분양가: 2023.11 모집공고 오피스텔 84.61㎡ 8억 9,900 → 최초 분양가에서 2억 할인 적용 6억 9,900 (잔금 30% 4년 유예 · 선납할인 별도 약 5,600만원) · 주거용 오피스텔 전용 84.61㎡는 서비스 면적 차이로 아파트 전용 59㎡와 실사용 면적이 비슷해 59㎡ 기준으로 비교했어요. 부산진구 59㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 59㎡(55~65㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 동원 8억 4,580 · 05.22 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 2000, "feeShort": "팀 2,000만", "mx": 78.0, "my": 80.0, "short": "아뜰리에933", "stay": true, "mealOk": false, "highFee": true, "pinSub": "아파트 59㎡ 대비 -17.4% (1.5억↓)"}, {"id": "553731", "img": "img/apt-2.jpg", "region": "대전", "district": "중구", "districtFull": "대전 중구", "osilCode": "30140", "name": "와이즈 오르테가1642", "type": "아파트", "hot": false, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 750만", "숙소비 20만", "일비 1만", "중식"], "sub": "팀 수수료 750만 · 숙소비 20만 · 일비 1만원 · 중식 제공", "location": "대전 중구 문창동 42-4 일원", "office": "홍보관 · 대전 유성구 용계동 669-9", "fee": "팀 750만원 (팀장 250 / 직원 500) · 한 달 두 번 결재", "dayPay": "10,000원", "stayPay": "200,000원", "meal": "중식 제공", "career": "경력무관", "org": "대행 와이앤제이 컴퍼니 · 시행 (주)와이즈클래스케이 · 시공 대우산업개발 · 신탁 코리아신탁", "contactName": "조국희 본부장", "contactPhone": "010-5691-7942", "points": ["1,642세대 · 12월 18일 그랜드 오픈 (계약서 발행 가능)", "10년 민간임대 — 26평 2억대 · 36평 3억대", "유보 없음 · 한 달 두 번 결재 · 초반 시상 추가수수료", "숙소비 20만원 · 일비 1만원 · 중식 제공 · 광고비 80억 책정"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553731/", "osil": {"code": "30140", "district": "중구", "districtFull": "대전 중구", "url": "https://osil.kr/?r=30140", "lat": 36.321064, "lng": 127.432653, "z": 5, "market": {"area": "84㎡", "areaSub": "기준 평형 · 중구", "price": "3억대", "priceSub": "이 현장 임대가 · 84㎡(36평형)", "nearby": "7억 2,000", "nearbySub": "비교 단지 · 목동더샵리슈빌", "banner": "💡 민간임대(84㎡ 3억대)예요 — 비교 단지 목동더샵리슈빌 84㎡ 실거래 7억 2,000만원과는 직접 비교 대상이 아니에요", "tone": "info", "rowsTitle": "중구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "목동더샵리슈빌", "kind": "매매", "area": "85㎡", "floor": "24층", "dong": "목동", "price": "7억 2,000", "date": "10.28", "rate": "100%", "isNew": true}, {"name": "대전해모로더센트라", "kind": "매매", "area": "85㎡", "floor": "19층", "dong": "선화동", "price": "6억 5,200", "date": "12.12", "rate": "100.3%", "isNew": true}], "note": "※ 10년 민간임대(임대가): 36평형(84㎡) 3억대 · 26평형(59㎡) 2억대 (2026.12 현장 안내 기준) — 매매가 아님. 중구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 목동더샵리슈빌 7억 2,000 · 10.28 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 750, "feeShort": "팀 750만", "mx": 40.5, "my": 51.0, "short": "와이즈", "stay": true, "mealOk": true, "highFee": false, "pinSub": "민간임대 3억대"}, {"id": "551554", "img": "img/apt-1.jpg", "region": "대전", "district": "중구", "districtFull": "대전 중구", "osilCode": "30140", "name": "서대전 성원상떼빌", "type": "아파트", "hot": true, "roles": ["본부장", "팀장"], "roleText": "본부장 · 팀장", "condChips": ["수수료 1,220만", "숙소비 30만", "일비 2만"], "sub": "본부 수수료 1,220만 · 숙소비 30만 · 일비 2만원", "location": "대전 중구 유천동 332-28", "office": "현장 및 홍보관 · 대전 중구 유천동 332-28", "fee": "본부 1,220만원 (팀장 170 / 팀장 350 / 직원 700)", "dayPay": "20,000원", "stayPay": "300,000원", "meal": "미제공", "career": "경력무관", "org": "대행 굿플랜파트너스 · 시행 베네치아홀딩스 · 시공 성원건설", "contactName": "관리자", "contactPhone": "010-9091-0720", "points": ["10년 장기 민간임대 · 508세대 · 사업승인 완료 · 토지 100%", "확정 임대가 — 보증금 7,900~1억 1천 / 월 28~49만원", "수수료 익일지급(유보없음) · 계약자 소개비 100% 지원", "대전도시철도 2호선 버드내네거리역 역세권 · 10년 후 시세 80% 매입"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/551554/", "osil": {"code": "30140", "district": "중구", "districtFull": "대전 중구", "url": "https://osil.kr/?r=30140", "lat": 36.314941, "lng": 127.391698, "z": 5, "market": {"area": "84㎡", "areaSub": "기준 평형 · 중구", "price": "7,900~1억 1,000", "priceSub": "이 현장 임대보증금 · 월 28~49만원", "nearby": "7억 2,000", "nearbySub": "비교 단지 · 목동더샵리슈빌", "banner": "💡 10년 민간임대(보증금 7,900~1억 1,000 · 월 28~49만원) — 비교 단지 목동더샵리슈빌 84㎡ 실거래 7억 2,000만원과는 직접 비교 대상이 아니에요", "tone": "info", "rowsTitle": "중구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "목동더샵리슈빌", "kind": "매매", "area": "85㎡", "floor": "24층", "dong": "목동", "price": "7억 2,000", "date": "10.28", "rate": "100%", "isNew": true}, {"name": "대전해모로더센트라", "kind": "매매", "area": "85㎡", "floor": "19층", "dong": "선화동", "price": "6억 5,200", "date": "12.12", "rate": "100.3%", "isNew": true}], "note": "※ 10년 민간임대: 확정 임대가 보증금 7,900~1억 1,000 · 월 28~49만원 (반전세/전세 선택, 2026.12 현장 안내 기준) — 매매가 아님. 중구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 목동더샵리슈빌 7억 2,000 · 10.28 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 1220, "feeShort": "본부 1,220만", "mx": 45.0, "my": 59.0, "short": "성원상떼빌", "stay": true, "mealOk": false, "highFee": true, "pinSub": "10년 민간임대"}, {"id": "553388", "img": "img/apt-3.jpg", "region": "대전", "district": "중구", "districtFull": "대전 중구", "osilCode": "30140", "name": "오룡역 효성해링턴", "type": "아파트", "hot": false, "roles": ["팀원"], "roleText": "팀원", "condChips": ["수수료 530~800만", "일비 1만", "경력무관"], "sub": "계약 수수료 530~800만 · 일비 1만원 · 경력무관", "location": "대전 중구 용두동 722-1 일원", "office": "모델하우스 · 대전 중구 용두동 112-10 (오룡역 오룡약국 옆)", "fee": "530~800만원 (팀장 수수료는 개별 문의)", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 Clk · 시행 (주)와이지개발 · 시공 진흥기업 · 신탁 한국투자부동산신탁", "contactName": "이미경", "contactPhone": "010-9735-0521", "points": ["2029년 6월 준공 예정 · 총 427세대(84 타입) · 지하5층~지상26층 5개동", "계약금 500만원 정액제 · 계약자 축하금 2,000만원+@", "수수료 100% 익일지급 · 개인광고 50% 지원", "모델하우스 오룡역 앞 이전 — 현장이 바로 보임"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553388/", "osil": {"code": "30140", "district": "중구", "districtFull": "대전 중구", "url": "https://osil.kr/?r=30140", "apt": "30140|해링턴플레이스 오룡역", "lat": 36.330529, "lng": 127.406499, "market": {"area": "84㎡", "areaSub": "기준 평형 · 중구", "price": "5억 7,889", "priceSub": "이 현장 분양가 · 84B 최저", "nearby": "7억 2,000", "nearbySub": "비교 단지 · 목동더샵리슈빌", "banner": "💡 목동더샵리슈빌 실거래 대비 약 1억 4,111만원 저렴해요 (-19.6%)", "tone": "low", "rowsTitle": "중구 주요 매매 실거래", "rowsLabel": "84㎡ 최근 12개월 · 최고가순", "rows": [{"name": "목동더샵리슈빌", "kind": "매매", "area": "85㎡", "floor": "24층", "dong": "목동", "price": "7억 2,000", "date": "10.28", "rate": "100%", "isNew": true}, {"name": "대전해모로더센트라", "kind": "매매", "area": "85㎡", "floor": "19층", "dong": "선화동", "price": "6억 5,200", "date": "12.12", "rate": "100.3%", "isNew": true}], "note": "※ 분양가: 2026.3 입주자모집공고 84B 5억 7,889~6억 8,441 · 84A 5억 8,779~6억 9,493 (최고 6억 9,493) · 11월 임의공급(2차) 6억 4,790~6억 8,130 · 계약금 500만원 정액. 중구 84㎡ 최근 12개월 최고 실거래 비교 단지 기준 = 해당 구 아파트 전용 84㎡(80~90㎡) 2026.1~12.18 계약 매매 실거래 최고가 단지(1·2등) · 비교 단지 목동더샵리슈빌 7억 2,000 · 10.28 계약 · 최근 거래는 같은 기준 1·2등 단지의 최고 실거래 · 국토교통부 실거래가 공개시스템 신고분 · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다."}}, "feeMax": 800, "feeShort": "530~800만", "mx": 49.0, "my": 53.0, "short": "오룡역", "stay": false, "mealOk": false, "highFee": false, "pinSub": "인근 실거래대비 -19.6% (1.41억↓)"}];

  var PARTNERS = [
    {
      tag: '온라인 · LMS 광고',
      title: '배너스피드 서포터즈',
      desc: '분양 현장 타깃 LMS · 유튜브 · 포털 노출 패키지. 예산에 맞춰 채널을 섞어 집행합니다.',
      price: '일 1만원~'
    },
    {
      tag: '현수막 · 인쇄물',
      title: '프린트데이',
      desc: '전국 당일 시공 현수막과 리플렛을 24시간 안에 납품합니다.',
      price: '장당 8천원~'
    },
    {
      tag: '콜 배정 · DB',
      title: '콜링크 파트너스',
      desc: '오실 시세에 관심을 보인 유저 기반으로 실계약 중심 상담 콜을 배정합니다.',
      price: '건당 협의'
    },
    {
      tag: '브리핑 · 교육',
      title: '브리핑킷',
      desc: '오실 실거래 데이터를 활용한 현장별 맞춤 브리핑 PDF와 상담 스크립트를 제작합니다.',
      price: '현장당 5만원~'
    }
  ];

  /* osil.kr 지역 피커와 동일한 순서: 전국 + 16개 시·도(광주전남 포함) */
  var REGIONS = ['전국', '서울', '경기', '인천', '부산', '대구', '광주전남', '대전', '울산', '세종', '강원', '충북', '충남', '전북', '경북', '경남', '제주'];
  /* '광주전남'은 광주·전남(통합 이전 명칭 포함) 현장을 모두 포함한다 */
  var REGION_MATCH = { '광주전남': ['광주전남', '광주', '전남'] };
  var ROLES = ['전체', '본부장', '팀장', '팀원'];
  var TAGS = [
    { key: 'all', label: '모든 조건' },
    { key: 'saved', label: '⭐ 관심만' },
    { key: 'high', label: '💰 수수료 1,000만+' },
    { key: 'stay', label: '🛏 숙소비 지원' },
    { key: 'meal', label: '🍱 중식 제공' },
    { key: 'hot', label: '🔥 HOT 현장' }
  ];

  /* ---------------- helpers ---------------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function heartSvg() {
    return '<svg class="ic heart-off" aria-hidden="true"><use href="#i-heart"/></svg><svg class="ic heart-on" aria-hidden="true"><use href="#i-heart-fill"/></svg>';
  }
  function man(n) { return Number(n).toLocaleString('ko-KR') + '만'; }
  function telHref(phone) { return 'tel:' + String(phone || '').replace(/[^0-9+]/g, ''); }

  /* ---------------- site image (inline SVG data URI, 직접 등록 현장용) ---------------- */

  function siteImage(label, from, to, glow) {
    var t = String(label || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    var towers = [
      { x: 86, y: 50, w: 58, h: 84 },
      { x: 152, y: 24, w: 64, h: 110 },
      { x: 224, y: 44, w: 52, h: 90 },
      { x: 284, y: 62, w: 46, h: 72 }
    ];
    var floors = '';
    towers.forEach(function (b) {
      var op = b.y < 30 ? 0.44 : b.y < 50 ? 0.32 : b.y < 60 ? 0.27 : 0.22;
      floors += '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="5" fill="#ffffff" opacity="' + op + '"/>';
      for (var ly = b.y + 20; ly < 118; ly += 12) {
        floors += '<rect x="' + (b.x + 8) + '" y="' + ly + '" width="' + (b.w - 16) + '" height="1.3" rx="0.65" fill="#ffffff" opacity="0.3"/>';
      }
    });
    var svg = '' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice">' +
      '<defs>' +
        '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="' + from + '"/><stop offset="1" stop-color="' + to + '"/>' +
        '</linearGradient>' +
        '<radialGradient id="glow" cx="0.82" cy="0.08" r="0.72">' +
          '<stop offset="0" stop-color="' + glow + '" stop-opacity="0.42"/><stop offset="1" stop-color="' + glow + '" stop-opacity="0"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<rect width="400" height="150" fill="url(#bg)"/>' +
      '<rect width="400" height="150" fill="url(#glow)"/>' +
      '<circle cx="322" cy="34" r="22" fill="#ffffff" opacity="0.12"/>' +
      '<g opacity="0.16" fill="#ffffff">' +
        '<rect x="16" y="92" width="26" height="42" rx="3"/>' +
        '<rect x="48" y="78" width="20" height="56" rx="3"/>' +
        '<rect x="338" y="84" width="24" height="50" rx="3"/>' +
        '<rect x="366" y="98" width="22" height="36" rx="3"/>' +
      '</g>' +
      floors +
      '<path d="M0 126 Q90 116 200 122 T400 118 L400 150 L0 150 Z" fill="#000000" opacity="0.16"/>' +
      '<text x="60" y="139" font-family="Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff" opacity="0.92">' + t + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function makeDefaultImage(name, region) {
    var pal = region === '대구' ? ['#3b1d7a', '#8b5cf6', '#ddd6fe']
      : region === '부산' ? ['#0b4f6c', '#22a6c9', '#a5f3fc']
      : region === '대전' ? ['#0f5f5a', '#2fc4a8', '#99f6e4']
      : ['#1e2f8a', '#5b7cfa', '#c7d2fe'];
    return siteImage((name ? name + ' ' : '단지 ') + '조감도', pal[0], pal[1], pal[2]);
  }

  /* 현장 대표 사진: 등록 현장은 예시 사진(img/), 직접 등록 현장은 첨부/기본 조감도 */
  function sitePhoto(s) {
    if (!s) return '';
    if (s.img) return s.img;
    if (s.image && /^(data:|https?:)/.test(s.image)) return s.image;
    return makeDefaultImage(s.name, s.region);
  }

  /* ---------------- storage ---------------- */

  var KEY = { saved: 'ob.saved.v1', applied: 'ob.applied.v1', custom: 'ob.custom.v1', prefs: 'ob.prefs.v1', auth: 'ob.auth.v1' };

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  var savedIds = readJSON(KEY.saved, []);
  if (!Array.isArray(savedIds)) savedIds = [];
  var applied = readJSON(KEY.applied, {});
  if (!applied || typeof applied !== 'object') applied = {};
  var customSites = readJSON(KEY.custom, []);
  if (!Array.isArray(customSites)) customSites = [];
  var prefs = readJSON(KEY.prefs, {});
  if (!prefs || typeof prefs !== 'object') prefs = {};

  /* ---------------- auth (아이디 + 비밀번호 · 이 브라우저에 SHA-256 해시 저장 · v46) ---------------- */

  var authStore = readJSON(KEY.auth, null);
  if (!authStore || typeof authStore !== 'object') authStore = {};
  if (!Array.isArray(authStore.users)) authStore.users = [];
  var session = (authStore.session && authStore.session.name) ? authStore.session : null;

  /** 아이디 규칙 — 영문 · 숫자 4~20자 */
  var AUTH_ID_RE = /^[A-Za-z0-9]{4,20}$/;
  /** 휴대폰 번호 규칙 — 010은 11자리, 그 밖의 01x는 10~11자리 (하이픈은 입력 시 자동) */
  var AUTH_PHONE_RE = /^01(?:0\d{8}|[1-9]\d{7,8})$/;

  /** 숫자만 남김 — v44 이전 휴대폰 번호(PIN) 계정 호환용 */
  function authNorm(v) { return String(v || '').replace(/[^\d]/g, ''); }
  /** 휴대폰 번호 자동 하이픈 — 010-1234-5678 (11자리 3-4-4, 그 밖의 01x 10자리는 3-3-4) */
  function formatAuthPhone(v) {
    var d = String(v || '').replace(/[^\d]/g, '').slice(0, 11);
    if (d.length <= 3) return d;
    if (d.indexOf('010') === 0) {
      if (d.length <= 7) return d.slice(0, 3) + '-' + d.slice(3);
      return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    }
    if (d.length <= 6) return d.slice(0, 3) + '-' + d.slice(3);
    if (d.length <= 9) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
    return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
  }
  /** 아이디 비교·저장 키 — 대소문자 구분 없이 소문자로 */
  function authIdKey(v) { return String(v || '').trim().toLowerCase(); }
  function saveAuth() { writeJSON(KEY.auth, { users: authStore.users, session: session }); }
  function findAuthUserById(idKey) {
    for (var i = 0; i < authStore.users.length; i++) {
      var u = authStore.users[i];
      if (!u) continue;
      if (u.userId && String(u.userId).toLowerCase() === idKey) return u;
      /* v44 이전 휴대폰 번호 + PIN 계정 — 번호 숫자를 아이디처럼 입력하면 이어서 쓸 수 있다 */
      if (!u.userId && u.phone && authNorm(u.phone) === idKey) return u;
    }
    return null;
  }

  /* PIN 해시 — SHA-256(salt=휴대폰 숫자 + ':' + PIN). 평문 PIN은 어디에도 저장하지 않는다. */
  function sha256Fallback(str) {
    var K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    function rr(x, n) { return (x >>> n) | (x << (32 - n)); }
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 128) bytes.push(c);
      else if (c < 2048) { bytes.push(192 | (c >> 6), 128 | (c & 63)); }
      else { bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63)); }
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    bytes.push(0, 0, 0, 0);
    bytes.push((bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255);
    var w = new Array(64);
    for (var off = 0; off < bytes.length; off += 64) {
      for (var j = 0; j < 16; j++) {
        w[j] = (bytes[off + j * 4] << 24) | (bytes[off + j * 4 + 1] << 16) | (bytes[off + j * 4 + 2] << 8) | bytes[off + j * 4 + 3];
      }
      for (j = 16; j < 64; j++) {
        var s0 = rr(w[j - 15], 7) ^ rr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
        var s1 = rr(w[j - 2], 17) ^ rr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], cc = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (j = 0; j < 64; j++) {
        var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[j] + w[j]) | 0;
        var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
        var maj = (a & b) ^ (a & cc) ^ (b & cc);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0;
        d = cc; cc = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + cc) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = '';
    for (i = 0; i < 8; i++) out += ('00000000' + (H[i] >>> 0).toString(16)).slice(-8);
    return out;
  }
  /* SHA-256(텍스트) — 평문 비밀번호는 어디에도 저장하지 않는다. */
  function authSha256(text) {
    var subtle = typeof crypto !== 'undefined' && crypto.subtle && crypto.subtle.digest;
    if (subtle && typeof TextEncoder !== 'undefined') {
      try {
        return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
          var arr = new Uint8Array(buf), hex = '';
          for (var i = 0; i < arr.length; i++) hex += (arr[i] < 16 ? '0' : '') + arr[i].toString(16);
          return hex;
        }, function () { return sha256Fallback(text); });
      } catch (e) { /* 아래 fallback */ }
    }
    return Promise.resolve(sha256Fallback(text));
  }
  /* v46 아이디 + 비밀번호 해시 — SHA-256('bunyang-id:' + 아이디 소문자 + ':' + 비밀번호) */
  function authHashPw(idKey, pw) { return authSha256('bunyang-id:' + String(idKey) + ':' + String(pw)); }
  /* v44 이전 휴대폰 번호 + 6자리 PIN 계정 호환용 해시 — SHA-256(휴대폰 숫자 + ':' + PIN) */
  function authHashPin(phoneDigits, pin) { return authSha256(String(phoneDigits) + ':' + String(pin)); }

  /* ---------------- Supabase Auth (v53 — 아이디 전용 로그인 · 순수 fetch REST) ----------------
     · 아이디(영문·숫자 4~20자) → 내부 가상 이메일 {아이디 소문자}@bunyanglounge.com
     · 회원가입: POST /auth/v1/signup  → 가입 즉시 access_token 이 오면 profiles 저장 + 로그인
     · 로그인:   POST /auth/v1/token?grant_type=password → profiles(또는 user_metadata) 이름 표시
     · profiles 테이블이 아직 없어도(404/PGRST205) user_metadata 로 회원가입·로그인이 깨지지 않는다. */
  var SB_URL = 'https://ovjqoxxufqnawjijukcs.supabase.co';
  var SB_KEY = 'sb_publishable_itUa_1cQMfrgcSZaIUSrQA_fCW7g1bO';
  var SB_EMAIL_DOMAIN = 'bunyanglounge.com';
  function sbEmail(idKey) { return authIdKey(idKey) + '@' + SB_EMAIL_DOMAIN; }
  function sbHeaders(token) {
    var h = { 'apikey': SB_KEY, 'Content-Type': 'application/json' };
    if (token) h['Authorization'] = 'Bearer ' + token;
    return h;
  }
  function sbReadJson(res) {
    return res.text().then(function (t) {
      try { return t ? JSON.parse(t) : {}; } catch (e) { return {}; }
    });
  }
  function sbErrText(data) {
    if (!data) return '';
    return [data.error_code, data.code, data.msg, data.message, data.error_description, data.error].filter(function (x) { return typeof x === 'string' && x; }).join(' ');
  }
  /** profiles 테이블에서 내 프로필 읽기 — 실패(테이블 없음·RLS 등) 시 null */
  function sbLoadProfile(accessToken, uid) {
    if (!uid) return Promise.resolve(null);
    var url = SB_URL + '/rest/v1/profiles?id=eq.' + encodeURIComponent(uid) + '&select=user_id,name,phone';
    return fetch(url, { headers: sbHeaders(accessToken) }).then(function (res) {
      if (!res.ok) return null;
      return sbReadJson(res).then(function (rows) {
        if (Array.isArray(rows) && rows.length) return rows[0];
        if (rows && typeof rows === 'object' && !Array.isArray(rows) && rows.name) return rows;
        return null;
      });
    }).catch(function () { return null; });
  }
  /** profiles 테이블에 내 프로필 저장 — 실패해도 가입·로그인은 계속(메타데이터에 남음) */
  function sbSaveProfile(accessToken, profile) {
    if (!profile || !profile.uid) return Promise.resolve(false);
    return fetch(SB_URL + '/rest/v1/profiles', {
      method: 'POST',
      headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + accessToken, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
      body: JSON.stringify({ id: profile.uid, user_id: profile.userId, name: profile.name, phone: profile.phone })
    }).then(function (res) {
      if (!res.ok) {
        return sbReadJson(res).then(function (d) {
          try { console.warn('[bunyanglounge] profiles 저장 건너뜀:', res.status, (d && (d.code || d.message)) || ''); } catch (e) {}
          return false;
        });
      }
      return true;
    }).catch(function () { return false; });
  }
  /** 회원가입 — Confirm email 이 켜져 있어 세션이 없으면 { kind: 'confirm' } 로 거절 */
  function sbSignup(rawId, pw, rawName, rawPhone) {
    var phone = formatAuthPhone(rawPhone);
    return fetch(SB_URL + '/auth/v1/signup', {
      method: 'POST',
      headers: sbHeaders(),
      body: JSON.stringify({
        email: sbEmail(rawId),
        password: pw,
        data: { user_id: rawId, name: rawName, phone: phone }
      })
    }).then(function (res) {
      return sbReadJson(res).then(function (data) {
        if (!res.ok) {
          var txt = sbErrText(data);
          if (res.status === 422 || /already|exists/i.test(txt)) return Promise.reject({ kind: 'exists' });
          if (res.status === 429 || /rate|limit/i.test(txt)) return Promise.reject({ kind: 'rate' });
          return Promise.reject({ kind: 'server', detail: txt });
        }
        var sess = (data && data.access_token) ? data : ((data && data.session && data.session.access_token) ? data.session : null);
        if (!sess) return Promise.reject({ kind: 'confirm' });
        var u = sess.user || data.user || {};
        var meta = u.user_metadata || {};
        var profile = {
          uid: u.id || '',
          userId: meta.user_id || rawId,
          name: meta.name || rawName,
          phone: meta.phone || phone
        };
        return sbSaveProfile(sess.access_token, profile).then(function () {
          return { signup: true, session: sess, user: u, profile: profile };
        });
      });
    }).catch(function (e) {
      if (e && e.kind) throw e;
      throw { kind: 'network' };
    });
  }
  /** 로그인 — profiles → user_metadata 순서로 이름·휴대폰 확보 */
  function sbLogin(rawId, pw) {
    return fetch(SB_URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: sbHeaders(),
      body: JSON.stringify({ email: sbEmail(rawId), password: pw })
    }).then(function (res) {
      return sbReadJson(res).then(function (data) {
        if (!res.ok || !data || !data.access_token) {
          var txt = sbErrText(data);
          if (/email_not_confirmed|email not confirmed/i.test(txt)) return Promise.reject({ kind: 'confirm' });
          if (res.status === 400 || res.status === 401 || res.status === 422 || /invalid_credentials/i.test(txt)) return Promise.reject({ kind: 'invalid' });
          if (res.status === 429 || /rate|limit/i.test(txt)) return Promise.reject({ kind: 'rate' });
          return Promise.reject({ kind: 'server', detail: txt });
        }
        var u = data.user || {};
        var meta = u.user_metadata || {};
        return sbLoadProfile(data.access_token, u.id).then(function (row) {
          return {
            signup: false,
            session: data,
            user: u,
            profile: {
              uid: u.id || '',
              userId: (row && row.user_id) || meta.user_id || rawId,
              name: (row && row.name) || meta.name || rawId,
              phone: (row && row.phone) || meta.phone || ''
            }
          };
        });
      });
    }).catch(function (e) {
      if (e && e.kind) throw e;
      throw { kind: 'network' };
    });
  }

  function isSaved(id) { return savedIds.indexOf(id) > -1; }
  function isApplied(id) { return Object.prototype.hasOwnProperty.call(applied, id); }
  function getApplied(id) { return applied[id]; }

  function savePrefs() {
    writeJSON(KEY.prefs, {
      view: state.view,
      region: state.region,
      layout: prefs.layout === 'pc' || prefs.layout === 'mobile' ? prefs.layout : 'auto'
    });
  }

  /* ---------------- state ---------------- */

  var state = {
    view: prefs.view || 'recruit',
    region: normalizeRegion(prefs.region),
    /* v27: 모집분야·조건·정렬 필터 UI 제거 — 저장값과 무관하게 전체·인기순 기본값 유지 */
    role: '전체',
    tag: 'all',
    sort: 'hot',
    q: '',
    mapQ: '',
    mapSel: null,
    selectedId: null,
    calc: { deals: 3, fee: 500, days: 22 },
    mobDetailId: null,
    mobListScroll: 0,
    mobDetailPushed: false
  };
  function allSites() { return customSites.concat(SITES); }
  function findSite(id) {
    if (!id) return null;
    var list = allSites();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function normalizeRegion(r) {
    if (r === '전체') r = '전국'; // v21 이전 저장값 호환
    return REGIONS.indexOf(r) > -1 ? r : '전국';
  }
  function regionMatches(siteRegion, r) {
    if (r === '전국') return true;
    var keys = REGION_MATCH[r];
    if (keys) return keys.indexOf(siteRegion) > -1;
    return siteRegion === r;
  }
  function regionCount(r) {
    var list = allSites();
    if (r === '전국') return list.length;
    return list.filter(function (s) { return regionMatches(s.region, r); }).length;
  }
  function sortLabel() {
    return state.sort === 'fee' ? '수수료 높은 순' : '인기순';
  }
  var OSIL_MAP_REGION = { '서울': 'seoul', '대구': 'daegu', '부산': 'busan', '대전': 'daejeon' };
  /*
   * v52: osil.kr/map 딥링크 — https://osil.kr/map?r={시도 slug}&apt={단지명}&lat={위도}&lng={경도}&lv=5&area={59|84}
   *   · r=시·도 slug(seoul·busan·daegu·daejeon) — 오실 지도가 그 시·도 자료를 연다.
   *   · apt=단지명 — 오실 DB에 있으면 그 단지로 자동 선택·확대(단지 카드 열림), 없으면(오피스텔·신규 분양 등)
   *     lat·lng 좌표로 확대만 이동한다. 현장의 o.apt('코드|이름')는 이름 부분만 넘긴다.
   *   · area=비교 평형 밴드(59·84) — 현장은 비교 rowsLabel 기준, 비교 단지 행은 그 행의 전용면적 기준.
   */
  function osilSidoSlug(site) {
    if (!site) return '';
    var slug = OSIL_MAP_REGION[site.region] || '';
    if (!slug) {
      var gu = String((site.osil && site.osil.code) || '');
      var byCode = { '11': 'seoul', '26': 'busan', '27': 'daegu', '30': 'daejeon' };
      if (/^\d{5}$/.test(gu)) slug = byCode[gu.slice(0, 2)] || '';
    }
    return slug;
  }
  /** 오실 지도 apt 값 — o.apt가 '코드|이름'이면 이름만, 없으면 현장명 */
  function osilAptName(site) {
    var o = (site && site.osil) || {};
    var apt = String(o.apt || '').trim();
    if (apt) return apt.indexOf('|') > -1 ? apt.slice(apt.indexOf('|') + 1).trim() : apt;
    return String((site && site.name) || '').trim();
  }
  /** 전용면적 문자열을 오실 지도 평형 밴드(59 | 84)로 — 없으면 빈 문자열 */
  function osilAreaBand(v) {
    var sqm = marketAreaSqm(v);
    if (sqm === null) return '';
    if (sqm < 70) return '59';
    if (sqm < 105) return '84';
    return '';
  }
  /** 현장의 비교 평형 밴드 — 비교 rowsLabel(예: 84㎡·59㎡) 우선, 없으면 평균·전용면적 */
  function osilSiteAreaBand(site) {
    var m = (site && site.osil && site.osil.market) || null;
    if (!m) return '';
    var band = osilAreaBand(m.rowsLabel);
    if (!band) band = osilAreaBand(m.nearbySub);
    if (!band) band = osilAreaBand(m.area);
    return band;
  }
  /** 현장 '○○구 실거래 지도로 보기 →' — r·apt·lat·lng·lv=5·area를 함께 넘겨 바로 그 현장 위치로 확대 */
  function osilMapUrl(site) {
    var o = (site && site.osil) || {};
    var parts = [];
    var sido = osilSidoSlug(site);
    if (sido) parts.push('r=' + sido);
    var apt = osilAptName(site);
    if (apt) parts.push('apt=' + encodeURIComponent(apt));
    if (typeof o.lat === 'number' && typeof o.lng === 'number') {
      parts.push('lat=' + o.lat, 'lng=' + o.lng);
    }
    parts.push('lv=5');
    var area = osilSiteAreaBand(site);
    if (area) parts.push('area=' + area);
    return 'https://osil.kr/map' + (parts.length ? '?' + parts.join('&') : '');
  }
  /** 비교 단지 행 클릭 — https://osil.kr/map?r={시도}&apt={단지명}&lv=5&area={59|84} */
  function osilRowUrl(site, row) {
    var parts = [];
    var sido = osilSidoSlug(site);
    if (sido) parts.push('r=' + sido);
    parts.push('apt=' + encodeURIComponent(String((row && row.name) || '').trim()));
    parts.push('lv=5');
    var area = osilAreaBand(row && row.area) || osilSiteAreaBand(site);
    if (area) parts.push('area=' + area);
    return 'https://osil.kr/map?' + parts.join('&');
  }

  /* ---------------- layout (PC / 모바일) ---------------- */

  function isPC() { return document.documentElement.getAttribute('data-layout') === 'pc'; }

  function applyAutoLayout() {
    if (prefs.layout === 'pc' || prefs.layout === 'mobile') return;
    var want = window.innerWidth >= 1024 ? 'pc' : 'mobile';
    if (document.documentElement.getAttribute('data-layout') === want) return;
    document.documentElement.setAttribute('data-layout', want);
    hideMobDetail();
    closeDetailModal();
    if (history.state && history.state.mobDetail) {
      try { history.replaceState({}, '', location.pathname); } catch (e) {}
    }
    updateHeaderBits();
    setView(state.view, { keepScroll: true });
  }

  function toggleLayout() {
    var target = isPC() ? 'mobile' : 'pc';
    prefs.layout = target;
    savePrefs();
    document.documentElement.setAttribute('data-layout', target);
    hideMobDetail();
    closeDetailModal();
    if (history.state && history.state.mobDetail) {
      try { history.replaceState({}, '', location.pathname); } catch (e) {}
    }
    updateHeaderBits();
    setView(state.view, { keepScroll: true });
    toast(target === 'mobile' ? '모바일 버전으로 전환했어요' : 'PC 버전으로 전환했어요');
  }

  /* ---------------- toast / overlay ---------------- */

  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 2300);
  }

  var infoOverlay = document.getElementById('infoOverlay');
  var postOverlay = document.getElementById('postOverlay');
  var applyOverlay = document.getElementById('applyOverlay');
  var detailOverlay = document.getElementById('detailOverlay');
  var detailModalBody = document.getElementById('detailModalBody');
  var detailModalCta = document.getElementById('detailModalCta');
  var detailLastFocus = null;

  /* v46: 모달을 열고 닫을 때 세로 스크롤바가 사라지며 생기는 폭(PC 보통 15~17px)만큼
     body 오른쪽에 패딩을 넣어 보정한다. 헤더·본문·가운데 프레임이 1px도 움직이지 않는다. */
  var pageScrollPad = 0;
  function lockPageScroll() {
    var html = document.documentElement;
    if (html.classList.contains('is-locked')) return;
    var sbw = Math.max(0, window.innerWidth - html.clientWidth);
    pageScrollPad = sbw;
    if (sbw > 0) {
      var cur = parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = (cur + sbw) + 'px';
    }
    html.classList.add('is-locked');
  }
  function unlockPageScroll() {
    var html = document.documentElement;
    if (document.querySelector('.overlay.is-open') || state.mobDetailId) return;
    html.classList.remove('is-locked');
    if (pageScrollPad > 0 || document.body.style.paddingRight) {
      document.body.style.paddingRight = '';
      pageScrollPad = 0;
    }
  }
  function openOverlay(el) {
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    lockPageScroll();
  }
  function closeOverlay(el) {
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (el === detailOverlay) {
      // 상세 모달을 닫으면 카드 선택 표시와 딥링크 주소(?site=)를 정리한다
      state.selectedId = null;
      $$('.site-card').forEach(function (c) { c.classList.remove('is-selected'); });
      try {
        if (new URLSearchParams(location.search).get('site')) history.replaceState({}, '', location.pathname);
      } catch (e) {}
      if (detailLastFocus && detailLastFocus.focus) { try { detailLastFocus.focus(); } catch (err) {} }
      detailLastFocus = null;
    }
    if (!document.querySelector('.overlay.is-open')) unlockPageScroll();
  }
  function closeAllOverlays() {
    $$('.overlay.is-open').forEach(closeOverlay);
  }

  /* ---------------- auth UI (로그인: 아이디 + 비밀번호 · 회원가입 1안: 이름·휴대폰·아이디·비밀번호·확인 · v53 Supabase 실연동) ---------------- */

  var authOverlay = document.getElementById('authOverlay');
  var authSheet = authOverlay ? authOverlay.querySelector('.sheet-auth') : null;
  var authBusy = false;
  var authNameInput = document.getElementById('signupName');
  var authPhoneInput = document.getElementById('signupPhone');
  var authIdInput = document.getElementById('loginId');
  var authPwInput = document.getElementById('loginPw');
  var authPwWrap = document.getElementById('authPwWrap');
  var authPwToggle = document.getElementById('authPwToggle');
  var authPwConfirmInput = document.getElementById('signupPwConfirm');
  var authIdHint = document.getElementById('idHint');
  var authPwHint = document.getElementById('pwHint');
  var authSubmit = document.getElementById('authSubmit');
  var authSub = document.getElementById('authSub');
  var authResetRow = document.getElementById('authResetRow');
  var authMode = 'login';

  function showAuthErr(id, msg) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
  }
  function markAuthInvalid(input, on) {
    if (!input) return;
    input.classList.toggle('is-invalid', !!on);
    if (on) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
  function clearAuthInvalid() {
    [authNameInput, authPhoneInput, authIdInput, authPwInput, authPwConfirmInput].forEach(function (el) { markAuthInvalid(el, false); });
  }
  function clearSignupFields() {
    if (authNameInput) authNameInput.value = '';
    if (authPhoneInput) authPhoneInput.value = '';
    if (authPwConfirmInput) authPwConfirmInput.value = '';
  }
  /** 비밀번호 보기/숨기기 눈 아이콘 토글 */
  function setPwVisible(on) {
    if (authPwInput) authPwInput.type = on ? 'text' : 'password';
    if (authPwToggle) {
      authPwToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      authPwToggle.setAttribute('aria-label', on ? '비밀번호 숨기기' : '비밀번호 보기');
      authPwToggle.setAttribute('title', on ? '비밀번호 숨기기' : '비밀번호 보기');
    }
  }
  /** 로그인 / 회원가입 모드에 맞춰 탭·버튼·필드·안내 문구를 바꾼다 (v53 — 가입 여부는 Supabase가 판단) */
  function setAuthMode(mode) {
    authMode = mode === 'signup' ? 'signup' : 'login';
    var signup = authMode === 'signup';
    $$('[data-auth-mode]').forEach(function (b) {
      var on = b.dataset.authMode === authMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('[data-auth-signup-only]').forEach(function (el) { el.hidden = !signup; });
    if (authSheet) authSheet.classList.toggle('is-signup', signup);
    if (authSubmit) authSubmit.textContent = signup ? '회원가입' : '시작하기';
    if (authPwInput) {
      authPwInput.setAttribute('autocomplete', signup ? 'new-password' : 'current-password');
      authPwInput.setAttribute('placeholder', signup ? '사용할 비밀번호 (6자 이상)' : '비밀번호 입력 (6자 이상)');
    }
    if (authNameInput) authNameInput.setAttribute('autocomplete', 'name');
    if (authSub) authSub.textContent = signup ? '간편하게 가입하고 현장을 관리해요' : '오실 실거래 연동 상담사 라운지';
    if (authResetRow) authResetRow.hidden = signup;
    refreshAuthIdState();
  }
  /** 입력한 아이디 힌트 — v53부터 실제 가입 여부는 Supabase Auth가 판단한다 */
  function refreshAuthIdState() {
    if (authIdHint) {
      if (authMode === 'signup') {
        authIdHint.textContent = '필수';
        authIdHint.hidden = false;
        authIdHint.classList.remove('is-bad');
      } else {
        authIdHint.hidden = true;
      }
    }
    if (authPwHint) authPwHint.textContent = '6자 이상';
  }
  function focusAuthFirst() {
    var first = authMode === 'signup' && authNameInput ? authNameInput : authIdInput;
    if (first) { try { first.focus(); } catch (e) {} }
  }
  function openAuthModal(mode) {
    if (!authOverlay) return;
    closeRegionNav();
    showAuthErr('loginErr', '');
    clearAuthInvalid();
    if (authIdInput) authIdInput.value = '';
    if (authPwInput) authPwInput.value = '';
    clearSignupFields();
    setPwVisible(false);
    setAuthMode(mode === 'signup' ? 'signup' : 'login');
    openOverlay(authOverlay);
    var card = authOverlay.querySelector('.auth-card');
    if (card) card.scrollTop = 0;
    /* v52: 회원가입은 이름 칸, 로그인은 아이디 칸에 초기 포커스 */
    focusAuthFirst();
    setTimeout(function () {
      var f = authMode === 'signup' ? authNameInput : authIdInput;
      if (f && document.activeElement !== f) { try { f.focus(); } catch (e) {} }
    }, 40);
  }
  function updateAuthUI() {
    var logged = !!(session && session.name);
    $$('[data-auth-guest]').forEach(function (el) { el.hidden = logged; });
    $$('[data-auth-open]').forEach(function (b) { b.hidden = logged; });
    $$('[data-auth-user]').forEach(function (el) {
      el.hidden = !logged;
      el.title = logged ? '로그인됨' : '';
    });
    $$('[data-auth-name]').forEach(function (el) { el.textContent = logged ? session.name : ''; });
    $$('[data-logout]').forEach(function (b) { b.hidden = !logged; });
    updateAdminUI();
  }
  function finishLogin(msg) {
    saveAuth();
    updateAuthUI();
    if (authOverlay) closeOverlay(authOverlay);
    toast(msg);
  }
  function failPwShake() {
    if (!authPwInput) return;
    authPwInput.value = '';
    if (authPwWrap) {
      authPwWrap.classList.remove('is-shake');
      void authPwWrap.offsetWidth;
      authPwWrap.classList.add('is-shake');
      setTimeout(function () { authPwWrap.classList.remove('is-shake'); }, 420);
    }
    authPwInput.focus();
  }
  /** v53 — Supabase 세션을 localStorage(ob.auth.v1.session)에 캐시해 새로고침해도 로그인 유지 */
  function applySupabaseSession(out, rawId, rawName) {
    var sess = out.session || {};
    var u = out.user || {};
    var profile = out.profile || {};
    var now = new Date().toISOString();
    session = {
      name: profile.name || rawName || rawId,
      userId: profile.userId || rawId,
      phone: profile.phone || '',
      role: 'agent',
      method: 'supabase',
      uid: profile.uid || u.id || '',
      email: u.email || sbEmail(rawId),
      accessToken: sess.access_token || '',
      refreshToken: sess.refresh_token || '',
      expiresAt: sess.expires_at || 0,
      joinedAt: u.created_at || now
    };
    /* v52 이전 이 브라우저에만 있던 사용자 목록은 이름·휴대폰 캐시로만 맞춰 둔다 */
    var local = findAuthUserById(authIdKey(rawId));
    if (local) {
      local.userId = session.userId;
      local.name = session.name;
      local.phone = session.phone;
      local.method = 'supabase';
      delete local.pwHash;
      delete local.pinHash;
    } else {
      authStore.users.push({ userId: session.userId, name: session.name, phone: session.phone, role: 'agent', method: 'supabase', createdAt: now, joinedAt: session.joinedAt });
    }
    if (authIdInput) authIdInput.value = '';
    if (authPwInput) authPwInput.value = '';
    clearSignupFields();
    clearAuthInvalid();
    setPwVisible(false);
    var welcome = out.signup
      ? ((session.name || rawId) + '님, 회원가입 완료!')
      : ((session.name || rawId) + '님, 어서 오세요!');
    finishLogin(welcome);
  }
  function handleAuthErr(err, signupMode) {
    authBusy = false;
    var kind = err && err.kind;
    if (kind === 'exists') {
      showAuthErr('loginErr', '이미 가입된 아이디예요. 로그인 탭에서 로그인해 주세요.');
      markAuthInvalid(authIdInput, true); if (authIdInput) authIdInput.focus();
    } else if (kind === 'confirm') {
      showAuthErr('loginErr', signupMode
        ? '이메일 확인 설정을 꺼야 바로 가입돼요 — Supabase Auth 설정 확인 필요'
        : '이메일 확인 설정이 켜져 있어 로그인할 수 없어요 — Supabase Auth 설정 확인 필요');
    } else if (kind === 'invalid') {
      showAuthErr('loginErr', '아이디 또는 비밀번호가 일치하지 않아요');
      failPwShake();
    } else if (kind === 'rate') {
      showAuthErr('loginErr', '시도가 너무 많아요. 잠시 후 다시 시도해 주세요.');
    } else {
      showAuthErr('loginErr', '서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.');
    }
  }
  function doIdLogin() {
    if (!authIdInput || !authPwInput || authBusy) return;
    showAuthErr('loginErr', '');
    clearAuthInvalid();
    var signupMode = authMode === 'signup';
    var rawName = '', rawPhone = '', pwConfirm = '';
    if (signupMode) {
      rawName = String(authNameInput ? authNameInput.value : '').trim();
      if (!rawName) { showAuthErr('loginErr', '이름을 입력해 주세요.'); markAuthInvalid(authNameInput, true); if (authNameInput) authNameInput.focus(); return; }
      if (rawName.length > 20) { showAuthErr('loginErr', '이름은 20자 이내로 입력해 주세요.'); markAuthInvalid(authNameInput, true); if (authNameInput) authNameInput.focus(); return; }
      rawPhone = String(authPhoneInput ? authPhoneInput.value : '').trim();
      if (!authNorm(rawPhone)) { showAuthErr('loginErr', '휴대폰 번호를 입력해 주세요.'); markAuthInvalid(authPhoneInput, true); if (authPhoneInput) authPhoneInput.focus(); return; }
      if (!AUTH_PHONE_RE.test(authNorm(rawPhone))) {
        showAuthErr('loginErr', '휴대폰 번호를 010-1234-5678 형식으로 입력해 주세요.'); markAuthInvalid(authPhoneInput, true); if (authPhoneInput) authPhoneInput.focus(); return;
      }
    }
    var rawId = String(authIdInput.value || '').trim();
    if (!rawId) { showAuthErr('loginErr', '아이디를 입력해 주세요.'); markAuthInvalid(authIdInput, true); authIdInput.focus(); return; }
    if (!AUTH_ID_RE.test(rawId)) {
      showAuthErr('loginErr', '아이디는 영문·숫자 4~20자로 입력해 주세요.'); markAuthInvalid(authIdInput, true); authIdInput.focus(); return;
    }
    var pw = String(authPwInput.value || '');
    if (pw.length < 6) {
      showAuthErr('loginErr', '비밀번호는 6자 이상 입력해 주세요.'); markAuthInvalid(authPwInput, true); authPwInput.focus(); return;
    }
    if (signupMode) {
      pwConfirm = String(authPwConfirmInput ? authPwConfirmInput.value : '');
      if (!pwConfirm) {
        showAuthErr('loginErr', '비밀번호 확인을 입력해 주세요.'); markAuthInvalid(authPwConfirmInput, true); if (authPwConfirmInput) authPwConfirmInput.focus(); return;
      }
      if (pwConfirm !== pw) {
        showAuthErr('loginErr', '비밀번호가 일치하지 않아요. 다시 확인해 주세요.'); markAuthInvalid(authPwConfirmInput, true); if (authPwConfirmInput) authPwConfirmInput.focus(); return;
      }
    }
    authBusy = true;
    var idKey = authIdKey(rawId);
    var job = signupMode ? sbSignup(rawId, pw, rawName, rawPhone) : sbLogin(rawId, pw);
    job.then(function (out) {
      authBusy = false;
      applySupabaseSession(out, rawId, rawName);
    }, function (err) {
      /* v53: v52 이전 이 브라우저 전용 계정(같은 아이디·비밀번호)은 Supabase 계정으로 자동 이관 */
      if (!signupMode && err && err.kind === 'invalid') {
        var local = findAuthUserById(idKey);
        if (local && local.pwHash) {
          authHashPw(idKey, pw).then(function (hash) {
            if (hash === local.pwHash) {
              authBusy = true;
              sbSignup(rawId, pw, local.name || rawId, local.phone || '').then(function (out) {
                authBusy = false;
                applySupabaseSession(out, rawId, local.name || rawId);
              }, function (e2) {
                if (e2 && e2.kind === 'exists') e2 = { kind: 'invalid' };
                handleAuthErr(e2, false);
              });
            } else {
              handleAuthErr(err, signupMode);
            }
          });
          return;
        }
      }
      handleAuthErr(err, signupMode);
    });
  }
  function resetAuthPw() {
    if (!authIdInput) return;
    showAuthErr('loginErr', '');
    var rawId = String(authIdInput.value || '').trim();
    if (!rawId) {
      showAuthErr('loginErr', '초기화할 아이디를 먼저 입력해 주세요.');
      authIdInput.focus(); return;
    }
    if (!AUTH_ID_RE.test(rawId)) {
      showAuthErr('loginErr', '아이디는 영문·숫자 4~20자로 입력해 주세요.'); authIdInput.focus(); return;
    }
    /* v53: 비밀번호는 Supabase Auth가 관리하므로 이 브라우저에서 초기화할 수 없다 */
    showAuthErr('loginErr', '비밀번호 찾기는 준비 중이에요. 회원가입 탭에서 새 아이디로 가입해 주세요.');
    if (authPwInput) authPwInput.focus();
  }
  function doLogout() {
    session = null;
    saveAuth();
    updateAuthUI();
    toast('로그아웃됐어요');
  }

  /* ---------------- 관리자 회원 목록 (v56 — asdf3866 전용 · Supabase profiles) ---------------- */

  var ADMIN_USER_ID = 'asdf3866';
  var adminOverlay = document.getElementById('adminMembersOverlay');
  var adminCountEl = document.getElementById('adminMembersCount');
  var adminListEl = document.getElementById('adminMembersList');
  var adminNoticeEl = document.getElementById('adminMembersNotice');
  var adminSearchEl = document.getElementById('adminMembersSearch');
  var adminRefreshBtn = document.getElementById('adminMembersRefresh');
  var adminCsvBtn = document.getElementById('adminMembersCsv');
  var adminState = { rows: [], loaded: false, loading: false, error: '', q: '', reqId: 0 };

  /** 관리자 판별 — 로그인 세션 아이디가 asdf3866이고 Supabase access_token이 있을 때만 */
  function isAdminSession() {
    return !!(session && authIdKey(session.userId) === ADMIN_USER_ID && session.accessToken);
  }
  function updateAdminUI() {
    var admin = isAdminSession();
    $$('[data-admin-only]').forEach(function (el) { el.hidden = !admin; });
    if (!admin && adminOverlay && adminOverlay.classList.contains('is-open')) closeOverlay(adminOverlay);
  }
  /** 가입일 표시 — 한국 시간(UTC+9) 기준 YYYY-MM-DD HH:mm */
  function adminFmtDate(v) {
    if (!v) return '-';
    var d = new Date(v);
    if (isNaN(d.getTime())) return String(v);
    var k = new Date(d.getTime() + 9 * 60 * 60 * 1000);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return k.getUTCFullYear() + '-' + p(k.getUTCMonth() + 1) + '-' + p(k.getUTCDate()) + ' ' + p(k.getUTCHours()) + ':' + p(k.getUTCMinutes());
  }
  function adminPhoneDigits(v) { return String(v || '').replace(/[^\d+]/g, ''); }
  function adminSetNotice(text) {
    if (!adminNoticeEl) return;
    adminNoticeEl.textContent = text || '';
    adminNoticeEl.hidden = !text;
  }
  function adminFilteredRows() {
    var q = String(adminState.q || '').trim().toLowerCase();
    if (!q) return adminState.rows;
    var qDigits = q.replace(/[^\d]/g, '');
    return adminState.rows.filter(function (r) {
      var name = String(r.name || '').toLowerCase();
      var uid = String(r.user_id || '').toLowerCase();
      var phone = String(r.phone || '').toLowerCase();
      if (name.indexOf(q) > -1 || uid.indexOf(q) > -1 || phone.indexOf(q) > -1) return true;
      if (qDigits && phone.replace(/[^\d]/g, '').indexOf(qDigits) > -1) return true;
      return false;
    });
  }
  function adminRowHTML(r) {
    var name = esc(r.name || '(이름 없음)');
    var uid = esc(r.user_id || '—');
    var phoneRaw = String(r.phone || '').trim();
    var phoneCell = phoneRaw
      ? '<a class="admin-phone" href="tel:' + esc(adminPhoneDigits(phoneRaw)) + '">' + esc(phoneRaw) + '</a>' +
        '<button class="admin-copy" type="button" data-admin-copy="' + esc(phoneRaw) + '" aria-label="연락처 복사" title="연락처 복사">📋</button>'
      : '<span class="admin-muted">—</span>';
    return '<div class="admin-row">' +
      '<div class="admin-cell admin-cell-name"><span class="admin-m-label">이름</span><span class="admin-name">' + name + '</span></div>' +
      '<div class="admin-cell admin-cell-id"><span class="admin-m-label">아이디</span><span class="admin-id">' + uid + '</span></div>' +
      '<div class="admin-cell admin-cell-phone"><span class="admin-m-label">연락처</span><span class="admin-phone-wrap">' + phoneCell + '</span></div>' +
      '<div class="admin-cell admin-cell-date"><span class="admin-m-label">가입일</span><span class="admin-date">' + esc(adminFmtDate(r.created_at)) + '</span></div>' +
    '</div>';
  }
  function renderAdminMembers() {
    if (!adminListEl) return;
    if (adminCountEl) adminCountEl.textContent = '총 ' + adminState.rows.length + '명';
    if (adminState.loading && !adminState.rows.length) {
      adminListEl.innerHTML = '<div class="admin-empty">회원 목록을 불러오는 중…</div>';
      return;
    }
    if (adminState.error && !adminState.rows.length) {
      adminListEl.innerHTML = '<div class="admin-empty admin-empty-err">회원 목록을 불러오지 못했어요.<br>' + esc(adminState.error) + '</div>';
      return;
    }
    if (!adminState.rows.length) {
      adminListEl.innerHTML = '<div class="admin-empty">아직 조회된 회원이 없어요.</div>';
      return;
    }
    var rows = adminFilteredRows();
    if (!rows.length) {
      adminListEl.innerHTML = '<div class="admin-empty">검색 결과가 없어요.</div>';
      return;
    }
    adminListEl.innerHTML =
      '<div class="admin-head-row" aria-hidden="true">' +
        '<div class="admin-cell admin-cell-name">이름</div>' +
        '<div class="admin-cell admin-cell-id">아이디</div>' +
        '<div class="admin-cell admin-cell-phone">연락처</div>' +
        '<div class="admin-cell admin-cell-date">가입일</div>' +
      '</div>' +
      rows.map(adminRowHTML).join('');
  }
  function loadAdminMembers() {
    if (!isAdminSession()) return;
    var reqId = ++adminState.reqId;
    adminState.loading = true;
    adminState.error = '';
    adminSetNotice('');
    renderAdminMembers();
    var url = SB_URL + '/rest/v1/profiles?select=user_id,name,phone,created_at&order=created_at.desc';
    fetch(url, { headers: sbHeaders(session.accessToken) }).then(function (res) {
      return sbReadJson(res).then(function (data) {
        if (reqId !== adminState.reqId) return;
        adminState.loading = false;
        if (!res.ok || !Array.isArray(data)) {
          var detail = sbErrText(data) || ('HTTP ' + res.status);
          adminState.rows = [];
          if (res.status === 401) {
            adminState.error = '로그인 세션이 만료됐을 수 있어요. 로그아웃 후 다시 로그인해 주세요.';
          } else if (res.status === 403 || /permission|policy|row-level|42501/i.test(detail)) {
            adminState.error = '회원 목록을 조회할 권한이 아직 없어요.';
            adminSetNotice('Supabase 관리자 조회 SQL 정책(profiles_admin_read)이 아직 적용되지 않았을 수 있어요. 정책을 적용하면 모든 회원이 여기에 표시돼요.');
          } else {
            adminState.error = '불러오기 오류 (' + detail + ')';
          }
          renderAdminMembers();
          return;
        }
        adminState.rows = data;
        adminState.loaded = true;
        if (data.length <= 1) {
          adminSetNotice('지금은 ' + (data.length === 1 ? '본인 계정 1명만' : '회원 0명만') + ' 조회됐어요. Supabase 관리자 조회 SQL 정책(profiles_admin_read)이 아직 적용되지 않았을 수 있어요. 정책을 적용하면 모든 회원이 여기에 표시돼요.');
        }
        renderAdminMembers();
      });
    }).catch(function () {
      if (reqId !== adminState.reqId) return;
      adminState.loading = false;
      adminState.rows = [];
      adminState.error = '서버에 연결할 수 없어요. 잠시 후 새로고침해 주세요.';
      renderAdminMembers();
    });
  }
  function openAdminMembers() {
    if (!isAdminSession() || !adminOverlay) return;
    closeRegionNav();
    adminState.q = '';
    if (adminSearchEl) adminSearchEl.value = '';
    openOverlay(adminOverlay);
    renderAdminMembers();
    loadAdminMembers();
    setTimeout(function () { if (adminSearchEl && document.activeElement !== adminSearchEl) { try { adminSearchEl.focus(); } catch (e) {} } }, 40);
  }
  function adminCsvCell(v) {
    var s = String(v == null ? '' : v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }
  function downloadAdminCsv() {
    if (!adminState.rows.length) { toast('다운로드할 회원이 없어요'); return; }
    var lines = [['이름', '아이디', '연락처', '가입일'].join(',')];
    adminState.rows.forEach(function (r) {
      lines.push([
        adminCsvCell(r.name), adminCsvCell(r.user_id), adminCsvCell(r.phone), adminCsvCell(adminFmtDate(r.created_at))
      ].join(','));
    });
    /* 엑셀에서 한글이 깨지지 않도록 UTF-8 BOM(\uFEFF) 포함 */
    var csv = '\uFEFF' + lines.join('\r\n') + '\r\n';
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    var now = new Date();
    var k = new Date(now.getTime() + 9 * 60 * 60 * 1000);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    var stamp = k.getUTCFullYear() + '-' + p(k.getUTCMonth() + 1) + '-' + p(k.getUTCDate());
    var a = document.createElement('a');
    var objUrl = URL.createObjectURL(blob);
    a.href = objUrl;
    a.download = '분양라운지-회원목록-' + stamp + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { try { URL.revokeObjectURL(objUrl); } catch (e) {} }, 1000);
    toast('CSV 파일을 내려받았어요');
  }
  function copyAdminPhone(v) {
    var text = String(v || '').trim();
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('연락처를 복사했어요'); }, function () { toast(text); });
      return;
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      toast('연락처를 복사했어요');
    } catch (e) { toast(text); }
  }

  /* ---------------- actions ---------------- */

  function toggleSave(id) {
    var idx = savedIds.indexOf(id);
    if (idx > -1) {
      savedIds.splice(idx, 1);
      toast('관심 현장에서 뺐어요');
    } else {
      savedIds.push(id);
      toast('관심 현장에 담았어요 ⭐');
    }
    writeJSON(KEY.saved, savedIds);
    refreshAfterChange();
  }

  function shareSite(site) {
    if (!site) return;
    var url = location.origin + location.pathname + '?site=' + encodeURIComponent(site.id);
    var text = site.name + ' · ' + site.roleText + ' 모집 | ' + site.districtFull;
    if (navigator.share) {
      navigator.share({ title: '분양라운지', text: text, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('현장 링크를 복사했어요'); }, function () { toast(url); });
    } else {
      toast('이 현장 주소: ?site=' + site.id);
    }
  }

  /* ---------------- header bits ---------------- */

  function updateHeaderBits() {
    var favCount = allSites().filter(function (s) { return isSaved(s.id); }).length;
    var on = state.tag === 'saved';
    var mobFav = document.getElementById('favToggleMob');
    if (mobFav) { mobFav.classList.toggle('on', on); mobFav.setAttribute('aria-pressed', String(on)); }
    var listFav = document.getElementById('favToggleList');
    if (listFav) { listFav.classList.toggle('on', on); listFav.setAttribute('aria-pressed', String(on)); }
    $$('.fav-toggle .fav-count').forEach(function (c) { c.textContent = favCount; });
    var mapBtn = document.getElementById('btnMapPc');
    if (mapBtn) {
      var mapOn = state.view === 'map';
      mapBtn.classList.toggle('is-active', mapOn);
      mapBtn.setAttribute('aria-pressed', String(mapOn));
    }
    syncRegionNav();
  }

  function regionNavPanelHTML() {
    var allCnt = regionCount('전국');
    var allActive = state.region === '전국';
    var items = REGIONS.slice(1).map(function (r) {
      var active = state.region === r;
      var cnt = regionCount(r);
      var zero = cnt === 0;
      return '<button class="regionnav-item' + (active ? ' is-active' : '') + (zero ? ' is-zero' : '') + '" type="button" role="option" aria-selected="' + active + '" data-region="' + esc(r) + '">' +
        '<span class="regionnav-item-name">' + esc(r) + '</span>' +
        '<span class="regionnav-item-cnt' + (zero ? ' is-zero' : '') + '">' + cnt + '</span>' +
        '</button>';
    }).join('');
    return '' +
      '<div class="regionnav-head">' +
        '<div class="regionnav-head-l"><span class="regionnav-title">지역 선택</span><span class="regionnav-now">지금 · <b>' + esc(state.region) + '</b></span></div>' +
        '<button class="regionnav-close" type="button" data-regionnav-close="1" aria-label="지역 선택 닫기">✕</button>' +
      '</div>' +
      '<button class="regionnav-all' + (allActive ? ' is-active' : '') + '" type="button" role="option" aria-selected="' + allActive + '" data-region="전국">' +
        '<span class="regionnav-all-name">전국 전체</span>' +
        '<span class="regionnav-all-cnt">' + allCnt + '개 현장</span>' +
      '</button>' +
      '<div class="regionnav-grid" aria-label="16개 시·도">' + items + '</div>';
  }

  function syncRegionNav() {
    var panelHtml = regionNavPanelHTML();
    $$('.regionnav').forEach(function (nav) {
      var label = nav.querySelector('[data-region-label]');
      if (label) label.textContent = state.region;
      var panel = nav.querySelector('.regionnav-panel');
      if (panel) panel.innerHTML = panelHtml;
      var btn = nav.querySelector('[data-regionnav-toggle]');
      if (btn && panel) btn.setAttribute('aria-expanded', String(!panel.hidden));
    });
  }

  function closeRegionNav() {
    $$('.regionnav-panel').forEach(function (p) { p.hidden = true; });
    $$('[data-regionnav-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  }

  function syncSearchUI() {
    var pc = document.getElementById('searchInputPc');
    var mob = document.getElementById('searchInputMob');
    if (pc) {
      pc.value = state.q;
      var wrap = pc.closest('.csearch');
      if (wrap) wrap.classList.toggle('has-value', !!state.q);
    }
    if (mob) mob.value = state.q;
    var mc = document.getElementById('clearSearchMob');
    if (mc) mc.style.display = state.q ? '' : 'none';
  }

  function onSearchInput(value) {
    if (state.view !== 'recruit') {
      state.view = 'recruit';
      savePrefs();
      setView('recruit', { keepScroll: true });
    }
    state.q = value;
    syncSearchUI();
    renderList();
  }

  function toggleFavOnly() {
    if (state.view !== 'recruit') setView('recruit', { keepScroll: true });
    state.tag = state.tag === 'saved' ? 'all' : 'saved';
    savePrefs();
    applyFiltersUI();
  }

  /* ---------------- best strip (자동 흐름) ---------------- */

  function bestScore(s) {
    return (s.hot ? 40 : 0) + Math.min(s.feeMax || 0, 3000) / 100 + (s.stay ? 4 : 0) + (s.mealOk ? 4 : 0);
  }

  /** '8억 3,500' → 83500(만원) · '43억' → 430000 · 숫자가 없으면 null */
  function marketWonMan(v) {
    var s = String(v || '').replace(/,/g, '');
    var eok = s.match(/(\d+(?:\.\d+)?)\s*억/);
    var rest = eok ? s.slice(eok.index + eok[0].length) : s;
    var man = rest.match(/(\d+(?:\.\d+)?)/);
    if (!eok && !man) return null;
    return (eok ? Math.round(parseFloat(eok[1]) * 10000) : 0) + (man ? Math.round(parseFloat(man[1])) : 0);
  }
  /**
   * 베스트 카드 오른쪽 배지 (v46) — HOT 자리.
   * 현장의 분양가(market.price)와 비교 실거래가(market.nearby)가 모두 숫자로 있고
   * 상세 배너가 '실거래 대비 저렴'(tone: low)으로 안내하는 현장만 실제 차이를 계산해
   * '시세대비 -X.X억'으로 보여 준다. 계산할 수 없으면(임대·전세·현장 문의 등) 기존 HOT 등 태그를 그대로 둔다.
   */
  /** 문자열에서 '36㎡' 같은 전용면적 숫자만 뽑는다. 없으면 null. */
  function marketAreaSqm(v) {
    var mm = String(v || '').match(/(\d+(?:\.\d+)?)\s*㎡/);
    return mm ? parseFloat(mm[1]) : null;
  }
  /**
   * 분양가 - 비교 실거래가(만원). 실제 두 값이 숫자이고 상세 배너가 '실거래 대비 저렴'(tone: low)로 안내하는 현장만 계산한다.
   * v50 비교 기준(부동산 업계 실무):
   *   ① 84㎡ 주거용 오피스텔 ↔ 59㎡ 아파트 — 순수 오피스텔이라도 전용면적이 74~94㎡(84㎡급 주거용 오피스텔)이고
   *      비교 아파트 면적이 55~65㎡(59㎡급)이면, 주거용 오피스텔은 발코니 서비스 면적이 없어 아파트 전용 59㎡와
   *      실사용 면적이 비슷하므로 정상 비교로 통과시킨다(예: 아뜰리에933 84.61㎡ ↔ 아파트 59㎡).
   *   ② 일반 규칙 — 아파트(또는 아파트·오피스텔 혼합 단지)는 현장 전용면적과 비교 면적 차이가 10㎡ 미만이면 통과.
   *   ③ 계속 제외 — 소형 오피스텔·면적 급이 안 맞는 교차 비교(예: 왕십리역 어반홈스 36㎡ ↔ 아파트 59㎡)나
   *      면적을 확인할 수 없는 오피스텔은 null을 돌려 시세대비 배지·저렴 표시에서 뺀다.
   */
  function siteMarketDiff(s) {
    var m = (s && s.osil && s.osil.market) || null;
    if (!m || m.tone !== 'low') return null;
    var tp = String((s && s.type) || '');
    var isOfficetelOnly = tp.indexOf('오피스텔') >= 0 && tp.indexOf('아파트') < 0;
    var myArea = marketAreaSqm(m.area);
    if (isOfficetelOnly) {
      var siteArea = marketAreaSqm(m.priceSub);
      if (siteArea !== null) myArea = siteArea;
    }
    var cmpArea = marketAreaSqm(m.rowsLabel);
    if (cmpArea === null) cmpArea = marketAreaSqm(m.nearbySub);
    if (isOfficetelOnly) {
      var officetel84VsApt59 = myArea !== null && cmpArea !== null &&
        myArea >= 74 && myArea <= 94 && cmpArea >= 55 && cmpArea <= 65;
      if (!officetel84VsApt59) return null;
    } else if (myArea !== null && cmpArea !== null && Math.abs(myArea - cmpArea) >= 10) {
      return null;
    }
    var p = marketWonMan(m.price), n = marketWonMan(m.nearby);
    if (p === null || n === null || p <= 0 || n <= 0) return null;
    var diffMan = p - n; // 음수 = 비교 실거래가보다 싸다
    var eok = Math.round(Math.abs(diffMan) / 1000) / 10; // 억 단위 · 소수 1자리
    if (eok < 0.1) return null;
    return { sign: diffMan < 0 ? '-' : '+', eok: eok.toFixed(1), up: diffMan > 0 };
  }
  function bestTagHTML(s) {
    var d = siteMarketDiff(s);
    if (d) {
      return '<span class="tag mkt' + (d.up ? ' up' : ' down') + '">시세대비 <b>' + d.sign + d.eok + '억</b></span>';
    }
    return '<span class="tag' + (s.hot ? ' warm' : '') + '">' + (s.hot ? 'HOT' : s.stay ? '숙소비' : s.mealOk ? '중식' : esc(s.region)) + '</span>';
  }
  /** 일반 현장 카드 하단 1줄 안내 (v47) — 시세 차이가 계산되는 현장만 '시세대비 -X.X억 저렴합니다 · 보기 →' 슬림형, 아니면 기존 안내 문구 그대로 */
  function cPointHTML(s) {
    var d = siteMarketDiff(s);
    if (d) {
      return '<div class="c-point is-deal' + (d.up ? ' is-up' : '') + '">' +
        '<span class="cp-badge">시세대비 ' + d.sign + d.eok + '억</span> ' +
        '<span class="cp-txt">' + (d.up ? '높습니다' : '저렴합니다') + '</span>' +
        '<span class="cp-go">보기 →</span>' +
        '</div>';
    }
    var pm = (s && s.osil && s.osil.market) || null;
    var pa = pm ? marketAreaSqm(pm.rowsLabel) : null;
    if (pa === null && pm) pa = marketAreaSqm(pm.nearbySub);
    if (pa === null && pm) pa = marketAreaSqm(pm.area);
    var areaTxt = (pa !== null ? pa : 84) + '㎡';
    return '<div class="c-point">오실 지역 실거래 · ' + esc(s.district || s.region) + ' ' + esc(areaTxt) + ' 최고 실거래 비교 단지와 최근 거래를 확인하세요 <span class="go">→</span></div>';
  }

  function bestCardHTML(s, i, dup) {
    return '' +
      '<button class="best-card" type="button" data-open="' + esc(s.id) + '"' +
        (dup ? ' tabindex="-1" aria-hidden="true" data-dup="1"' : '') + '>' +
      '  <div class="best-thumb"><img src="' + esc(sitePhoto(s)) + '" alt="' + esc(s.name) + ' 예시 사진" loading="lazy" decoding="async" /></div>' +
      '  <div class="best-rank"><span class="rank-badge">BEST ' + (i + 1) + '</span>' + esc(s.region) + ' · ' + esc(s.district || '') + '</div>' +
      '  <div class="best-name">' + esc(s.name) + ' ' + esc(s.roleText) + ' 모집</div>' +
      '  <div class="best-meta">' + esc(s.type) + ' · ' + esc(s.sub) + '</div>' +
      '  <div class="best-foot">' +
      '    <span class="fee">' + esc(s.feeShort || '수수료 협의') + '</span>' +
      '    ' + bestTagHTML(s) +
      '  </div>' +
      '</button>';
  }

  function bestHTML(list) {
    // 현재 필터(지역·모집분야·조건·검색어)로 걸러진 현장 중에서만 상위 3곳을 뽑는다.
    var best = (list || []).slice().sort(function (a, b) { return bestScore(b) - bestScore(a); }).slice(0, 3);
    if (!best.length) return '';
    // 복제 카드(무한 루프용)는 initBestStrip()에서 실제 폭을 재고 필요할 때만 붙인다.
    var run = best.map(function (s, i) { return bestCardHTML(s, i, false); }).join('');
    return '' +
      '<div class="section-head">' +
      '  <h2 class="section-title">🔥 오늘의 베스트 현장</h2>' +
      '  <div class="best-head-tools">' +
      '    <span class="section-sub">수수료 · 조건 종합</span>' +
      '    <div class="best-nav" role="group" aria-label="베스트 현장 좌우 이동">' +
      '      <button class="best-nav-btn" type="button" data-best-nav="-1" aria-label="이전 베스트 현장">‹</button>' +
      '      <button class="best-nav-btn" type="button" data-best-nav="1" aria-label="다음 베스트 현장">›</button>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="best-strip" id="bestStrip" data-best-count="' + best.length + '" aria-label="오늘의 베스트 현장 목록">' + run + '</div>';
  }

  var BEST_SPEED = 44;
  var bestStrip = null;
  var bestRaf = 0;
  var bestLastTs = 0;
  var bestFlags = { hover: false, touch: false, focus: false, drag: false };
  var bestDrag = null;
  var bestSuppressClickUntil = 0;
  var bestSmoothUntil = 0;
  var bestWheelUntil = 0;
  var bestTouchTimer = 0;
  var bestWindowBound = false;
  var bestAcc = 0;

  function bestReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function bestSetCount() {
    if (!bestStrip) return 0;
    return parseInt(bestStrip.getAttribute('data-best-count'), 10) || 0;
  }
  function bestWrapWidth() {
    if (!bestStrip) return 0;
    var n = bestSetCount();
    var kids = bestStrip.children;
    if (!n || kids.length < n + 1) return 0;
    return kids[n].offsetLeft - kids[0].offsetLeft;
  }
  function bestNormalize(force) {
    if (!bestStrip) return;
    if (!force && Date.now() < bestSmoothUntil) return;
    var wrap = bestWrapWidth();
    if (wrap <= 0) return;
    var x = bestStrip.scrollLeft;
    if (x >= wrap) bestStrip.scrollLeft = x - wrap;
    else if (x < 0) bestStrip.scrollLeft = x + wrap;
  }
  function bestPaused() {
    return bestFlags.hover || bestFlags.touch || bestFlags.focus || bestFlags.drag ||
      document.hidden || Date.now() < bestWheelUntil || bestReducedMotion();
  }
  function bestFrame(ts) {
    bestRaf = 0;
    if (!bestStrip || !bestStrip.isConnected) { bestStrip = null; return; }
    var dt = bestLastTs ? Math.min(80, ts - bestLastTs) : 16;
    bestLastTs = ts;
    if (!bestPaused() && Date.now() >= bestSmoothUntil) {
      bestAcc += (BEST_SPEED * dt) / 1000;
      var stepPx = Math.floor(bestAcc);
      if (stepPx > 0) {
        bestAcc -= stepPx;
        bestStrip.scrollLeft = bestStrip.scrollLeft + stepPx;
      }
    }
    bestNormalize(false);
    bestRaf = requestAnimationFrame(bestFrame);
  }
  function bestStep() {
    if (!bestStrip) return 0;
    var card = bestStrip.querySelector('.best-card');
    if (!card) return 0;
    var gap = parseFloat(getComputedStyle(bestStrip).columnGap);
    if (!isFinite(gap) || gap < 0) gap = 9;
    return card.offsetWidth + gap;
  }
  function bestGo(dir) {
    if (!bestStrip || bestStrip.classList.contains('is-static')) return;
    var step = bestStep();
    if (!step) return;
    var wrap = bestWrapWidth();
    if (dir < 0 && wrap > 0 && bestStrip.scrollLeft < step) {
      bestStrip.scrollLeft = bestStrip.scrollLeft + wrap;
    }
    bestSmoothUntil = Date.now() + 700;
    bestStrip.scrollTo({
      left: bestStrip.scrollLeft + step * dir,
      behavior: bestReducedMotion() ? 'auto' : 'smooth'
    });
  }
  // 지금 화면 폭에서 카드가 넘치는지 재고, 필요할 때만 복제 카드를 붙인다.
  // 3곳 이상은 PC에서도 기존처럼 자동 흐름을 이어 가고, 1~2곳이 한 화면에 다 들어가면
  // 복제·자동 흐름을 멈추고 좌우 버튼을 숨긴다.
  function bestApplyOverflow() {
    if (!bestStrip || !bestStrip.isConnected) return false;
    var n = bestSetCount();
    $$('.best-card[data-dup]', bestStrip).forEach(function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    var originals = $$('.best-card:not([data-dup])', bestStrip);
    if (!originals.length) return false;
    var fits = bestStrip.scrollWidth <= bestStrip.clientWidth + 1;
    var loop = n >= 3 || !fits;
    if (loop) {
      originals.forEach(function (card) {
        var clone = card.cloneNode(true);
        clone.setAttribute('data-dup', '1');
        clone.setAttribute('tabindex', '-1');
        clone.setAttribute('aria-hidden', 'true');
        bestStrip.appendChild(clone);
      });
    }
    bestStrip.classList.toggle('is-static', !loop);
    $$('[data-best-nav]').forEach(function (btn) { btn.hidden = !loop; });
    return loop;
  }

  function bestSyncOverflow() {
    if (!bestStrip || !bestStrip.isConnected) return;
    var loop = bestApplyOverflow();
    if (!loop) {
      if (bestRaf) { cancelAnimationFrame(bestRaf); bestRaf = 0; }
      bestStrip.scrollLeft = 0;
    } else if (!bestRaf) {
      bestLastTs = 0;
      bestAcc = 0;
      bestRaf = requestAnimationFrame(bestFrame);
    }
  }

  function initBestStrip() {
    if (bestRaf) { cancelAnimationFrame(bestRaf); bestRaf = 0; }
    if (bestTouchTimer) { clearTimeout(bestTouchTimer); bestTouchTimer = 0; }
    bestFlags = { hover: false, touch: false, focus: false, drag: false };
    bestDrag = null;
    bestLastTs = 0;
    bestAcc = 0;
    bestStrip = document.getElementById('bestStrip');
    if (!bestStrip) return;

    $$('[data-best-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        bestGo(parseInt(btn.getAttribute('data-best-nav'), 10) < 0 ? -1 : 1);
      });
    });

    bestStrip.addEventListener('mouseenter', function () { bestFlags.hover = true; });
    bestStrip.addEventListener('mouseleave', function () { bestFlags.hover = false; });
    bestStrip.addEventListener('focusin', function () { bestFlags.focus = true; });
    bestStrip.addEventListener('focusout', function () { bestFlags.focus = false; });

    bestStrip.addEventListener('touchstart', function () {
      bestFlags.touch = true;
      if (bestTouchTimer) { clearTimeout(bestTouchTimer); bestTouchTimer = 0; }
    }, { passive: true });
    function bestTouchEnd() {
      if (bestTouchTimer) clearTimeout(bestTouchTimer);
      bestTouchTimer = setTimeout(function () { bestFlags.touch = false; bestTouchTimer = 0; }, 900);
    }
    bestStrip.addEventListener('touchend', bestTouchEnd, { passive: true });
    bestStrip.addEventListener('touchcancel', bestTouchEnd, { passive: true });

    bestStrip.addEventListener('wheel', function () { bestWheelUntil = Date.now() + 900; }, { passive: true });

    bestStrip.addEventListener('pointerdown', function (e) {
      if (bestStrip.classList.contains('is-static')) return;
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      bestDrag = { startX: e.clientX, baseLeft: bestStrip.scrollLeft, moved: 0 };
    });
    bestStrip.addEventListener('pointermove', function (e) {
      if (!bestDrag || e.pointerType !== 'mouse') return;
      var moved = Math.abs(e.clientX - bestDrag.startX);
      if (moved > bestDrag.moved) bestDrag.moved = moved;
      if (bestDrag.moved <= 3) return;
      bestFlags.drag = true;
      bestStrip.classList.add('is-dragging');
      var target = bestDrag.baseLeft - (e.clientX - bestDrag.startX);
      var wrap = bestWrapWidth();
      if (wrap > 0) {
        while (target < 0) { target += wrap; bestDrag.baseLeft += wrap; }
        while (target >= wrap) { target -= wrap; bestDrag.baseLeft -= wrap; }
      }
      bestStrip.scrollLeft = target;
      if (e.cancelable) e.preventDefault();
    });

    if (!bestWindowBound) {
      bestWindowBound = true;
      var endDrag = function () {
        if (!bestDrag) return;
        var moved = bestDrag.moved;
        bestDrag = null;
        bestFlags.drag = false;
        if (bestStrip) bestStrip.classList.remove('is-dragging');
        if (moved > 6) bestSuppressClickUntil = Date.now() + 400;
      };
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
    }

    bestStrip.addEventListener('click', function (e) {
      if (Date.now() < bestSuppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    if (bestApplyOverflow()) bestRaf = requestAnimationFrame(bestFrame);
  }

  /* ---------------- HTML pieces ---------------- */

  function heroHTML() {
    return '' +
      '<a class="hero mob-only" href="' + esc(NATIONAL.url) + '" target="_blank" rel="noopener" aria-label="오실 오늘의 실거래 — osil.kr 열기">' +
      '  <img class="osil-logo" src="img/osil-mark.png?v=36" width="32" height="32" alt="오실" decoding="async" />' +
      '  <span class="hero-body">' +
      '    <span class="hero-t">오실 오늘의 실거래</span>' +
      '    <span class="hero-s hero-date">' + esc(NATIONAL.date) + ' 새벽 공개 · 최근 3일 새 공개 ' + esc(NATIONAL.newCount) + '건 · 신고가 ' + esc(NATIONAL.newHigh) + '건</span>' +
      '    <span class="hero-s dim">현장 상담할 때 바로 꺼내 보는 전국 아파트 실거래가·분양권·입주물량 실시간 지도 <span class="hero-go">오실로 바로가기 →</span></span>' +
      '  </span>' +
      '</a>';
  }

  function bannerHTML() {
    return '' +
      '<a class="osil-banner pc-only" href="' + esc(NATIONAL.url) + '" target="_blank" rel="noopener" style="margin-bottom:12px">' +
      '  <img class="osil-logo" src="img/osil-mark.png?v=36" width="40" height="40" alt="오실" loading="lazy" decoding="async" />' +
      '  <span class="osil-banner-txt">' +
      '    <strong>오늘 실거래, 오실에서 확인</strong>' +
      '    <span class="osil-banner-date">' + esc(NATIONAL.date) + ' 새벽 공개 · 최근 3일 새 공개 ' + esc(NATIONAL.newCount) + '건 · 신고가 ' + esc(NATIONAL.newHigh) + '건</span>' +
      '    <span>현장 상담할 때 바로 꺼내 보는 전국 아파트 실거래가·분양권·입주물량 실시간 지도</span>' +
      '  </span>' +
      '  <span class="arrow">오실로 바로가기 →</span>' +
      '</a>';
  }

  function searchBarHTML() {
    return '' +
      '<div class="csearch pc-only" role="search">' +
      '  <svg class="csearch-ico" aria-hidden="true"><use href="#i-search"/></svg>' +
      '  <input id="searchInputPc" type="search" inputmode="search" autocomplete="off" placeholder="현장명 · 지역 · 모집분야 검색" aria-label="현장 검색" />' +
      '  <button class="csearch-clear" id="clearSearchPc" type="button" aria-label="검색어 지우기">✕</button>' +
      '</div>';
  }

  function cardHTML(s) {
    var fav = isSaved(s.id);
    var appliedNow = isApplied(s.id);
    var chips = [
      '<span class="chip2 region">' + esc(s.districtFull) + '</span>',
      '<span class="chip2 role">' + esc(s.roleText) + '</span>'
    ].concat((s.condChips || []).slice(0, 2).map(function (c) { return '<span class="chip2">' + esc(c) + '</span>'; })).join('');
    return '' +
      '<article class="site-card' + (isPC() && state.selectedId === s.id ? ' is-selected' : '') + (appliedNow ? ' is-applied' : '') + '" role="button" tabindex="0" data-open="' + esc(s.id) + '" aria-label="' + esc(s.name + ' ' + s.roleText + ' 모집 상세 보기') + '">' +
      '  <div class="card-thumb"><img src="' + esc(sitePhoto(s)) + '" alt="' + esc(s.name) + ' 예시 사진" loading="lazy" decoding="async" /></div>' +
      '  <div class="card-top">' +
      '    <div class="card-info">' +
      '      <div class="card-badges">' +
             (s.hot ? '<span class="badge hot">HOT</span>' : '') +
             '<span class="badge blue">' + esc(s.type || '아파트') + '</span>' +
             (appliedNow ? '<span class="badge good">지원완료</span>' : '') +
             (fav ? '<span class="badge gray">관심</span>' : '') +
      '      </div>' +
      '      <h3 class="card-title">' + esc(s.name) + ' <span class="card-role">' + esc(s.roleText) + ' 모집</span></h3>' +
      '      <div class="card-sub">' + esc(s.sub) + '</div>' +
      '    </div>' +
      '    <button class="heart-btn' + (fav ? ' on' : '') + '" type="button" data-fav="' + esc(s.id) + '" aria-label="관심현장 ' + (fav ? '빼기' : '담기') + '" aria-pressed="' + fav + '">' + heartSvg() + '</button>' +
      '  </div>' +
      '  <div class="chips">' + chips + '</div>' +
      '  ' + cPointHTML(s) +
      '</article>';
  }

  function cardsHTML(list) {
    if (!list.length) {
      if (state.region !== '전국' && regionCount(state.region) === 0) {
        return '' +
          '<div class="empty empty-region">' +
          '  <div class="empty-ico" aria-hidden="true">📍</div>' +
          '  <div class="empty-title">선택한 지역에 등록된 현장이 아직 없어요</div>' +
          '  <div class="empty-sub"><b>' + esc(state.region) + '</b> 지역에 분양 현장이 등록되면 여기에 바로 보여요.</div>' +
          '  <button class="empty-all-btn" type="button" data-region="전국">전체 지역 보기</button>' +
          '</div>';
      }
      var msg = '조건에 맞는 현장이 없어요. 필터를 하나 풀어보세요.';
      if (state.tag === 'saved') msg = '관심현장이 없어요. 카드의 ♡를 눌러 현장을 담아보세요.';
      else if (state.q) msg = '검색어에 맞는 현장이 없어요.';
      return '<div class="empty">' + esc(msg) + '</div>';
    }
    return list.map(cardHTML).join('');
  }

  function filteredSites() {
    var q = state.q.toLowerCase();
    var list = allSites().filter(function (s) {
      if (state.region !== '전국' && !regionMatches(s.region, state.region)) return false;
      if (state.role !== '전체' && (s.roles || []).indexOf(state.role) === -1) return false;
      if (state.tag === 'saved' && !isSaved(s.id)) return false;
      if (state.tag === 'high' && !(s.feeMax >= 1000)) return false;
      if (state.tag === 'stay' && !s.stay) return false;
      if (state.tag === 'meal' && !s.mealOk) return false;
      if (state.tag === 'hot' && !s.hot) return false;
      if (q) {
        var hay = [s.name, s.region, s.district, s.districtFull, s.type, s.roleText, (s.roles || []).join(' '),
          (s.condChips || []).join(' '), s.location, (s.points || []).join(' '), s.sub].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    if (state.sort === 'fee') {
      list.sort(function (a, b) { return (b.feeMax || 0) - (a.feeMax || 0); });
    } else {
      list.sort(function (a, b) { return (b.hot ? 1 : 0) - (a.hot ? 1 : 0) || (b.feeMax || 0) - (a.feeMax || 0); });
    }
    return list;
  }

  function renderList() {
    var list = filteredSites();
    var holder = document.getElementById('list');
    if (holder) holder.innerHTML = cardsHTML(list);
    var bestSec = document.getElementById('bestSection');
    if (bestSec) {
      bestSec.innerHTML = bestHTML(list);
      initBestStrip();
    }
    var counter = document.getElementById('resultCount');
    if (counter) counter.innerHTML = '현장 <b>' + list.length + '</b>곳';
    var sl = document.getElementById('sortLabel');
    if (sl) sl.textContent = sortLabel();
    updateHeaderBits();
  }

  function applyFiltersUI() {
    $$('.rtab').forEach(function (b) {
      var on = b.dataset.region === state.region;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    $$('.role-chip').forEach(function (b) {
      var on = b.dataset.role === state.role;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $$('[data-tag]').forEach(function (b) { b.classList.toggle('is-active', b.dataset.tag === state.tag); });
    updateHeaderBits();
    renderList();
  }

  /* ---------------- detail ---------------- */

  function osilRowHtml(site, r) {
    var price = r.kind === '월세' ? esc(r.price) : esc(r.price) + '원';
    var rate = (r.rate && r.rate !== '—') ? '고점대비 ' + esc(r.rate) : '';
    return '' +
      '<a class="w-row" href="' + esc(osilRowUrl(site, r)) + '" target="_blank" rel="noopener" title="오실 실거래 지도에서 ' + esc(r.name) + ' 보기">' +
      '  <div class="w-row-main">' +
      '    <div class="w-name">' + esc(r.name) + (r.isNew ? ' <em class="bd-new">신고가</em>' : '') + '</div>' +
      '    <div class="w-meta">' + esc(r.kind) + ' · 전용 ' + esc(r.area) + ' · ' + esc(r.floor) + ' · ' + esc(r.date) + ' 계약 · ' + esc(r.dong) + '</div>' +
      '  </div>' +
      '  <div class="w-row-right"><div class="w-price">' + price + '</div>' + (rate ? '<div class="w-rate">' + rate + '</div>' : '') + '</div>' +
      '  <span class="w-go" aria-hidden="true">→</span>' +
      '</a>';
  }

  /** 순수 오피스텔(아파트가 아닌 오피스텔) 현장인지. 아파트·오피스텔 혼합 단지는 false. */
  function isOfficetelOnlySite(s) {
    var tp = String((s && s.type) || '');
    return tp.indexOf('오피스텔') >= 0 && tp.indexOf('아파트') < 0;
  }
  /**
   * 84㎡ 외 순수 오피스텔(예: 왕십리역 어반홈스 전용 36㎡) 기본 안내 배너 (v50 · 1안 파란 정보 배너).
   * 시세대비 비교 대상이 아닌 순수 오피스텔(siteMarketDiff === null)은 상세 시트에서 항상 이 두 줄 안내를 보여 준다.
   * 84㎡ 주거용 오피스텔(전용 74~94㎡ ↔ 아파트 55~65㎡)과 아파트·혼합 단지는 기존 market.banner를 그대로 쓴다.
   */
  function officetelInfoBannerHTML() {
    return '<span class="wb-line1">ℹ️ 오피스텔 실거래 정보가 정확하지 않습니다</span>' +
      '<span class="wb-line2">주변 아파트 시세는 참고용으로만 확인해 주세요</span>';
  }
  function marketBannerHTML(s, m) {
    if (isOfficetelOnlySite(s) && !siteMarketDiff(s)) {
      return { tone: 'info', html: officetelInfoBannerHTML() };
    }
    return { tone: (m && m.tone) || 'info', html: esc((m && m.banner) || '') };
  }
  function widgetHTML(s) {
    if (!s.osil) {
      return '' +
        '<section class="widget" aria-label="오실 현장 주변 실거래">' +
        '  <div class="w-head"><div class="w-title">오실 현장 주변 실거래</div><div class="w-date">' + esc(NATIONAL.date) + ' 새벽 공개</div></div>' +
        '  <div class="w-body">' +
        '    <p class="w-empty">직접 등록한 현장은 행정구역 코드가 없어 오실 실거래 위젯이 자동 연결되지 않아요. 오실에서 실제 주변 시세를 확인해 보세요.</p>' +
        '    <a class="btn-gold" href="' + esc(osilMapUrl(s)) + '" target="_blank" rel="noopener">오실 실거래 지도로 보기 →</a>' +
        '    <p class="w-note">※ 국토교통부 실거래가 공개시스템 신고분(' + esc(NATIONAL.period) + ' 계약) · 오실(osil.kr).</p>' +
        '  </div>' +
        '</section>';
    }
    var o = s.osil;
    var m = o.market;
    if (!m) {
      return '' +
        '<section class="widget" aria-label="오실 현장 주변 실거래">' +
        '  <div class="w-head"><div class="w-title">오실 현장 주변 실거래</div><div class="w-date">' + esc(NATIONAL.date) + ' 새벽 공개</div></div>' +
        '  <div class="w-body">' +
        '    <p class="w-empty">이 현장의 인근 시세 자료는 아직 없어요. 오실에서 실제 주변 시세를 확인해 보세요.</p>' +
        '    <a class="btn-gold" href="' + esc(osilMapUrl(s)) + '" target="_blank" rel="noopener">오실 실거래 지도로 보기 →</a>' +
        '    <p class="w-note">※ 국토교통부 실거래가 공개시스템 신고분(' + esc(NATIONAL.period) + ' 계약) · 오실(osil.kr).</p>' +
        '  </div>' +
        '</section>';
    }
    var rows = (m.rows || []).map(function (r) { return osilRowHtml(s, r); }).join('');
    var priceCls = (m.price && m.price.length > 9) ? ' class="is-long"' : '';
    var banner = marketBannerHTML(s, m);
    return '' +
      '<section class="widget" aria-label="오실 현장 주변 실거래">' +
      '  <div class="w-head"><div class="w-title">오실 현장 주변 실거래</div><div class="w-date">' + esc(NATIONAL.date) + ' 새벽 공개</div></div>' +
      '  <div class="w-body">' +
      '    <div class="kpis">' +
      '      <div class="kpi"><b>' + esc(m.area) + '</b><span>' + esc(m.areaSub) + '</span></div>' +
      '      <div class="kpi"><b' + priceCls + '>' + esc(m.price) + '</b><span>' + esc(m.priceSub) + '</span></div>' +
      '      <div class="kpi"><b>' + esc(m.nearby) + '</b><span>' + esc(m.nearbySub) + '</span></div>' +
      '    </div>' +
      '    <div class="w-banner is-' + esc(banner.tone) + '">' + banner.html + '</div>' +
      '    <div class="w-label"><span>' + esc(m.rowsTitle || '해당 구 주요 단지 실거래') + '</span><span class="w-label-r">' + esc(m.rowsLabel) + '</span></div>' +
           rows +
      '    <a class="btn-gold" href="' + esc(osilMapUrl(s)) + '" target="_blank" rel="noopener">' + esc(o.district) + ' 실거래 지도로 보기 →</a>' +
      '    <p class="w-note">' + esc(m.note) + '</p>' +
      '  </div>' +
      '</section>';
  }

  function callBtnHTML(s) {
    if (s.contactPhone && s.contactPhone.replace(/[^0-9+]/g, '')) {
      return '<a class="btn-call" href="' + esc(telHref(s.contactPhone)) + '" aria-label="' + esc(s.name + ' 전화 문의 ' + s.contactPhone) + '"><svg class="ic" aria-hidden="true"><use href="#i-phone"/></svg>전화 문의</a>';
    }
    return '<button class="btn-call" type="button" data-nophone="1"><svg class="ic" aria-hidden="true"><use href="#i-phone"/></svg>전화 문의</button>';
  }

  function detailHtml(s, opts) {
    opts = opts || {};
    var appliedNow = isApplied(s.id);
    var rec = getApplied(s.id);
    var who = '';
    if (appliedNow && rec && typeof rec === 'object') {
      who = (rec.name ? esc(rec.name) : '') + (rec.role ? ' · ' + esc(rec.role) : '');
    }
    var points = (s.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    var saved = isSaved(s.id);
    return '' +
      '<div class="d-hero"><img src="' + esc(sitePhoto(s)) + '" alt="' + esc(s.name) + ' 예시 사진" decoding="async" /></div>' +
      '<div class="badges">' +
        (s.hot ? '<span class="bd bd-hot">HOT 현장</span>' : '') +
        '<span class="bd bd-type">' + esc(s.type || '아파트') + '</span>' +
        '<span class="bd bd-region">' + esc(s.districtFull) + '</span>' +
        (appliedNow ? '<span class="bd bd-good">지원 완료</span>' : '') +
      '</div>' +
      '<h2 class="d-title" id="' + esc(opts.titleId || 'detailTitle') + '">' + esc(s.name) + '<br>' + esc(s.roleText) + ' 모집</h2>' +
      '<p class="d-sub">' + esc(s.sub) + '</p>' +
      '<div class="info-box">' +
        '<div class="info-row"><span class="info-k">현장 위치</span><span class="info-v">' + esc(s.location) + '<small>' + esc(s.office || '') + '</small></span></div>' +
        '<div class="info-row"><span class="info-k">모집 분야</span><span class="info-v">' + esc(s.roleText) + '</span></div>' +
        '<div class="info-row"><span class="info-k">근무 조건</span><span class="info-v">' + esc(s.fee) + '<small>일비 ' + esc(s.dayPay) + ' · 숙소비 ' + esc(s.stayPay) + ' · ' + esc(s.career) + '</small></span></div>' +
      '</div>' +
      '<section class="points">' +
        '<h2>현장 특징</h2><ul>' + points + '</ul>' +
        '<p class="org-line">' + esc(s.org) + (s.posted ? ' · 공고 ' + esc(s.posted) : '') + '</p>' +
      '</section>' +
      widgetHTML(s) +
      (appliedNow ? '<div class="applied-note">✓ 지원 완료' + (who ? ' · ' + who : '') + (rec && rec.msg ? ' — ' + esc(rec.msg) : '') + '</div>' : '') +
      '<div class="panel-tools">' +
        '<button class="btn-line' + (saved ? ' on' : '') + '" type="button" data-fav-id="' + esc(s.id) + '" aria-pressed="' + saved + '">' + heartSvg() + '<span>' + (saved ? '관심 해제' : '관심 담기') + '</span></button>' +
        '<button class="btn-line" type="button" data-share-id="' + esc(s.id) + '">공유</button>' +
      '</div>';
  }

  function detailCtaHTML(s) {
    var appliedNow = isApplied(s.id);
    return callBtnHTML(s) +
      '<button class="btn-apply' + (appliedNow ? ' is-done' : '') + '" type="button" data-apply="' + esc(s.id) + '">' + (appliedNow ? '✓ 지원 완료 · 수정' : '지원하기') + '</button>';
  }

  function fillDetailModal(id) {
    var s = findSite(id);
    if (!s) return false;
    if (detailModalBody) detailModalBody.innerHTML = detailHtml(s);
    if (detailModalCta) detailModalCta.innerHTML = detailCtaHTML(s);
    return true;
  }

  function openDetailModal(id) {
    var s = findSite(id);
    if (!s) return;
    state.selectedId = id;
    if (!fillDetailModal(id)) return;
    $$('.site-card').forEach(function (c) { c.classList.toggle('is-selected', c.dataset.open === id); });
    if (detailOverlay && detailOverlay.classList.contains('is-open')) {
      if (detailModalBody) detailModalBody.scrollTop = 0;
      return;
    }
    detailLastFocus = document.activeElement;
    openOverlay(detailOverlay);
    if (detailModalBody) detailModalBody.scrollTop = 0;
    var closeBtn = detailOverlay ? detailOverlay.querySelector('.close-btn') : null;
    if (closeBtn) setTimeout(function () { try { closeBtn.focus(); } catch (e) {} }, 30);
  }

  function closeDetailModal() {
    if (detailOverlay && detailOverlay.classList.contains('is-open')) closeOverlay(detailOverlay);
  }

  function selectSite(id, userAction) {
    var s = findSite(id);
    if (!s) return;
    state.selectedId = id;
    if (isPC()) openDetailModal(id);
    else openMobDetail(id);
  }

  /* ---------------- mobile detail screen ---------------- */

  function renderMobDetail(id) {
    var s = findSite(id);
    if (!s) return;
    var body = document.getElementById('mobDetailBody');
    if (body) body.innerHTML = detailHtml(s);
    var fav = isSaved(id);
    var favBtn = document.getElementById('mobFav');
    if (favBtn) {
      favBtn.classList.toggle('on', fav);
      favBtn.setAttribute('aria-pressed', String(fav));
      favBtn.setAttribute('aria-label', '관심현장 ' + (fav ? '빼기' : '담기'));
    }
    var call = document.getElementById('mobCall');
    if (call) {
      if (s.contactPhone && s.contactPhone.replace(/[^0-9+]/g, '')) {
        call.setAttribute('href', telHref(s.contactPhone));
        call.removeAttribute('data-nophone');
        call.setAttribute('aria-label', s.name + ' 전화 문의 ' + s.contactPhone);
      } else {
        call.setAttribute('href', '#');
        call.setAttribute('data-nophone', '1');
      }
    }
    var applyBtn = document.getElementById('mobApply');
    if (applyBtn) {
      var appliedNow = isApplied(id);
      applyBtn.textContent = appliedNow ? '✓ 지원 완료 · 수정' : '지원하기';
      applyBtn.classList.toggle('is-done', appliedNow);
      applyBtn.setAttribute('data-apply', id);
    }
  }

  function openMobDetail(id, opts) {
    var s = findSite(id);
    if (!s) return;
    opts = opts || {};
    if (!state.mobDetailId) state.mobListScroll = window.scrollY || 0;
    state.mobDetailId = id;
    state.selectedId = id;
    renderMobDetail(id);
    var el = document.getElementById('mobDetail');
    if (el) { el.hidden = false; el.scrollTop = 0; }
    lockPageScroll();
    var url = location.pathname + '?site=' + encodeURIComponent(id);
    try {
      if (opts.replace) { history.replaceState({ mobDetail: id }, '', url); state.mobDetailPushed = false; }
      else { history.pushState({ mobDetail: id }, '', url); state.mobDetailPushed = true; }
    } catch (e) { /* ignore */ }
  }

  function hideMobDetail() {
    var el = document.getElementById('mobDetail');
    state.mobDetailId = null;
    if (el && !el.hidden) {
      el.hidden = true;
      window.scrollTo(0, state.mobListScroll || 0);
    }
    unlockPageScroll();
  }

  function closeMobDetail() {
    if (!state.mobDetailId) return;
    if (state.mobDetailPushed && history.state && history.state.mobDetail) {
      state.mobDetailPushed = false;
      history.back();
      return;
    }
    hideMobDetail();
    if (history.state && history.state.mobDetail) {
      try { history.replaceState({}, '', location.pathname); } catch (e) {}
    }
  }

  /* ---------------- apply modal ---------------- */

  var applySiteId = null;

  function openApplyModal(id) {
    var s = findSite(id);
    if (!s) return;
    applySiteId = id;
    var title = document.getElementById('applyTitle');
    if (title) title.textContent = s.name + ' · ' + s.roleText + ' 모집';
    var roleSel = document.getElementById('applyRole');
    var roles = (s.roles && s.roles.length) ? s.roles : ['팀원'];
    if (roleSel) {
      roleSel.innerHTML = roles.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + '</option>'; }).join('') +
        '<option value="기타">기타 · 협의</option>';
    }
    var form = document.getElementById('applyForm');
    var rec = getApplied(id);
    if (form) {
      form.reset();
      if (rec && typeof rec === 'object') {
        form.elements.name.value = rec.name || '';
        form.elements.phone.value = rec.phone || '';
        form.elements.msg.value = rec.msg || '';
        if (roleSel) {
          var has = roles.indexOf(rec.role) > -1;
          roleSel.value = has ? rec.role : '기타';
        }
      } else {
        if (roleSel) roleSel.value = roles[0];
        if (typeof rec === 'string') form.elements.msg.value = rec;
      }
    }
    var err = document.getElementById('applyErr');
    if (err) err.hidden = true;
    var formEl = document.getElementById('applyForm');
    var doneEl = document.getElementById('applyDone');
    if (formEl) formEl.hidden = false;
    if (doneEl) doneEl.hidden = true;
    openOverlay(applyOverlay);
    setTimeout(function () { try { if (form && form.elements.name) form.elements.name.focus(); } catch (e) {} }, 40);
  }

  function submitApply(ev) {
    ev.preventDefault();
    var s = findSite(applySiteId);
    if (!s) return;
    var form = document.getElementById('applyForm');
    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.trim();
    var role = form.elements.role.value;
    var msg = form.elements.msg.value.trim();
    var err = document.getElementById('applyErr');
    if (!name || !phone) {
      if (err) {
        err.textContent = !name && !phone ? '이름과 연락처를 입력해 주세요.' : (!name ? '이름을 입력해 주세요.' : '연락처를 입력해 주세요.');
        err.hidden = false;
      }
      if (!name) form.elements.name.focus(); else form.elements.phone.focus();
      return;
    }
    if (err) err.hidden = true;
    var rec = { id: s.id, site: s.name, role: role, name: name, phone: phone, msg: msg, savedAt: new Date().toISOString() };
    applied[s.id] = rec;
    writeJSON(KEY.applied, applied);
    showApplyDone(s, rec);
    refreshAfterChange();
    toast('지원서를 저장했어요');
  }

  function showApplyDone(s, rec) {
    var doneText = document.getElementById('doneText');
    if (doneText) doneText.textContent = s.name + ' · ' + rec.role + ' 지원서를 이 브라우저에 저장했어요.';
    var doneBox = document.getElementById('doneBox');
    if (doneBox) {
      doneBox.innerHTML =
        '<div><b>' + esc(rec.name) + '</b> · ' + esc(rec.role) + '</div>' +
        '<div>' + esc(rec.phone) + '</div>' +
        (rec.msg ? '<div style="margin-top:4px;color:var(--quiet)">' + esc(rec.msg) + '</div>' : '');
    }
    var doneCall = document.getElementById('doneCall');
    if (doneCall) {
      if (s.contactPhone && s.contactPhone.replace(/[^0-9+]/g, '')) {
        doneCall.setAttribute('href', telHref(s.contactPhone));
        doneCall.textContent = '전화 문의하기 · ' + (s.contactName ? s.contactName + ' ' : '') + s.contactPhone;
      } else {
        doneCall.setAttribute('href', '#');
        doneCall.setAttribute('data-nophone', '1');
        doneCall.textContent = '등록된 전화번호 없음';
      }
    }
    var formEl = document.getElementById('applyForm');
    var doneEl = document.getElementById('applyDone');
    if (formEl) formEl.hidden = true;
    if (doneEl) doneEl.hidden = false;
  }

  /* ---------------- views ---------------- */

  function footerHTML() {
    return '' +
      '<footer class="footer">' +
      '  <div class="footer-actions">' +
      '    <button class="footer-install" type="button" data-install="1">⬇ 홈 화면에 앱으로 설치</button>' +
      '    <button class="footer-post" type="button" data-post="1">＋ 현장 등록</button>' +
      '    <button class="footer-layout mob-only" type="button" data-layout-toggle="1">🖥 PC 버전으로 보기</button>' +
      '  </div>' +
      '  <div class="footer-links">' +
      '    <a href="' + esc(NATIONAL.url) + '" target="_blank" rel="noopener">오실 실거래가</a>' +
      '    <a href="https://www.bunyangline.com" target="_blank" rel="noopener">분양라인 공고</a>' +
      '    <button type="button" data-info="1">이용안내</button>' +
      '    <a href="https://github.com/asdf386666-commits/osil-bunyang" target="_blank" rel="noopener">소스</a>' +
      '  </div>' +
      '  <div class="footer-brand"><span class="dot"></span>분양라운지</div>' +
      '  <p>현장 공고는 분양라인(bunyangline.com) 공개 공고(2026.12.18 확인)를 정리했고, 실거래 데이터는 오실(osil.kr)이 공개하는 국토교통부 실거래 신고 자료(' + esc(NATIONAL.period) + ' 계약 · ' + esc(NATIONAL.date) + ' 새벽 공개)를 기준으로 안내합니다. 신고 지연·정정으로 실제와 다를 수 있으며 투자 권유가 아닌 참고 자료입니다.<br />© 2026 분양라운지.</p>' +
      '</footer>';
  }

  function renderRecruit() {
    content.innerHTML = '' +
      '<div class="view">' +
      '  <div class="recruit-layout">' +
      '    <div class="recruit-left">' +
             heroHTML() +
      '      <div class="pc-only">' + searchBarHTML() + bannerHTML() + '</div>' +
      '      <div id="bestSection"></div>' +
      '      <div class="result-line"><span id="resultCount"></span><span id="sortLabel"></span></div>' +
      '      <section class="cards" id="list" aria-label="현장 목록"></section>' +
             footerHTML() +
      '    </div>' +
      '  </div>' +
      '</div>';
    renderList();
    syncSearchUI();
  }

  /* ---------------- map (전체화면 카카오지도 · osil.kr/map 스타일) ---------------- */

  var KAKAO_APPKEY = '35a23b7ddfc23ccc1138c6d9f0ddc055';
  var mapState = { maps: null, map: null, overlays: [], ready: false, loading: false, failed: false };
  var kakaoLoadPromise = null;

  function siteCoords(s) {
    var o = s && s.osil;
    if (o && typeof o.lat === 'number' && typeof o.lng === 'number') return { lat: o.lat, lng: o.lng };
    return null;
  }

  function mapPins() {
    var list = allSites().filter(function (s) { return !!siteCoords(s); });
    if (state.region !== '전국') list = list.filter(function (s) { return regionMatches(s.region, state.region); });
    var q = (state.mapQ || '').trim().toLowerCase();
    if (q) {
      list = list.filter(function (s) {
        return [s.name, s.region, s.district || '', s.districtFull || '', s.type || '', s.short || '', s.feeShort || ''].join(' ').toLowerCase().indexOf(q) > -1;
      });
    }
    return list;
  }

  function loadKakaoSdk() {
    if (window.kakao && window.kakao.maps && typeof window.kakao.maps.load === 'function') {
      return new Promise(function (resolve, reject) {
        try { window.kakao.maps.load(function () { resolve(window.kakao.maps); }); }
        catch (e) { reject(e); }
      });
    }
    if (kakaoLoadPromise) return kakaoLoadPromise;
    kakaoLoadPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://dapi.kakao.com/v2/maps/sdk.js?appkey=' + KAKAO_APPKEY + '&autoload=false';
      s.async = true;
      s.onload = function () {
        if (window.kakao && window.kakao.maps && typeof window.kakao.maps.load === 'function') {
          window.kakao.maps.load(function () { resolve(window.kakao.maps); });
        } else { reject(new Error('kakao maps unavailable')); }
      };
      s.onerror = function () { reject(new Error('kakao sdk blocked')); };
      document.head.appendChild(s);
    });
    kakaoLoadPromise.catch(function () { kakaoLoadPromise = null; });
    return kakaoLoadPromise;
  }

  function initKakaoMap(maps) {
    var el = document.getElementById('kakaoMap');
    if (!el) return;
    mapState.maps = maps;
    if (mapState.map) {
      try { mapState.map.relayout(); } catch (e) {}
      mapState.ready = true;
      return;
    }
    el.innerHTML = '';
    mapState.map = new maps.Map(el, { center: new maps.LatLng(36.3, 127.8), level: 13, draggable: true, scrollwheel: true });
    try { mapState.map.addControl(new maps.ZoomControl(), maps.ControlPosition.RIGHT); } catch (e) {}
    mapState.ready = true;
    mapState.failed = false;
  }

  function clearMapOverlays() {
    mapState.overlays.forEach(function (ov) { try { ov.setMap(null); } catch (e) {} });
    mapState.overlays = [];
  }

  /* v57: 핀 금액 표시 — '수수료' 배지를 따로 세우고 금액은 '수수료' 글자를 뺀 값만 보여 준다.
     (예: feeShort '530~800만' → 수수료 배지 + '530~800만' / '수수료 협의' → '협의') */
  function mapPinFee(s) {
    var f = String((s && s.feeShort) || '수수료 협의').replace(/^수수료\s*/, '').trim();
    return f || '협의';
  }

  function updateMapOverlays(pins) {
    clearMapOverlays();
    if (!mapState.ready || !mapState.map || !mapState.maps) return;
    var maps = mapState.maps;
    pins.forEach(function (s) {
      var c = siteCoords(s);
      if (!c) return;
      var on = s.id === state.mapSel;
      var fee = mapPinFee(s);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kmap-pin' + (s.hot ? ' is-hot' : '') + (on ? ' is-selected' : '');
      btn.setAttribute('data-map-pin', s.id);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', s.name + ' 수수료 ' + fee + ' 현장 상세 열기');
      btn.innerHTML = '<span class="kmap-pin-card">' +
          '<span class="kmap-pin-name">' + esc(s.name || s.short || '') + '</span>' +
          '<span class="kmap-pin-mid"><span class="kmap-pin-fee-tag">수수료</span><span class="kmap-pin-fee">' + esc(fee) + '</span></span>' +
          (s.pinSub ? '<span class="kmap-pin-sub">' + esc(s.pinSub) + '</span>' : '') +
        '</span>' +
        '<span class="kmap-pin-tail" aria-hidden="true"></span>';
      var overlay = new maps.CustomOverlay({
        content: btn,
        position: new maps.LatLng(c.lat, c.lng),
        xAnchor: 0.5,
        yAnchor: 1.0,
        zIndex: on ? 12 : 5
      });
      overlay.setMap(mapState.map);
      mapState.overlays.push(overlay);
    });
  }

  /* 현장 선택 시 확대 레벨 — 카카오맵은 숫자가 작을수록 가까이 확대된다(1~14).
     레벨 4 ≈ 화면 폭 1.6~3.8km(동네·주변 도로가 보이고 같은 구의 다른 현장 핀과 겹치지 않는 수준). */
  var MAP_FOCUS_LEVEL = 4;
  var MAP_NARROW = '(max-width: 700px)';

  function mapIsNarrow() {
    return !!(window.matchMedia && window.matchMedia(MAP_NARROW).matches);
  }

  function mapTopInset() {
    var topEl = document.querySelector('.kmap-top');
    var H = window.innerHeight || document.documentElement.clientHeight || 0;
    var top = topEl ? Math.round(topEl.getBoundingClientRect().bottom) + 10 : 70;
    if (top > H * 0.4) top = 70;
    return top;
  }

  /* 선택된 현장 핀이 가려지지 않고 놓일 화면 좌표(px).
     데스크톱: 왼쪽 현장 요약 카드 오른쪽의 보이는 지도 영역 가운데,
     모바일(≤700px): 하단 카드 위쪽 지도 영역 가운데. */
  function mapVisibleCenter() {
    var W = window.innerWidth || document.documentElement.clientWidth || 0;
    var H = window.innerHeight || document.documentElement.clientHeight || 0;
    var top = mapTopInset();
    var rightPad = 54; // 우측 확대/축소 컨트롤
    var card = document.getElementById('mapCard');
    var cr = card && !card.hidden ? card.getBoundingClientRect() : null;
    if (cr && mapIsNarrow()) {
      var bottomLimit = cr.top - 10;
      if (bottomLimit < top + 80) bottomLimit = Math.min(H, top + 120);
      return { x: Math.round((W - rightPad) / 2), y: Math.round((top + bottomLimit) / 2) };
    }
    if (cr && cr.width < W * 0.6 && cr.right > W * 0.15) { /* v59: 카드 450px 기준(좁은 PC 폭에서도 핀 가림 방지) */
      var leftLimit = Math.round(cr.right) + 12;
      if (leftLimit > W - rightPad - 120) leftLimit = Math.round(W * 0.3);
      return { x: Math.round((leftLimit + (W - rightPad)) / 2), y: Math.round((top + H) / 2) };
    }
    return { x: Math.round((W - rightPad) / 2), y: Math.round((top + H) / 2) };
  }

  /* 현장 선택 — 그 현장 좌표로 가까이 확대하고, 카드에 가리지 않는 자리에 핀을 둔다. */
  function focusMapSite(s) {
    if (!mapState.ready || !mapState.map || !mapState.maps) return;
    var c = siteCoords(s);
    if (!c) return;
    var maps = mapState.maps;
    var map = mapState.map;
    var latlng = new maps.LatLng(c.lat, c.lng);
    try {
      var cur = map.getLevel ? map.getLevel() : MAP_FOCUS_LEVEL;
      var level = Math.min(MAP_FOCUS_LEVEL, cur || MAP_FOCUS_LEVEL);
      map.setLevel(level);
      map.setCenter(latlng);
      var proj = map.getProjection ? map.getProjection() : null;
      var el = document.getElementById('kakaoMap');
      var W = el ? el.clientWidth : window.innerWidth;
      var H = el ? el.clientHeight : window.innerHeight;
      if (proj && W && H) {
        var p = proj.containerPointFromCoords(latlng);
        var t = mapVisibleCenter();
        var nx = p.x + (W / 2 - t.x);
        var ny = p.y + (H / 2 - t.y);
        if (Math.abs(nx - W / 2) > 0.5 || Math.abs(ny - H / 2) > 0.5) {
          map.setCenter(proj.coordsFromContainerPoint(new maps.Point(nx, ny)));
        }
      }
    } catch (e) {}
  }

  function fitMapToPins(pins) {
    if (!mapState.ready || !mapState.map || !mapState.maps) return;
    var maps = mapState.maps;
    if (!pins.length) {
      mapState.map.setCenter(new maps.LatLng(36.3, 127.8));
      mapState.map.setLevel(13);
      return;
    }
    if (pins.length === 1) {
      var c1 = siteCoords(pins[0]);
      mapState.map.setCenter(new maps.LatLng(c1.lat, c1.lng));
      mapState.map.setLevel(5);
      return;
    }
    var bounds = new maps.LatLngBounds();
    pins.forEach(function (s) { var c = siteCoords(s); if (c) bounds.extend(new maps.LatLng(c.lat, c.lng)); });
    var el = document.getElementById('kakaoMap');
    var W = el ? el.clientWidth : window.innerWidth;
    var H = el ? el.clientHeight : window.innerHeight;
    var card = document.getElementById('mapCard');
    var cr = card && !card.hidden ? card.getBoundingClientRect() : null;
    var padTop = Math.min(mapTopInset(), Math.round(H * 0.25));
    var padLeft = 48, padRight = 56, padBottom = 44;
    if (cr && mapIsNarrow()) {
      padBottom = Math.min(Math.round(H - cr.top + 12), Math.round(H * 0.55));
    } else if (cr && cr.width < W * 0.6) {
      padLeft = Math.min(Math.round(cr.right) + 12, Math.round(W * 0.45));
    }
    // 패딩 합이 화면보다 커지면(모바일에서 이전 420px 고정값처럼) setBounds가 깨지므로 안전 범위로 묶는다.
    if (padLeft + padRight > W - 160) padLeft = Math.max(24, W - padRight - 160);
    if (padTop + padBottom > H - 160) padBottom = Math.max(24, H - padTop - 160);
    try { mapState.map.setBounds(bounds, padTop, padRight, padBottom, padLeft); } catch (e) {}
  }

  function mapCardHTML(s) {
    return '' +
      '<div class="kmap-card-head">' +
      '  <button class="kmap-card-back" type="button" data-map-back="1">← 뒤로가기</button>' +
      '  <span class="kmap-card-region">' + esc(s.region) + ' · ' + esc(s.district || '') + '</span>' +
      '</div>' +
      '<div class="kmap-card-scroll detail-body">' +
        detailHtml(s, { titleId: 'mapCardDetailTitle' }) +
      '</div>' +
      '<div class="kmap-card-cta">' + detailCtaHTML(s) + '</div>';
  }

  function renderMapCard(s) {
    var card = document.getElementById('mapCard');
    if (!card) return;
    if (!s) { card.hidden = true; card.innerHTML = ''; delete card.dataset.siteId; return; }
    /* 같은 현장을 다시 그릴 때(관심 담기 등)는 읽던 스크롤 위치를 유지한다. */
    var prevScroller = card.querySelector('.kmap-card-scroll');
    var keepScroll = (prevScroller && card.dataset.siteId === s.id) ? prevScroller.scrollTop : 0;
    card.innerHTML = mapCardHTML(s);
    card.dataset.siteId = s.id;
    card.hidden = false;
    card.scrollTop = 0;
    var scroller = card.querySelector('.kmap-card-scroll');
    if (scroller && keepScroll) scroller.scrollTop = keepScroll;
  }

  function showMapNotice(html) {
    var n = document.getElementById('mapNotice');
    if (!n) return;
    if (!html) { n.hidden = true; n.innerHTML = ''; return; }
    n.innerHTML = html;
    n.hidden = false;
  }

  function kakaoFailHTML(pins) {
    return '' +
      '<h2>카카오지도를 불러오지 못했어요</h2>' +
      '<p>현재 도메인 <code>' + esc(location.origin) + '</code>이(가) 카카오 디벨로퍼스 앱(오실)의 Web 플랫폼 도메인에 등록돼 있지 않아 지도 타일이 차단(401 domain mismatched)됐어요.</p>' +
      '<p>카카오 디벨로퍼스 &gt; 내 애플리케이션 &gt; 앱 설정 &gt; 플랫폼 &gt; Web 사이트에 <code>' + esc(location.origin) + '</code>을(를) 추가하면 이 화면이 바로 카카오지도로 열립니다.</p>' +
      (pins.length ? '<div class="kmap-notice-list">' + pins.map(function (s) {
        return '<button type="button" class="kmap-notice-site" data-map-detail="' + esc(s.id) + '">' + esc(s.name) + ' · ' + esc(s.feeShort || '수수료 협의') + '</button>';
      }).join('') + '</div>' : '') +
      '<button class="btn-secondary" type="button" data-map-home="1">← 현장 목록으로</button>';
  }

  /* v57: 지도에서 핀을 누르면 왼쪽(모바일은 하단) 현장 카드가 현장 상세 내용을 그대로 펼쳐 보여 준다.
     별도 상세 모달·‘현장 상세 보기’ 버튼 없이 카드 안에서 스크롤하며 본다. */
  function mapSelect(id) {
    var s = findSite(id);
    if (!s) return;
    state.mapSel = id;
    renderMapCard(s);
    updateMapOverlays(mapPins());
    focusMapSite(s);
  }
  function mapBack() {
    state.mapSel = null;
    renderMapCard(null);
    updateMapOverlays(mapPins());
    fitMapToPins(mapPins());
  }

  function toggleMapView() {
    if (state.view === 'map') setView('recruit');
    else setView('map');
  }

  function renderMap() {
    var screen = document.getElementById('mapScreen');
    if (!screen) return;
    screen.hidden = false;
    document.body.classList.add('map-open');
    var input = document.getElementById('mapSearchInput');
    if (input && input.value !== state.mapQ) input.value = state.mapQ;
    var clear = document.getElementById('mapSearchClear');
    if (clear) clear.hidden = !state.mapQ;
    syncRegionNav();

    var pins = mapPins();
    var countEl = document.getElementById('mapCount');
    if (countEl) countEl.textContent = pins.length + '곳';

    // 선택된 현장이 현재 지역·검색 결과에 없으면 선택을 해제한다(자동으로 첫 현장을 고르지 않음 → 지역 전체 보기).
    if (state.mapSel && !pins.some(function (s) { return s.id === state.mapSel; })) state.mapSel = null;
    renderMapCard(state.mapSel ? findSite(state.mapSel) : null);

    if (!pins.length) {
      showMapNotice('<h2>선택한 지역에 등록된 현장이 없어요</h2><p>다른 지역을 고르거나 전국으로 돌아가 보세요.</p><button class="btn-secondary" type="button" data-map-home="1">← 현장 목록으로</button>');
      clearMapOverlays();
      return;
    }

    if (mapState.ready && mapState.map) {
      showMapNotice(null);
      try { mapState.map.relayout(); } catch (e) {}
      updateMapOverlays(pins);
      var selSite = state.mapSel ? findSite(state.mapSel) : null;
      if (selSite) focusMapSite(selSite);
      else fitMapToPins(pins);
      return;
    }

    if (mapState.failed) {
      showMapNotice(kakaoFailHTML(pins));
      return;
    }

    showMapNotice('<p class="kmap-notice-loading">카카오지도를 불러오는 중…</p>');
    if (!mapState.loading) {
      mapState.loading = true;
      loadKakaoSdk().then(function (maps) {
        mapState.loading = false;
        if (state.view !== 'map') return;
        initKakaoMap(maps);
        renderMap();
      }, function () {
        mapState.loading = false;
        mapState.failed = true;
        if (state.view === 'map') renderMap();
      });
    }
  }

  /* ---------------- tools ---------------- */

  function renderTools() {
    var c = state.calc;
    var feeSites = allSites().filter(function (s) { return s.feeMax > 0; });
    var siteOptions = '<option value="">현장을 고르면 건당 수수료를 채워요</option>' + feeSites.map(function (s) {
      return '<option value="' + esc(s.id) + '"' + (state.calc.site === s.id ? ' selected' : '') + '>' + esc(s.name) + ' · ' + esc(s.feeShort) + '</option>';
    }).join('');
    content.innerHTML = '' +
      '<div class="view">' +
      '  <div class="tools-layout">' +
      '    <section class="panel-card">' +
      '      <div class="section-head" style="margin-top:0"><h2 class="section-title">🧮 예상 월 수익 계산기</h2><span class="section-sub">수수료 + 일비</span></div>' +
      '      <div class="calc-site">' +
      '        <label for="calcSite">현장 수수료 불러오기</label>' +
      '        <select id="calcSite">' + siteOptions + '</select>' +
      '      </div>' +
      '      <div class="calc-field">' +
      '        <div class="row"><label for="rDeals">월 예상 계약 건수</label><span class="calc-val" id="vDeals">' + c.deals + '건</span></div>' +
      '        <input id="rDeals" type="range" min="0" max="10" step="1" value="' + c.deals + '" />' +
      '      </div>' +
      '      <div class="calc-field">' +
      '        <div class="row"><label for="rFee">건당 수수료</label><span class="calc-val" id="vFee">' + man(c.fee) + '원</span></div>' +
      '        <input id="rFee" type="range" min="100" max="3000" step="50" value="' + c.fee + '" />' +
      '      </div>' +
      '      <div class="calc-field">' +
      '        <div class="row"><label for="rDays">월 출근 일수 (일비 2만원 기준)</label><span class="calc-val" id="vDays">' + c.days + '일</span></div>' +
      '        <input id="rDays" type="range" min="0" max="30" step="1" value="' + c.days + '" />' +
      '      </div>' +
      '      <div class="calc-result">' +
      '        <div><div class="label">예상 월 총 수익</div><div class="num" id="vTotal">0만원</div></div>' +
      '        <span class="tax">세전 기준</span>' +
      '      </div>' +
      '      <div class="calc-breakdown" id="vBreak"></div>' +
      '    </section>' +
      '    <section class="tools-right">' +
      '      <div class="section-head" style="margin-top:0"><h2 class="section-title">📣 분양 서포터즈 · 광고</h2><span class="section-sub">제휴 구좌</span></div>' +
      '      <div class="sup-grid">' +
             PARTNERS.map(function (p) {
               return '<div class="sup-card">' +
                 '<span class="sup-tag">' + esc(p.tag) + '</span>' +
                 '<h3 class="sup-title">' + esc(p.title) + '</h3>' +
                 '<p class="sup-desc">' + esc(p.desc) + '</p>' +
                 '<div class="sup-foot"><span class="sup-price">' + esc(p.price) + '</span>' +
                 '<button class="sup-btn" type="button" data-inquiry="' + esc(p.title) + '">문의하기</button></div></div>';
             }).join('') +
      '      </div>' +
      '      <div class="ad-slot"><strong>이 자리에 광고를 넣어보세요</strong><span>분양 대행사 · 유관업체 구좌 문의</span></div>' +
      '    </section>' +
      '  </div>' +
         footerHTML() +
      '</div>';

    ['rDeals', 'rFee', 'rDays'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      paintRange(el);
      el.addEventListener('input', function () {
        state.calc[id === 'rDeals' ? 'deals' : id === 'rFee' ? 'fee' : 'days'] = +el.value;
        paintRange(el);
        updateCalc();
      });
    });
    var cs = document.getElementById('calcSite');
    if (cs) {
      cs.addEventListener('change', function () {
        var s = findSite(cs.value);
        state.calc.site = cs.value;
        if (s && s.feeMax > 0) {
          var v = Math.max(100, Math.min(3000, Math.round(s.feeMax / 50) * 50));
          state.calc.fee = v;
          var fr = document.getElementById('rFee');
          if (fr) { fr.value = v; paintRange(fr); }
          updateCalc();
          toast(s.name + ' 수수료 ' + man(v) + '원을 불러왔어요');
        }
      });
    }
    updateCalc();
  }

  function paintRange(el) {
    var min = +el.min, max = +el.max, v = +el.value;
    var p = max === min ? 0 : ((v - min) / (max - min)) * 100;
    el.style.setProperty('--pct', p + '%');
  }

  function updateCalc() {
    var c = state.calc;
    var feeTotal = c.deals * c.fee;
    var dailyTotal = c.days * 2;
    var total = feeTotal + dailyTotal;
    var vDeals = document.getElementById('vDeals');
    var vFee = document.getElementById('vFee');
    var vDays = document.getElementById('vDays');
    var vTotal = document.getElementById('vTotal');
    var vBreak = document.getElementById('vBreak');
    if (vDeals) vDeals.textContent = c.deals + '건';
    if (vFee) vFee.textContent = man(c.fee) + '원';
    if (vDays) vDays.textContent = c.days + '일';
    if (vTotal) vTotal.textContent = total.toLocaleString('ko-KR') + '만원';
    if (vBreak) {
      vBreak.innerHTML =
        '<span>수수료 ' + feeTotal.toLocaleString('ko-KR') + '만</span>' +
        '<span>일비 ' + dailyTotal + '만</span>' +
        '<span>건당 ' + man(c.fee) + '원</span>';
    }
  }

  /* ---------------- refresh ---------------- */

  function refreshAfterChange() {
    updateHeaderBits();
    if (state.view === 'recruit') {
      renderList();
      if (isPC()) {
        if (detailOverlay && detailOverlay.classList.contains('is-open') && state.selectedId) fillDetailModal(state.selectedId);
      } else if (state.mobDetailId) renderMobDetail(state.mobDetailId);
    } else if (state.view === 'map') {
      var ms = findSite(state.mapSel);
      if (ms) renderMapCard(ms);
    }
  }

  /* ---------------- routing ---------------- */

  var content = document.getElementById('content');

  function setView(view, opts) {
    state.view = view;
    savePrefs();
    updateHeaderBits();
    var mapScreen = document.getElementById('mapScreen');
    if (view === 'map') {
      if (mapScreen) mapScreen.hidden = false;
      renderMap();
    } else {
      if (mapScreen) mapScreen.hidden = true;
      document.body.classList.remove('map-open');
      if (view === 'recruit') renderRecruit();
      else renderTools();
    }
    if (!opts || !opts.keepScroll) window.scrollTo(0, 0);
  }

  /* ---------------- post (현장 등록) ---------------- */

  var postImage = '';
  var postForm = document.getElementById('postForm');
  var postFileInput = document.getElementById('postImageFile');
  var postUrlInput = document.getElementById('postImageUrl');
  var postPreviewImg = document.getElementById('postPreviewImg');
  var postPreviewNote = document.getElementById('postPreviewNote');

  function postDefaultPreview() {
    var nameEl = postForm ? postForm.querySelector('[name="name"]') : null;
    var areaEl = postForm ? postForm.querySelector('[name="area"]') : null;
    return makeDefaultImage(nameEl ? nameEl.value.trim() : '', areaEl ? areaEl.value : '서울');
  }
  function paintPostPreview() {
    if (!postPreviewImg) return;
    if (postImage) {
      postPreviewImg.src = postImage;
      if (postPreviewNote) postPreviewNote.textContent = '첨부한 이미지가 카드 · 상세에 표시돼요.';
    } else {
      postPreviewImg.src = postDefaultPreview();
      if (postPreviewNote) postPreviewNote.textContent = '이미지를 넣지 않으면 기본 조감도가 자동 적용돼요.';
    }
  }
  function resizePostImage(dataUrl, fileType, cb) {
    if (fileType === 'image/svg+xml' || fileType === 'image/gif') { cb(dataUrl); return; }
    var img = new Image();
    img.onload = function () {
      var w = img.naturalWidth || img.width;
      var h = img.naturalHeight || img.height;
      if (!w || !h) { cb(dataUrl); return; }
      var scale = Math.min(1, 800 / w, 600 / h);
      var cw = Math.max(1, Math.round(w * scale));
      var ch = Math.max(1, Math.round(h * scale));
      try {
        var canvas = document.createElement('canvas');
        canvas.width = cw; canvas.height = ch;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(img, 0, 0, cw, ch);
        var out = canvas.toDataURL('image/jpeg', 0.78);
        cb(out.length < dataUrl.length ? out : dataUrl);
      } catch (err) { cb(dataUrl); }
    };
    img.onerror = function () { cb(dataUrl); };
    img.src = dataUrl;
  }
  function openPostOverlay() {
    paintPostPreview();
    openOverlay(postOverlay);
  }

  if (postFileInput) {
    postFileInput.addEventListener('change', function () {
      var file = postFileInput.files && postFileInput.files[0];
      if (!file) return;
      if (!/^image\//.test(file.type)) {
        toast('이미지 파일만 첨부할 수 있어요');
        postFileInput.value = '';
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        resizePostImage(String(reader.result), file.type, function (dataUrl) {
          postImage = dataUrl;
          if (postUrlInput) postUrlInput.value = '';
          paintPostPreview();
        });
      };
      reader.onerror = function () { toast('이미지를 읽지 못했어요'); };
      reader.readAsDataURL(file);
    });
  }

  var postUrlTimer = null;
  if (postUrlInput) {
    postUrlInput.addEventListener('input', function () {
      var v = postUrlInput.value.trim();
      clearTimeout(postUrlTimer);
      if (!v) {
        if (postImage && !/^data:/.test(postImage)) postImage = '';
        paintPostPreview();
        return;
      }
      if (postFileInput && postFileInput.value) postFileInput.value = '';
      postUrlTimer = setTimeout(function () {
        var probe = new Image();
        probe.onload = function () {
          if (postUrlInput.value.trim() !== v) return;
          postImage = v;
          paintPostPreview();
        };
        probe.onerror = function () {
          if (postUrlInput.value.trim() !== v) return;
          postImage = '';
          paintPostPreview();
          if (postPreviewNote) postPreviewNote.textContent = '이미지를 불러올 수 없어 기본 조감도로 대체돼요.';
        };
        probe.src = v;
      }, 500);
    });
  }
  if (postPreviewImg) {
    postPreviewImg.addEventListener('error', function () {
      if (!postImage || !/^data:/.test(postImage)) return;
      postImage = '';
      if (postFileInput && postFileInput.value) postFileInput.value = '';
      paintPostPreview();
      if (postPreviewNote) postPreviewNote.textContent = '이미지를 불러올 수 없어 기본 조감도로 대체돼요.';
    });
  }
  if (postForm) {
    postForm.addEventListener('input', function (e) {
      if (postImage || e.target === postUrlInput) return;
      if (e.target.name === 'name' || e.target.name === 'area') paintPostPreview();
    });
    postForm.addEventListener('change', function (e) {
      if (postImage) return;
      if (e.target.name === 'area') paintPostPreview();
    });
    postForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      var feeNum = parseInt(fd.get('feeNum'), 10) || 0;
      var name = String(fd.get('name') || '').trim();
      var area = String(fd.get('area') || '서울');
      var regionText = String(fd.get('region') || '').trim();
      var roleStr = String(fd.get('role') || '팀장 / 팀원');
      var perk = String(fd.get('perk') || '').trim();
      var rawChips = String(fd.get('chips') || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      // "수수료 1,000만" 처럼 숫자에 들어간 쉼표는 앞 조각과 다시 합친다.
      var mergedChips = [];
      rawChips.forEach(function (part) {
        if (mergedChips.length && /^\d{3}/.test(part)) mergedChips[mergedChips.length - 1] += ',' + part;
        else mergedChips.push(part);
      });
      var chipsRaw = mergedChips.slice(0, 3);
      if (!name) return;
      var imageUrl = String(fd.get('imageUrl') || '').trim();
      var sitePic = postImage || imageUrl || makeDefaultImage(name, area);
      var roles = roleStr.split('/').map(function (x) { return x.trim(); }).filter(function (x) { return ['본부장', '팀장', '팀원'].indexOf(x) > -1; });
      if (!roles.length) roles = ['팀원'];
      var roleText = roleStr.replace(/\s*\/\s*/g, ' · ');
      var toks = regionText.split(/[·,\s]+/).filter(Boolean);
      var district = (toks[0] === area && toks[1]) ? toks[1] : (toks[0] || area);
      var today = new Date();
      var posted = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
      var center = { '서울': { mx: 30, my: 26 }, '대구': { mx: 64, my: 58 }, '부산': { mx: 78, my: 77 }, '대전': { mx: 45, my: 56 } }[area] || { mx: 40, my: 40 };
      var site = {
        id: 'custom-' + Date.now(),
        custom: true,
        region: area,
        district: district,
        districtFull: area + ' ' + district,
        osilCode: '',
        name: name,
        type: '아파트',
        hot: true,
        roles: roles,
        roleText: roleText,
        condChips: chipsRaw.length ? chipsRaw : [perk.slice(0, 14) || '조건 협의'],
        sub: perk,
        location: regionText,
        office: '홍보관 · 직접 등록',
        fee: '팀 ' + feeNum.toLocaleString('ko-KR') + '만원',
        dayPay: perk.indexOf('일비') > -1 ? '공고 참고' : '미제공',
        stayPay: perk.indexOf('숙소') > -1 ? '공고 참고' : '미제공',
        meal: perk.indexOf('중식') > -1 ? '중식 제공' : '미제공',
        career: perk.indexOf('경력') > -1 ? '공고 참고' : '경력무관',
        org: '직접 등록한 현장',
        contactName: '',
        contactPhone: '',
        points: [perk],
        posted: posted,
        link: '',
        feeMax: feeNum,
        feeShort: feeNum > 0 ? ('팀 ' + feeNum.toLocaleString('ko-KR') + '만') : '수수료 협의',
        stay: perk.indexOf('숙소') > -1,
        mealOk: perk.indexOf('중식') > -1,
        highFee: feeNum >= 1000,
        mx: +(center.mx + (Math.random() * 8 - 4)).toFixed(1),
        my: +(center.my + (Math.random() * 8 - 4)).toFixed(1),
        short: name.slice(0, 5),
        image: sitePic,
        osil: null
      };
      customSites.unshift(site);
      writeJSON(KEY.custom, customSites);
      e.target.reset();
      postImage = '';
      paintPostPreview();
      closeOverlay(postOverlay);
      toast('새 현장을 등록했어요 (내 브라우저에 저장)');
      state.selectedId = site.id;
      if (state.view !== 'recruit') setView('recruit');
      else { renderRecruit(); }
      if (isPC()) selectSite(site.id, true);
    });
  }

  /* ---------------- events ---------------- */

  // 상단 탭 제거 — 현장 구인 단일 메인 + 헤더 지역 네비게이터

  // 검색 (본문 PC 검색창 / 모바일 토글)
  // PC 검색창은 renderRecruit()에서 동적으로 그려지므로 document 위임으로 처리한다.
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'searchInputPc') onSearchInput(e.target.value);
  });
  document.addEventListener('keydown', function (e) {
    if (e.target && e.target.id === 'searchInputPc' && e.key === 'Enter') {
      e.preventDefault();
      onSearchInput(e.target.value);
    }
  });
  document.addEventListener('click', function (e) {
    var clearPc = e.target && e.target.closest ? e.target.closest('#clearSearchPc') : null;
    if (clearPc) {
      onSearchInput('');
      var inputPc = document.getElementById('searchInputPc');
      if (inputPc) inputPc.focus();
    }
  });
  var searchMob = document.getElementById('searchInputMob');
  var searchMobRow = document.getElementById('mobSearchRow');
  var searchMobToggle = document.getElementById('mobSearchToggle');
  if (searchMob) searchMob.addEventListener('input', function () { onSearchInput(searchMob.value); });
  if (searchMobToggle && searchMobRow) {
    searchMobToggle.addEventListener('click', function () {
      var open = searchMobRow.hidden;
      searchMobRow.hidden = !open;
      searchMobToggle.setAttribute('aria-expanded', String(open));
      if (open) { setTimeout(function () { if (searchMob) searchMob.focus(); }, 30); }
      else { onSearchInput(''); }
    });
  }
  var clearMob = document.getElementById('clearSearchMob');
  if (clearMob && searchMob) clearMob.addEventListener('click', function () { onSearchInput(''); searchMob.focus(); });

  // 지도 화면 검색 (전체화면 카카오지도 마커 필터)
  var mapSearch = document.getElementById('mapSearchInput');
  if (mapSearch) mapSearch.addEventListener('input', function () {
    state.mapQ = mapSearch.value || '';
    if (state.view === 'map') renderMap();
  });
  var mapSearchClear = document.getElementById('mapSearchClear');
  if (mapSearchClear && mapSearch) mapSearchClear.addEventListener('click', function () {
    state.mapQ = '';
    mapSearch.value = '';
    if (state.view === 'map') renderMap();
    mapSearch.focus();
  });

  // 레이아웃 전환
  var btnLayoutPc = document.getElementById('btnLayoutPc');
  var btnLayoutMob = document.getElementById('btnLayoutMob');
  if (btnLayoutPc) btnLayoutPc.addEventListener('click', toggleLayout);
  if (btnLayoutMob) btnLayoutMob.addEventListener('click', toggleLayout);

  // 관심만 보기 (모바일 헤더 하트)
  var favToggleMob = document.getElementById('favToggleMob');
  if (favToggleMob) favToggleMob.addEventListener('click', toggleFavOnly);

  // 현장 등록 (PC 헤더)
  var btnPostPc = document.getElementById('btnPostPc');
  if (btnPostPc) btnPostPc.addEventListener('click', openPostOverlay);

  // 로그인 (역할 탭 없는 아이디 + 비밀번호)
  var idLoginForm = document.getElementById('idLoginForm');
  if (idLoginForm) idLoginForm.addEventListener('submit', function (e) { e.preventDefault(); doIdLogin(); });
  if (authNameInput) {
    authNameInput.addEventListener('input', function () { showAuthErr('loginErr', ''); markAuthInvalid(authNameInput, false); });
    authNameInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (authPhoneInput) authPhoneInput.focus(); }
    });
  }
  if (authPhoneInput) {
    authPhoneInput.addEventListener('input', function () {
      var formatted = formatAuthPhone(authPhoneInput.value);
      if (authPhoneInput.value !== formatted) authPhoneInput.value = formatted;
      showAuthErr('loginErr', ''); markAuthInvalid(authPhoneInput, false);
    });
    authPhoneInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (authIdInput) authIdInput.focus(); }
    });
  }
  if (authIdInput) {
    authIdInput.addEventListener('input', function () { showAuthErr('loginErr', ''); markAuthInvalid(authIdInput, false); refreshAuthIdState(); });
    authIdInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (authPwInput) authPwInput.focus(); }
    });
  }
  if (authPwInput) {
    authPwInput.addEventListener('input', function () { showAuthErr('loginErr', ''); markAuthInvalid(authPwInput, false); });
    authPwInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (authMode === 'signup' && authPwConfirmInput) authPwConfirmInput.focus();
        else doIdLogin();
      }
    });
  }
  if (authPwConfirmInput) {
    authPwConfirmInput.addEventListener('input', function () { showAuthErr('loginErr', ''); markAuthInvalid(authPwConfirmInput, false); });
    authPwConfirmInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); doIdLogin(); }
    });
  }
  if (authPwToggle) {
    authPwToggle.addEventListener('click', function () {
      setPwVisible(!!(authPwInput && authPwInput.type === 'password'));
      if (authPwInput) { try { authPwInput.focus(); } catch (e) {} }
    });
  }
  var authResetBtn = document.getElementById('authResetPin');
  if (authResetBtn) authResetBtn.addEventListener('click', resetAuthPw);

  // 모바일 상세 화면 버튼
  var mobBack = document.getElementById('mobBack');
  if (mobBack) mobBack.addEventListener('click', closeMobDetail);
  var mobFav = document.getElementById('mobFav');
  if (mobFav) mobFav.addEventListener('click', function () { if (state.mobDetailId) toggleSave(state.mobDetailId); });

  // 지원 모달
  var applyForm = document.getElementById('applyForm');
  if (applyForm) applyForm.addEventListener('submit', submitApply);
  var editApply = document.getElementById('editApply');
  if (editApply) editApply.addEventListener('click', function () {
    var f = document.getElementById('applyForm');
    var d = document.getElementById('applyDone');
    if (f) f.hidden = false;
    if (d) d.hidden = true;
  });
  var cancelApply = document.getElementById('cancelApply');
  if (cancelApply) cancelApply.addEventListener('click', function () {
    if (applySiteId) {
      delete applied[applySiteId];
      writeJSON(KEY.applied, applied);
      refreshAfterChange();
    }
    closeOverlay(applyOverlay);
    toast('지원을 취소했어요');
  });

  // 관리자 회원 목록 이벤트 (v56)
  if (adminSearchEl) adminSearchEl.addEventListener('input', function () { adminState.q = adminSearchEl.value; renderAdminMembers(); });
  if (adminRefreshBtn) adminRefreshBtn.addEventListener('click', function () { loadAdminMembers(); });
  if (adminCsvBtn) adminCsvBtn.addEventListener('click', downloadAdminCsv);

  // 오버레이 닫기 (배경 클릭 · [data-close] · ESC)
  [applyOverlay, postOverlay, infoOverlay, document.getElementById('installOverlay'), detailOverlay, authOverlay, adminOverlay].forEach(function (ov) {
    if (!ov) return;
    ov.addEventListener('click', function (e) {
      var closer = e.target.closest ? e.target.closest('[data-close]') : null;
      if (closer) { closeOverlay(document.getElementById(closer.dataset.close) || ov); return; }
      if (e.target === ov) closeOverlay(ov);
    });
  });

  // 문서 위임 클릭
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var el;
    if ((el = t.closest('[data-auth-mode]'))) {
      setAuthMode(el.dataset.authMode);
      showAuthErr('loginErr', '');
      clearAuthInvalid();
      focusAuthFirst();
      return;
    }
    if ((el = t.closest('[data-auth-open]'))) { openAuthModal(el.dataset.authOpen); return; }
    if ((el = t.closest('[data-admin-members]'))) { openAdminMembers(); return; }
    if ((el = t.closest('[data-admin-copy]'))) { e.preventDefault(); copyAdminPhone(el.dataset.adminCopy); return; }
    if ((el = t.closest('[data-logout]'))) { doLogout(); return; }
    if (t.closest('[data-regionnav-close]')) { closeRegionNav(); return; }
    if ((el = t.closest('[data-regionnav-toggle]'))) {
      var nav = el.closest('.regionnav');
      var navPanel = nav ? nav.querySelector('.regionnav-panel') : null;
      if (navPanel) {
        var openNav = navPanel.hidden;
        closeRegionNav();
        navPanel.hidden = !openNav;
        el.setAttribute('aria-expanded', String(openNav));
      }
      return;
    }
    if (!t.closest('.regionnav')) closeRegionNav();
    if ((el = t.closest('[data-map-toggle]'))) { toggleMapView(); return; }
    if ((el = t.closest('[data-map-home]'))) { setView('recruit'); return; }
    if ((el = t.closest('[data-map-back]'))) { mapBack(); return; }
    if ((el = t.closest('[data-map-pin]'))) { mapSelect(el.dataset.mapPin); return; }
    if ((el = t.closest('[data-map-detail]'))) {
      var mdid = el.dataset.mapDetail;
      if (isPC()) openDetailModal(mdid); else openMobDetail(mdid);
      return;
    }
    if ((el = t.closest('[data-fav]'))) { e.preventDefault(); e.stopPropagation(); toggleSave(el.dataset.fav); return; }
    if ((el = t.closest('[data-fav-id]'))) { e.preventDefault(); toggleSave(el.dataset.favId); return; }
    if ((el = t.closest('[data-share-id]'))) { var sh = findSite(el.dataset.shareId); shareSite(sh); return; }
    if ((el = t.closest('[data-apply]'))) { openApplyModal(el.dataset.apply); return; }
    if ((el = t.closest('[data-nophone]'))) { e.preventDefault(); toast('등록된 전화번호가 없어요 · 지원하기를 이용해 주세요'); return; }
    if ((el = t.closest('[data-open]'))) {
      if (t.closest('[data-fav]')) return;
      var id = el.dataset.open;
      if (isPC()) selectSite(id, true); else openMobDetail(id);
      return;
    }
    if ((el = t.closest('[data-open-site]'))) {
      var oid = el.dataset.openSite;
      hideMobDetail();
      if (isPC()) {
        state.selectedId = oid;
        setView('recruit');
        selectSite(oid, true);
      } else {
        state.view = 'recruit';
        savePrefs();
        setView('recruit', { keepScroll: true });
        openMobDetail(oid);
      }
      return;
    }
    if ((el = t.closest('[data-pin]'))) { mapSelect(el.dataset.pin); return; }
    if ((el = t.closest('[data-region]'))) {
      state.region = el.dataset.region;
      savePrefs();
      closeRegionNav();
      if (state.view === 'map') { state.mapSel = null; renderMap(); }
      else applyFiltersUI();
      return;
    }
    if ((el = t.closest('[data-role]'))) {
      state.role = el.dataset.role;
      savePrefs();
      applyFiltersUI();
      return;
    }
    if ((el = t.closest('[data-tag]'))) {
      state.tag = el.dataset.tag;
      savePrefs();
      applyFiltersUI();
      return;
    }
    if ((el = t.closest('[data-favtoggle]'))) { toggleFavOnly(); return; }
    if ((el = t.closest('[data-post]'))) { openPostOverlay(); return; }
    if ((el = t.closest('[data-layout-toggle]'))) { toggleLayout(); return; }
    if ((el = t.closest('[data-inquiry]'))) { toast('문의는 전화로 해 주세요 — 사이트에서는 접수하지 않아요'); return; }
    if ((el = t.closest('[data-info]'))) { openOverlay(infoOverlay); return; }
  });

  // 문서 위임 키보드 (카드 · 베스트 카드 · 하트)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var openNavPanel = $$('.regionnav-panel').filter(function (p) { return !p.hidden; });
      if (openNavPanel.length) { closeRegionNav(); return; }
      var openOvs = $$('.overlay.is-open');
      if (openOvs.length) { closeOverlay(openOvs[openOvs.length - 1]); return; }
      if (state.view === 'map') {
        var mc = document.getElementById('mapCard');
        if (mc && !mc.hidden) { mapBack(); return; }
        setView('recruit'); return;
      }
      if (state.mobDetailId) { closeMobDetail(); return; }
      return;
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-fav]')) {
      e.preventDefault();
      toggleSave(t.closest('[data-fav]').dataset.fav);
      return;
    }
    var card = t.closest('.site-card[data-open], .best-card[data-open]');
    if (card && t === card) {
      e.preventDefault();
      var id = card.dataset.open;
      if (isPC()) selectSite(id, true); else openMobDetail(id);
    }
  });

  // 문서 위임 change (정렬)
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'sortSelect') {
      state.sort = t.value === 'fee' ? 'fee' : 'hot';
      savePrefs();
      renderList();
    }
  });

  // 창 크기 변경 (자동 레이아웃일 때만)
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      applyAutoLayout();
      if (state.view === 'recruit') bestSyncOverflow();
      else if (state.view === 'map' && mapState.ready && mapState.map) { try { mapState.map.relayout(); } catch (e) {} }
    }, 140);
  });

  // 뒤로 가기 (모바일 상세)
  window.addEventListener('popstate', function (e) {
    if (state.mobDetailId && !(e.state && e.state.mobDetail)) {
      hideMobDetail();
      if (e.state === null || !e.state || !e.state.mobDetail) state.mobDetailPushed = false;
    }
  });

  /* ---------------- service worker 업데이트 ---------------- */

  /*
   * v28: 새 서비스 워커가 이 페이지를 넘겨받으면(controllerchange) 최신 파일(app.js·styles.css·index.html)을
   * 한 번만 다시 불러온다. 새 SW 는 install 에서 skipWaiting(), activate 에서 구버전 캐시 삭제 + clients.claim() 을 하므로
   * 배포 뒤 새로고침 한 번이면 최신 본이 뜬다. 첫 설치(원래 컨트롤러가 없던 탭)에서는 새로고침하지 않는다.
   */
  if ('serviceWorker' in navigator) {
    var swReloading = false;
    var swHadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (swReloading || !swHadController) return;
      swReloading = true;
      try { window.location.reload(); } catch (e) { /* 새로고침을 막은 환경은 그냥 둔다 */ }
    });
  }

  /* ---------------- boot ---------------- */

  // 첫 페인트 전 인라인 스크립트가 잡은 레이아웃이 임시 폭(iframe 로드 직후 등) 때문에
  // 잘못 정해졌을 수 있으니, 저장된 선택이 없으면 지금 폭 기준으로 다시 맞춘다.
  if (prefs.layout !== 'pc' && prefs.layout !== 'mobile') {
    document.documentElement.setAttribute('data-layout', window.innerWidth >= 1024 ? 'pc' : 'mobile');
  }

  var params = new URLSearchParams(location.search);
  var deep = params.get('site');
  state.view = 'recruit';
  /* 구조화 데이터(SearchAction)의 ?q={검색어} — 검색창에 미리 채워 목록을 거른다. */
  var qParam = (params.get('q') || '').trim().slice(0, 60);
  if (qParam) state.q = qParam;
  if (deep && findSite(deep)) {
    state.selectedId = deep;
    savePrefs();
  }

  setView(state.view, { keepScroll: true });
  updateHeaderBits();
  updateAuthUI();
  syncSearchUI();

  // 레이아웃 확정이 늦게 적용되는 환경(iframe·임베드)을 위한 재확인
  setTimeout(applyAutoLayout, 60);
  setTimeout(applyAutoLayout, 400);
  window.addEventListener('load', function () { setTimeout(applyAutoLayout, 50); });

  if (deep && findSite(deep)) {
    if (isPC()) {
      renderList();
      openDetailModal(deep);
    } else {
      openMobDetail(deep, { replace: true });
    }
  }
})();

/* =========================================================
   분양라운지 — app (v32 · 상단 헤더 로고 새 분양 LOUNGE 아이콘 교체)
   오실(osil.kr) 실거래가와 함께 보는 분양 현장 구인 보드
   · 데이터: 분양라인 공개 공고 12곳(서울 3·대구 3·부산 3·대전 3) + 오실 구별 최근 3일 실거래
   · PC(>=1024px): 2단 마스터-디테일 / 모바일: 앱형 피드 + 상세 화면
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- data ---------------- */

  var NATIONAL = {"date": "12.18", "period": "12.15~12.17", "newCount": "2,246", "newHigh": "259", "saleCount": "478", "rentCount": "1,768", "source": "국토교통부 실거래가 공개시스템 · 오실(osil.kr)", "url": "https://osil.kr/"};

  var SITES = [{"id": "553805", "img": "img/apt-3.jpg", "region": "서울", "district": "마포구", "districtFull": "서울 마포구", "osilCode": "11440", "name": "마포한강리버파크", "type": "아파트", "hot": true, "roles": ["본부장", "팀장"], "roleText": "본부장 · 팀장", "condChips": ["계약 수수료", "중식 제공", "경력무관"], "sub": "계약 수수료 · 팀수수료 1,320만 · 중식 제공 · 경력무관", "location": "서울 마포구 상수동 334-11 일원", "office": "홍보관 · 서울 마포구 합정동 414-4", "fee": "팀수수료 1,320만원 (팀장 400 / 직원 920)", "dayPay": "미제공", "stayPay": "미제공", "meal": "중식 제공", "career": "경력무관", "org": "대행 (주)블루도시개발 · 시행 상수동지역주택조합 · 시공 (주)대우산업개발", "contactName": "총괄이사", "contactPhone": "010-2489-0038", "points": ["전체 1,853세대 · 10개동, 전세대 리버뷰", "27년 상반기 지구단위 접수 예정", "유보 없음(구필증) · 직원 수수료 7일 후 선지급 가능", "광고비 50% 선지원 · 중식 제공"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553805/", "osil": {"code": "11440", "district": "마포구", "districtFull": "서울 마포구", "count84": 5, "kpi": {"price": "12억", "rate": "92.3%", "name": "마포한강아이파크", "kind": "전세", "isNew": false}, "rows": [{"name": "마포한강아이파크", "kind": "전세", "area": "111.4㎡", "floor": "13층", "year": "2019년 입주(8년차)", "dong": "망원동", "price": "12억", "date": "12.17", "rate": "92.3%", "isNew": false}, {"name": "마포자이2차", "kind": "전세", "area": "84.4㎡", "floor": "1층", "year": "2014년 입주(13년차)", "dong": "대흥동", "price": "10억 9,700", "date": "12.16", "rate": "91.4%", "isNew": false}], "url": "https://osil.kr/?r=11440", "lat": 37.54638, "lng": 126.92225, "z": 5}, "feeMax": 1320, "feeShort": "팀 1,320만", "mx": 24.5, "my": 21.0, "short": "마포리버", "stay": false, "mealOk": true, "highFee": true}, {"id": "550038", "img": "img/apt-1.jpg", "region": "서울", "district": "영등포구", "districtFull": "서울 영등포구", "osilCode": "11560", "name": "대림역 디올시티", "type": "아파트", "hot": true, "roles": ["본부장", "팀장"], "roleText": "본부장 · 팀장", "condChips": ["수수료 100%", "일비 1만", "경력무관"], "sub": "계약 수수료 100% · 일비 1만원 · 경력무관", "location": "서울 영등포구 대림동 700-1 일원", "office": "홍보관 · 서울 영등포구 국회대로 587 파인빌딩", "fee": "팀장 330만원 · 직원 650만원 (수수료 100%)", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 우정디앤씨 · 시행 렌하우스산업개발 · 신탁 무궁화신탁", "contactName": "최본부장", "contactPhone": "010-4823-1747", "points": ["B4~39F 861세대 (59㎡·84㎡) · 2·7호선 대림역 더블역세권", "12월 28일 그랜드오픈 · 01월 08일 계약서 발행 예정", "수수료 한 달 2번 결재 · 광고비 50% 지원", "중도금 무이자 · 가전제품 무상(선착순)"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/550038/", "osil": {"code": "11560", "district": "영등포구", "districtFull": "서울 영등포구", "count84": 1, "kpi": {"price": "18억 5,000", "rate": "108.8%", "name": "대우트럼프월드Ⅰ", "kind": "전세", "isNew": true}, "rows": [{"name": "대우트럼프월드Ⅰ", "kind": "전세", "area": "178.5㎡", "floor": "24층", "year": "2002년 입주(25년차)", "dong": "여의도동", "price": "18억 5,000", "date": "12.16", "rate": "108.8%", "isNew": true}, {"name": "경남아너스빌", "kind": "전세", "area": "59.8㎡", "floor": "14층", "year": "1998년 입주(29년차)", "dong": "양평동4가", "price": "6억", "date": "12.17", "rate": "109.1%", "isNew": true}], "url": "https://osil.kr/?r=11560", "lat": 37.4948, "lng": 126.90042, "z": 5}, "feeMax": 980, "feeShort": "팀장 330 · 직원 650", "mx": 29.0, "my": 29.5, "short": "디올시티", "stay": false, "mealOk": false, "highFee": false}, {"id": "542597", "img": "img/officetel-1.jpg", "region": "서울", "district": "성동구", "districtFull": "서울 성동구", "osilCode": "11200", "name": "왕십리역 어반홈스", "type": "오피스텔", "hot": false, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 3,000만", "일비 1만", "경력무관"], "sub": "계약 수수료 3,000만 · 일비 1만원 · 경력무관", "location": "서울 성동구 왕십리로22길 13 (도선동)", "office": "A동 2층 · 왕십리역 어반홈스", "fee": "팀 3,000만원 (5:5 지급 · 익일)", "dayPay": "10,000원", "stayPay": "상담 시 안내", "meal": "미제공", "career": "경력무관", "org": "대행 태성개발 · 신탁 교보자산신탁 · 시공 대건산업개발", "contactName": "인사담당", "contactPhone": "010-2355-6562", "points": ["총 84실 · 지하3층~13층 2개동", "왕십리역 4개 노선(추후 동북선·GTX-C) 도보 2분", "투룸 1억 할인 (5억1천~5억9천) · 26년 1월 준공", "10% 잔금유예 · 전세 4억 8,000"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/542597/", "osil": {"code": "11200", "district": "성동구", "districtFull": "서울 성동구", "count84": 6, "kpi": {"price": "11억 2,000", "rate": "86.2%", "name": "옥수파크힐스101동~116동", "kind": "전세", "isNew": false}, "rows": [{"name": "옥수파크힐스101동~116동", "kind": "전세", "area": "84.3㎡", "floor": "3층", "year": "2016년 입주(11년차)", "dong": "옥수동", "price": "11억 2,000", "date": "12.17", "rate": "86.2%", "isNew": false}, {"name": "옥수하이츠", "kind": "전세", "area": "84.9㎡", "floor": "7층", "year": "1998년 입주(29년차)", "dong": "옥수동", "price": "8억 2,000", "date": "12.16", "rate": "91.1%", "isNew": false}], "url": "https://osil.kr/?r=11200", "lat": 37.56327, "lng": 127.03483, "z": 5}, "feeMax": 3000, "feeShort": "팀 3,000만", "mx": 34.0, "my": 21.5, "short": "어반홈스", "stay": false, "mealOk": false, "highFee": true}, {"id": "549062", "img": "img/apt-2.jpg", "region": "대구", "district": "동구", "districtFull": "대구 동구", "osilCode": "27140", "name": "e편한세상 동대구역 센텀스퀘어", "type": "아파트", "hot": true, "roles": ["팀원"], "roleText": "팀원", "condChips": ["수수료 3,000만", "일비 1만", "경력무관"], "sub": "계약 수수료 3,000만 · 일비 1만원 · 경력무관", "location": "대구 동구 신천동 (동부로 140)", "office": "단지 내 상가 홍보관", "fee": "직원 3,000만원 · 상가 4% (사이드 대환영)", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 위더스씨앤디 · 시행 청우 · 시공 DL이앤씨 · 신탁 KB부동산신탁", "contactName": "본부장", "contactPhone": "010-5586-2674", "points": ["잔금유예 30% (2년 무이자 · 약 3억 5천만원 상당)", "계약금 10% — 1,000만원 계약서 발행 가능", "중도금 60% 대출 시 즉시 입주 · 동대구역 초역세권", "125타입 제외 마감 · 상가 임대가능"], "posted": "2026-12-17", "link": "https://www.bunyangline.com/recruit/view/549062/", "osil": {"code": "27140", "district": "동구", "districtFull": "대구 동구", "count84": 3, "kpi": {"price": "3억 3,000", "rate": "91.7%", "name": "동대구역더샵센터시티", "kind": "전세", "isNew": false}, "rows": [{"name": "동대구역더샵센터시티", "kind": "전세", "area": "84.9㎡", "floor": "2층", "year": "2022년 입주(5년차)", "dong": "신천동", "price": "3억 3,000", "date": "12.16", "rate": "91.7%", "isNew": false}, {"name": "대구 파라곤 프레스티지", "kind": "전세", "area": "84.9㎡", "floor": "4층", "year": "2023년 입주(4년차)", "dong": "율암동", "price": "3억", "date": "12.17", "rate": "93.8%", "isNew": false}], "url": "https://osil.kr/?r=27140", "apt": "27140|e편한세상동대구역센텀스퀘어", "lat": 35.876517, "lng": 128.627557}, "feeMax": 3000, "feeShort": "팀 3,000만", "mx": 68.0, "my": 54.0, "short": "센텀스퀘어", "stay": false, "mealOk": false, "highFee": true}, {"id": "553260", "img": "img/mixed-1.jpg", "region": "대구", "district": "중구", "districtFull": "대구 중구", "osilCode": "27110", "name": "더샵 중앙로역 센터폴", "type": "아파트·오피스텔", "hot": false, "roles": ["팀원"], "roleText": "팀원", "condChips": ["수수료 600만", "일비 1만", "경력 6개월+"], "sub": "계약 수수료 600만 · 일비 1만원 · 경력 6개월 이상", "location": "대구 중구 사일동 (국채보상로 585)", "office": "중앙로역 센터폴 (모델하우스)", "fee": "직원 600만원 (아파트·오피스텔 동일)", "dayPay": "10,000원 (월 2회 지급)", "stayPay": "미제공", "meal": "간식", "career": "6개월 이상", "org": "대행 (주)감성 · 시공 포스코이앤씨 · 신탁 KB부동산신탁", "contactName": "김인현 팀장", "contactPhone": "010-4263-6667", "points": ["최대 22% 할인분양 · 일부 세대 주택수 미포함", "1호선 유일 지하철 직결 아파트 · 대구 최중심 입지", "수수료 월 2회 지급 (2차 계약금 입금일 기준)", "오피스텔 2주 만에 완판 · 사이드 환영"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553260/", "osil": {"code": "27110", "district": "중구", "districtFull": "대구 중구", "count84": 1, "kpi": {"price": "3억 7,000", "rate": "97.4%", "name": "대봉서한포레스트", "kind": "전세", "isNew": true}, "rows": [{"name": "대봉서한포레스트", "kind": "전세", "area": "84.9㎡", "floor": "10층", "year": "2022년 입주(5년차)", "dong": "대봉동", "price": "3억 7,000", "date": "12.16", "rate": "97.4%", "isNew": true}, {"name": "남산롯데캐슬센트럴스카이", "kind": "전세", "area": "59.9㎡", "floor": "25층", "year": "2021년 입주(6년차)", "dong": "남산동", "price": "2억 9,000", "date": "12.17", "rate": "85.3%", "isNew": false}], "url": "https://osil.kr/?r=27110", "apt": "27110|더샵중앙로역센터폴", "lat": 35.871319, "lng": 128.594514}, "feeMax": 600, "feeShort": "600만", "mx": 62.0, "my": 59.0, "short": "센터폴", "stay": false, "mealOk": false, "highFee": false}, {"id": "547326", "img": "img/apt-4.jpg", "region": "대구", "district": "중구", "districtFull": "대구 중구", "osilCode": "27110", "name": "동인힐스테이트 더 스카이", "type": "아파트·오피스텔", "hot": false, "roles": ["팀원"], "roleText": "팀원", "condChips": ["계약 수수료", "일비 1만", "경력무관"], "sub": "계약 수수료 · 일비 1만원 · 경력무관 (전세분양)", "location": "대구 중구 동인동1가 (태평로 240)", "office": "상가 153호 · 동인힐스테이트 더 스카이", "fee": "수수료 현장 문의 (계약 수수료)", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 삼원알디에이 · 시행 동인동디엠 · 시공 현대엔지니어링 · 신탁 하나자산신탁", "contactName": "박팀장", "contactPhone": "010-5155-1292", "points": ["회사보유분 전세분양 — 주변 시세보다 1억 이상 저렴", "오피스텔 25평 1억 9,600~2억 3,900만원 · 대출 최대 70% · 이자지원 400", "아파트 35평 2억 5,500~3억 4,900만원 · 대출 최대 80% · 이자지원 600", "즉시 투입 · 사이드 환영"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/547326/", "osil": {"code": "27110", "district": "중구", "districtFull": "대구 중구", "count84": 1, "kpi": {"price": "3억 7,000", "rate": "97.4%", "name": "대봉서한포레스트", "kind": "전세", "isNew": true}, "rows": [{"name": "대봉서한포레스트", "kind": "전세", "area": "84.9㎡", "floor": "10층", "year": "2022년 입주(5년차)", "dong": "대봉동", "price": "3억 7,000", "date": "12.16", "rate": "97.4%", "isNew": true}, {"name": "남산롯데캐슬센트럴스카이", "kind": "전세", "area": "59.9㎡", "floor": "25층", "year": "2021년 입주(6년차)", "dong": "남산동", "price": "2억 9,000", "date": "12.17", "rate": "85.3%", "isNew": false}], "url": "https://osil.kr/?r=27110", "apt": "27110|힐스테이트동인더스카이", "lat": 35.872253, "lng": 128.603297}, "feeMax": 0, "feeShort": "수수료 협의", "mx": 64.0, "my": 63.5, "short": "동인힐스", "stay": false, "mealOk": false, "highFee": false}, {"id": "553708", "img": "img/apt-1.jpg", "region": "부산", "district": "사상구", "districtFull": "부산 사상구", "osilCode": "26530", "name": "엄궁역 트라비스 하늘채", "type": "아파트", "hot": false, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 960만", "일비 1만", "경력무관"], "sub": "계약 수수료 880~960만 · 일비 1만원 · 경력무관", "location": "부산 사상구 엄궁동 412 일원", "office": "견본주택 · 부산 사상구 괘법동 544-15", "fee": "판상형 팀 880만(270/610) · 타워형 팀 960만(320/640)", "dayPay": "10,000원 (한 달 2회)", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 진광 · 시공 코오롱글로벌 · 시행 엄궁1구역 재개발", "contactName": "노영진 본부장", "contactPhone": "010-5001-1382", "points": ["지하5층~지상36층 13개동 · 1,670세대(일반분양 1,061세대)", "2030년 3월 입주 예정 · 부산지하철 5호선 직통연결", "수수료 매월 15일 결제 · 일비 한 달 2회", "광고비 50% 지원 · 수수료 인상"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553708/", "osil": {"code": "26530", "district": "사상구", "districtFull": "부산 사상구", "count84": 2, "kpi": {"price": "1억 9,000", "rate": "92.7%", "name": "반도보라", "kind": "전세", "isNew": true}, "rows": [{"name": "반도보라", "kind": "전세", "area": "85㎡", "floor": "19층", "year": "1996년 입주(31년차)", "dong": "주례동", "price": "1억 9,000", "date": "12.16", "rate": "92.7%", "isNew": true}, {"name": "엄궁2차한신", "kind": "월세", "area": "84.9㎡", "floor": "1층", "year": "1999년 입주(28년차)", "dong": "엄궁동", "price": "65만원/월 · 보증 1,000만", "date": "12.15", "rate": "—", "isNew": false}], "url": "https://osil.kr/?r=26530", "apt": "26530|엄궁역 트라비스 하늘채", "lat": 35.127754, "lng": 128.971483}, "feeMax": 960, "feeShort": "880~960만", "mx": 73.0, "my": 77.0, "short": "트라비스", "stay": false, "mealOk": false, "highFee": false}, {"id": "552562", "img": "img/apt-4.jpg", "region": "부산", "district": "연제구", "districtFull": "부산 연제구", "osilCode": "26470", "name": "연제갤러리자이", "type": "아파트", "hot": true, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 550만", "일비 1만", "경력무관"], "sub": "계약 수수료 550만 · 일비 1만원 · 경력무관", "location": "부산 연제구 연산동 1122-2", "office": "모델하우스 · 부산 수영구 망미동 640-14", "fee": "팀원 380만원 · 팀장 170만원", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 엠비 · 시행·시공 GS건설", "contactName": "전준우 본부장", "contactPhone": "010-3067-9004", "points": ["연산역 7번출구 도보 4분 · 청약 가장 많이 나간 현장", "계약금 1,000만원(1차) · 중도금 무이자 · 옵션 대부분 무상", "광고비 50% 지원 · 즉시 투입", "모델하우스 문의 051-791-1000"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/552562/", "osil": {"code": "26470", "district": "연제구", "districtFull": "부산 연제구", "count84": 4, "kpi": {"price": "5억 5,000", "rate": "74.3%", "name": "레이카운티(2단지)", "kind": "전세", "isNew": false}, "rows": [{"name": "레이카운티(2단지)", "kind": "전세", "area": "84.8㎡", "floor": "19층", "year": "2023년 입주(4년차)", "dong": "거제동", "price": "5억 5,000", "date": "12.16", "rate": "74.3%", "isNew": false}, {"name": "더샵파크시티", "kind": "전세", "area": "85㎡", "floor": "12층", "year": "2015년 입주(12년차)", "dong": "연산동", "price": "4억 4,000", "date": "12.16", "rate": "98.9%", "isNew": false}], "url": "https://osil.kr/?r=26470", "lat": 35.19055, "lng": 129.08007, "z": 5}, "feeMax": 550, "feeShort": "550만", "mx": 81.0, "my": 74.0, "short": "갤러리자이", "stay": false, "mealOk": false, "highFee": false}, {"id": "551837", "img": "img/officetel-1.jpg", "region": "부산", "district": "부산진구", "districtFull": "부산 부산진구", "osilCode": "26230", "name": "아뜰리에933", "type": "오피스텔", "hot": true, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 2,000만", "숙소비 30만", "일비 1만"], "sub": "계약 수수료 2,000만 · 숙소비 30만 · 일비 1만원 · 경력무관", "location": "부산 부산진구 양정동 406-5", "office": "상가 홍보관 · 중앙대로 933 (양정동)", "fee": "팀 2,000만원 (팀장 700 / 직원 1,300 · 주 1회)", "dayPay": "10,000원", "stayPay": "300,000원 (타지역 거주자)", "meal": "미제공", "career": "경력무관", "org": "대행 하임그룹 · 시행·시공 대성문", "contactName": "김용성 본부장", "contactPhone": "010-9434-8333", "points": ["2025년 12월 준공 · 총 230세대 (아파트 72·오피스텔 158)", "전용 84㎡ 주거용 오피스텔", "분양가 2억 할인 · 잔금 30% 4년 유예 · 선납할인 약 5,600만원", "풀옵션 · 광고비 50% 선지원"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/551837/", "osil": {"code": "26230", "district": "부산진구", "districtFull": "부산 부산진구", "count84": 8, "kpi": {"price": "3억 8,000", "rate": "65.5%", "name": "가야역롯데캐슬스카이엘", "kind": "전세", "isNew": false}, "rows": [{"name": "가야역롯데캐슬스카이엘", "kind": "전세", "area": "84.8㎡", "floor": "3층", "year": "2026년 입주(1년차)", "dong": "가야동", "price": "3억 8,000", "date": "12.17", "rate": "65.5%", "isNew": false}, {"name": "서면지원더뷰파크", "kind": "전세", "area": "84.3㎡", "floor": "7층", "year": "2021년 입주(6년차)", "dong": "부암동", "price": "3억 7,000", "date": "12.16", "rate": "88.1%", "isNew": false}], "url": "https://osil.kr/?r=26230", "apt": "26230|아틀리에933", "lat": 35.173544, "lng": 129.070686}, "feeMax": 2000, "feeShort": "팀 2,000만", "mx": 78.0, "my": 80.0, "short": "아뜰리에933", "stay": true, "mealOk": false, "highFee": true}, {"id": "553731", "img": "img/apt-2.jpg", "region": "대전", "district": "중구", "districtFull": "대전 중구", "osilCode": "30140", "name": "와이즈 오르테가1642", "type": "아파트", "hot": false, "roles": ["팀장", "팀원"], "roleText": "팀장 · 팀원", "condChips": ["수수료 750만", "숙소비 20만", "일비 1만", "중식"], "sub": "팀 수수료 750만 · 숙소비 20만 · 일비 1만원 · 중식 제공", "location": "대전 중구 문창동 42-4 일원", "office": "홍보관 · 대전 유성구 용계동 669-9", "fee": "팀 750만원 (팀장 250 / 직원 500) · 한 달 두 번 결재", "dayPay": "10,000원", "stayPay": "200,000원", "meal": "중식 제공", "career": "경력무관", "org": "대행 와이앤제이 컴퍼니 · 시행 (주)와이즈클래스케이 · 시공 대우산업개발 · 신탁 코리아신탁", "contactName": "조국희 본부장", "contactPhone": "010-5691-7942", "points": ["1,642세대 · 12월 18일 그랜드 오픈 (계약서 발행 가능)", "10년 민간임대 — 26평 2억대 · 36평 3억대", "유보 없음 · 한 달 두 번 결재 · 초반 시상 추가수수료", "숙소비 20만원 · 일비 1만원 · 중식 제공 · 광고비 80억 책정"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553731/", "osil": {"code": "30140", "district": "중구", "districtFull": "대전 중구", "count84": 1, "kpi": {"price": "6억 9,000", "rate": "71.1%", "name": "센트럴파크3단지", "kind": "매매", "isNew": false}, "rows": [{"name": "센트럴파크3단지", "kind": "매매", "area": "123.6㎡", "floor": "4층", "year": "2007년 입주(20년차)", "dong": "문화동", "price": "6억 9,000", "date": "12.16", "rate": "71.1%", "isNew": false}, {"name": "목동더샵리슈빌", "kind": "전세", "area": "60㎡", "floor": "15층", "year": "2022년 입주(5년차)", "dong": "목동", "price": "3억 5,000", "date": "12.17", "rate": "97.2%", "isNew": false}], "url": "https://osil.kr/?r=30140", "lat": 36.32106, "lng": 127.43265, "z": 5}, "feeMax": 750, "feeShort": "팀 750만", "mx": 40.5, "my": 51.0, "short": "와이즈", "stay": true, "mealOk": true, "highFee": false}, {"id": "551554", "img": "img/apt-1.jpg", "region": "대전", "district": "중구", "districtFull": "대전 중구", "osilCode": "30140", "name": "서대전 성원상떼빌", "type": "아파트", "hot": true, "roles": ["본부장", "팀장"], "roleText": "본부장 · 팀장", "condChips": ["수수료 1,220만", "숙소비 30만", "일비 2만"], "sub": "본부 수수료 1,220만 · 숙소비 30만 · 일비 2만원", "location": "대전 중구 유천동 332-28", "office": "현장 및 홍보관 · 대전 중구 유천동 332-28", "fee": "본부 1,220만원 (팀장 170 / 팀장 350 / 직원 700)", "dayPay": "20,000원", "stayPay": "300,000원", "meal": "미제공", "career": "경력무관", "org": "대행 굿플랜파트너스 · 시행 베네치아홀딩스 · 시공 성원건설", "contactName": "관리자", "contactPhone": "010-9091-0720", "points": ["10년 장기 민간임대 · 508세대 · 사업승인 완료 · 토지 100%", "확정 임대가 — 보증금 7,900~1억 1천 / 월 28~49만원", "수수료 익일지급(유보없음) · 계약자 소개비 100% 지원", "대전도시철도 2호선 버드내네거리역 역세권 · 10년 후 시세 80% 매입"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/551554/", "osil": {"code": "30140", "district": "중구", "districtFull": "대전 중구", "count84": 1, "kpi": {"price": "6억 9,000", "rate": "71.1%", "name": "센트럴파크3단지", "kind": "매매", "isNew": false}, "rows": [{"name": "센트럴파크3단지", "kind": "매매", "area": "123.6㎡", "floor": "4층", "year": "2007년 입주(20년차)", "dong": "문화동", "price": "6억 9,000", "date": "12.16", "rate": "71.1%", "isNew": false}, {"name": "목동더샵리슈빌", "kind": "전세", "area": "60㎡", "floor": "15층", "year": "2022년 입주(5년차)", "dong": "목동", "price": "3억 5,000", "date": "12.17", "rate": "97.2%", "isNew": false}], "url": "https://osil.kr/?r=30140", "lat": 36.31494, "lng": 127.3917, "z": 5}, "feeMax": 1220, "feeShort": "본부 1,220만", "mx": 45.0, "my": 59.0, "short": "성원상떼빌", "stay": true, "mealOk": false, "highFee": true}, {"id": "553388", "img": "img/apt-3.jpg", "region": "대전", "district": "중구", "districtFull": "대전 중구", "osilCode": "30140", "name": "오룡역 효성해링턴", "type": "아파트", "hot": false, "roles": ["팀원"], "roleText": "팀원", "condChips": ["수수료 530~800만", "일비 1만", "경력무관"], "sub": "계약 수수료 530~800만 · 일비 1만원 · 경력무관", "location": "대전 중구 용두동 722-1 일원", "office": "모델하우스 · 대전 중구 용두동 112-10 (오룡역 오룡약국 옆)", "fee": "530~800만원 (팀장 수수료는 개별 문의)", "dayPay": "10,000원", "stayPay": "미제공", "meal": "미제공", "career": "경력무관", "org": "대행 Clk · 시행 (주)와이지개발 · 시공 진흥기업 · 신탁 한국투자부동산신탁", "contactName": "이미경", "contactPhone": "010-9735-0521", "points": ["2029년 6월 준공 예정 · 총 427세대(84 타입) · 지하5층~지상26층 5개동", "계약금 500만원 정액제 · 계약자 축하금 2,000만원+@", "수수료 100% 익일지급 · 개인광고 50% 지원", "모델하우스 오룡역 앞 이전 — 현장이 바로 보임"], "posted": "2026-12-18", "link": "https://www.bunyangline.com/recruit/view/553388/", "osil": {"code": "30140", "district": "중구", "districtFull": "대전 중구", "count84": 1, "kpi": {"price": "6억 9,000", "rate": "71.1%", "name": "센트럴파크3단지", "kind": "매매", "isNew": false}, "rows": [{"name": "센트럴파크3단지", "kind": "매매", "area": "123.6㎡", "floor": "4층", "year": "2007년 입주(20년차)", "dong": "문화동", "price": "6억 9,000", "date": "12.16", "rate": "71.1%", "isNew": false}, {"name": "목동더샵리슈빌", "kind": "전세", "area": "60㎡", "floor": "15층", "year": "2022년 입주(5년차)", "dong": "목동", "price": "3억 5,000", "date": "12.17", "rate": "97.2%", "isNew": false}], "url": "https://osil.kr/?r=30140", "apt": "30140|해링턴플레이스 오룡역", "lat": 36.330608, "lng": 127.406402}, "feeMax": 800, "feeShort": "530~800만", "mx": 49.0, "my": 53.0, "short": "오룡역", "stay": false, "mealOk": false, "highFee": false}];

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

  /* ---------------- auth (localStorage 데모 계정) ---------------- */

  var authStore = readJSON(KEY.auth, null);
  if (!authStore || typeof authStore !== 'object') authStore = {};
  if (!Array.isArray(authStore.users)) authStore.users = [];
  var session = (authStore.session && authStore.session.name) ? authStore.session : null;

  function authNorm(v) { return String(v || '').trim().toLowerCase().replace(/[\s-]/g, ''); }
  function authHash(pw) {
    var h = 2166136261;
    var s = 'ob-auth:' + String(pw || '');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h.toString(16);
  }
  function saveAuth() { writeJSON(KEY.auth, { users: authStore.users, session: session }); }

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
   * osil.kr/map 은 ?r= 시군구 5자리 코드를 주면 그 구·군 단지가 모두 보이게 확대해 연다. 없으면 시·도 slug로.
   * v28: 현장에 대응하는 오실 단지가 있으면 &apt=단지코드(예: 27140|e편한세상동대구역센텀스퀘어)를 함께 넘겨
   *      지도가 그 단지를 자동 선택·확대(단지 카드 열림)한 채로 뜨게 한다.
   *      오실 지도에 아직 없는 현장(오피스텔·신규 분양 등)은 &lat=&lng=&z= 좌표로 같은 자리까지 확대만 한다.
   */
  function osilMapUrl(site) {
    var o = (site && site.osil) || {};
    var gu = o.code ? String(o.code) : '';
    var parts = [];
    if (/^\d{5}$/.test(gu)) parts.push('r=' + gu);
    else {
      var region = site && OSIL_MAP_REGION[site.region];
      if (region) parts.push('r=' + region);
    }
    if (o.apt) parts.push('apt=' + encodeURIComponent(o.apt));
    else if (typeof o.lat === 'number' && typeof o.lng === 'number') {
      parts.push('lat=' + o.lat, 'lng=' + o.lng, 'z=' + (o.z || 5));
    }
    return 'https://osil.kr/map' + (parts.length ? '?' + parts.join('&') : '');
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

  function openOverlay(el) {
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('is-locked');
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
    if (!document.querySelector('.overlay.is-open')) document.documentElement.classList.remove('is-locked');
  }
  function closeAllOverlays() {
    $$('.overlay.is-open').forEach(closeOverlay);
  }

  /* ---------------- auth UI (로그인 / 회원가입) ---------------- */

  var authOverlay = document.getElementById('authOverlay');
  var SNS_LABEL = { kakao: '카카오', naver: '네이버', google: '구글' };

  function showAuthErr(id, msg) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
  }
  function setAuthTab(tab) {
    tab = tab === 'signup' ? 'signup' : 'login';
    $$('.auth-tab').forEach(function (b) {
      var on = b.getAttribute('data-authtab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    var lp = document.getElementById('authPaneLogin');
    var sp = document.getElementById('authPaneSignup');
    if (lp) lp.hidden = tab !== 'login';
    if (sp) sp.hidden = tab !== 'signup';
    showAuthErr('loginErr', '');
    showAuthErr('signupErr', '');
  }
  function openAuthModal(tab) {
    if (!authOverlay) return;
    closeRegionNav();
    setAuthTab(tab);
    openOverlay(authOverlay);
    setTimeout(function () {
      var pane = document.getElementById(tab === 'signup' ? 'authPaneSignup' : 'authPaneLogin');
      var first = pane ? pane.querySelector('input') : null;
      if (first) first.focus();
    }, 40);
  }
  function updateAuthUI() {
    var logged = !!(session && session.name);
    $$('[data-auth-open]').forEach(function (b) { b.hidden = logged; });
    $$('[data-auth-user]').forEach(function (el) {
      el.hidden = !logged;
      el.title = logged && session.method && session.method !== 'email' ? (SNS_LABEL[session.method] || session.method) + ' 간편 로그인' : '';
    });
    $$('[data-auth-name]').forEach(function (el) { el.textContent = logged ? session.name : ''; });
    $$('[data-logout]').forEach(function (b) { b.hidden = !logged; });
  }
  function finishLogin(msg) {
    saveAuth();
    updateAuthUI();
    if (authOverlay) closeOverlay(authOverlay);
    toast(msg);
  }
  function doLogin() {
    var f = document.getElementById('loginForm');
    if (!f) return;
    var id = (f.elements.id.value || '').trim();
    var pw = f.elements.pw.value || '';
    if (!id || !pw) { showAuthErr('loginErr', '이메일(또는 휴대폰)과 비밀번호를 입력해 주세요.'); return; }
    var key = authNorm(id);
    var user = null;
    for (var i = 0; i < authStore.users.length; i++) {
      if (authStore.users[i].contactNorm === key) { user = authStore.users[i]; break; }
    }
    if (!user) { showAuthErr('loginErr', '가입된 계정을 찾을 수 없어요. 회원가입을 먼저 해 주세요.'); return; }
    if (user.pw !== authHash(pw)) { showAuthErr('loginErr', '비밀번호가 맞지 않아요. 다시 확인해 주세요.'); return; }
    session = { name: user.name, contact: user.contact, method: user.method || 'email', joinedAt: user.joinedAt };
    f.reset();
    finishLogin(user.name + '님, 어서 오세요!');
  }
  function doSignup() {
    var f = document.getElementById('signupForm');
    if (!f) return;
    var name = (f.elements.name.value || '').trim();
    var contact = (f.elements.contact.value || '').trim();
    var pw = f.elements.pw.value || '';
    if (!name) { showAuthErr('signupErr', '이름 또는 닉네임을 입력해 주세요.'); return; }
    if (!contact) { showAuthErr('signupErr', '휴대폰 번호 또는 이메일을 입력해 주세요.'); return; }
    var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    var isPhone = /^01[016789]\d{7,9}$/.test(authNorm(contact));
    if (!isEmail && !isPhone) { showAuthErr('signupErr', '휴대폰 번호(010-0000-0000) 또는 올바른 이메일 주소를 입력해 주세요.'); return; }
    if (pw.length < 4) { showAuthErr('signupErr', '비밀번호는 4자 이상으로 정해 주세요.'); return; }
    var key = authNorm(contact);
    if (authStore.users.some(function (u) { return u.contactNorm === key; })) {
      showAuthErr('signupErr', '이미 가입된 연락처예요. 로그인 탭에서 로그인해 주세요.'); return;
    }
    var now = new Date().toISOString();
    var user = { name: name, contact: contact, contactNorm: key, pw: authHash(pw), method: 'email', joinedAt: now };
    authStore.users.push(user);
    session = { name: name, contact: contact, method: 'email', joinedAt: now };
    f.reset();
    finishLogin(name + '님, 회원가입이 완료됐어요');
  }
  function doSnsLogin(provider) {
    var label = SNS_LABEL[provider] || provider;
    session = { name: label + ' 회원', contact: '', method: provider, joinedAt: new Date().toISOString() };
    finishLogin(label + ' 간편 로그인(데모)으로 로그인됐어요');
  }
  function doLogout() {
    session = null;
    saveAuth();
    updateAuthUI();
    toast('로그아웃됐어요');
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
      '    <span class="tag' + (s.hot ? ' warm' : '') + '">' + (s.hot ? 'HOT' : s.stay ? '숙소비' : s.mealOk ? '중식' : esc(s.region)) + '</span>' +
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
      '  <img class="osil-logo" src="img/osil-mark.jpg?v=32" width="40" height="40" alt="오실" decoding="async" />' +
      '  <span class="hero-body">' +
      '    <span class="hero-t">오실 오늘의 실거래</span>' +
      '    <span class="hero-s">' + esc(NATIONAL.date) + ' 새벽 공개 · 최근 3일 새 공개 ' + esc(NATIONAL.newCount) + '건 · 신고가 ' + esc(NATIONAL.newHigh) + '건</span>' +
      '    <span class="hero-s dim">현장 상담할 때 바로 꺼내 보는 전국 아파트 실거래가·분양권·입주물량 실시간 지도<span class="hero-go">osil.kr →</span></span>' +
      '  </span>' +
      '</a>';
  }

  function bannerHTML() {
    return '' +
      '<a class="osil-banner pc-only" href="' + esc(NATIONAL.url) + '" target="_blank" rel="noopener" style="margin-bottom:12px">' +
      '  <img class="osil-logo" src="img/osil-mark.jpg?v=32" width="40" height="40" alt="오실" loading="lazy" decoding="async" />' +
      '  <span class="osil-banner-txt">' +
      '    <strong>오늘 실거래, 오실에서 확인</strong>' +
      '    <span>현장 상담할 때 바로 꺼내 보는 전국 아파트 실거래가·분양권·입주물량 실시간 지도</span>' +
      '  </span>' +
      '  <span class="arrow">osil.kr →</span>' +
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
      '  <div class="c-point">오실 지역 실거래 · ' + esc(s.district || s.region) + ' 최근 3일 84㎡ 주요거래와 신고가를 확인하세요 <span class="go">→</span></div>' +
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

  function osilRowHtml(r) {
    var price = r.kind === '월세' ? esc(r.price) : esc(r.price) + '원';
    var rate = (r.rate && r.rate !== '—') ? '고점대비 ' + esc(r.rate) : '';
    return '' +
      '<div class="w-row">' +
      '  <div class="w-row-main">' +
      '    <div class="w-name">' + esc(r.name) + (r.isNew ? ' <em class="bd-new">신고가</em>' : '') + '</div>' +
      '    <div class="w-meta">' + esc(r.kind) + ' · 전용 ' + esc(r.area) + ' · ' + esc(r.floor) + ' · ' + esc(r.date) + ' 계약 · ' + esc(r.dong) + '</div>' +
      '  </div>' +
      '  <div class="w-row-right"><div class="w-price">' + price + '</div>' + (rate ? '<div class="w-rate">' + rate + '</div>' : '') + '</div>' +
      '</div>';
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
    var kpi = o.kpi || { price: '—', rate: '—' };
    var rows = (o.rows || []).map(osilRowHtml).join('');
    return '' +
      '<section class="widget" aria-label="오실 현장 주변 실거래">' +
      '  <div class="w-head"><div class="w-title">오실 현장 주변 실거래</div><div class="w-date">' + esc(NATIONAL.date) + ' 새벽 공개</div></div>' +
      '  <div class="w-body">' +
      '    <div class="kpis">' +
      '      <div class="kpi"><b>84㎡</b><span>' + esc(o.district) + ' 최근 3일 ' + esc(o.count84) + '건</span></div>' +
      '      <div class="kpi"><b>' + esc(kpi.price) + '</b><span>주변 최고 실거래</span></div>' +
      '      <div class="kpi"><b>' + esc(kpi.rate) + '</b><span>전고점 대비</span></div>' +
      '    </div>' +
      '    <div class="w-label"><span>인근 단지 최근 거래</span><span class="w-label-r">최근 3일 금액순 상위</span></div>' +
           rows +
      '    <a class="btn-gold" href="' + esc(osilMapUrl(s)) + '" target="_blank" rel="noopener">' + esc(o.district) + ' 실거래 지도로 보기 →</a>' +
      '    <p class="w-note">※ 국토교통부 실거래가 공개시스템 신고분(' + esc(NATIONAL.period) + ' 계약) · 오실(osil.kr). 신고 지연·정정으로 실제와 다를 수 있습니다.</p>' +
      '  </div>' +
      '</section>';
  }

  function callBtnHTML(s) {
    if (s.contactPhone && s.contactPhone.replace(/[^0-9+]/g, '')) {
      return '<a class="btn-call" href="' + esc(telHref(s.contactPhone)) + '" aria-label="' + esc(s.name + ' 전화 문의 ' + s.contactPhone) + '"><svg class="ic" aria-hidden="true"><use href="#i-phone"/></svg>전화 문의</a>';
    }
    return '<button class="btn-call" type="button" data-nophone="1"><svg class="ic" aria-hidden="true"><use href="#i-phone"/></svg>전화 문의</button>';
  }

  function detailHtml(s) {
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
      '<h2 class="d-title" id="detailTitle">' + esc(s.name) + '<br>' + esc(s.roleText) + ' 모집</h2>' +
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
    document.documentElement.classList.add('is-locked');
    var url = location.pathname + '?site=' + encodeURIComponent(id);
    try {
      if (opts.replace) { history.replaceState({ mobDetail: id }, '', url); state.mobDetailPushed = false; }
      else { history.pushState({ mobDetail: id }, '', url); state.mobDetailPushed = true; }
    } catch (e) { /* ignore */ }
  }

  function hideMobDetail() {
    var el = document.getElementById('mobDetail');
    if (!el || el.hidden) { state.mobDetailId = null; document.documentElement.classList.remove('is-locked'); return; }
    el.hidden = true;
    state.mobDetailId = null;
    document.documentElement.classList.remove('is-locked');
    window.scrollTo(0, state.mobListScroll || 0);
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
      '    <button type="button" data-info="1">데모 고지</button>' +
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

  function updateMapOverlays(pins) {
    clearMapOverlays();
    if (!mapState.ready || !mapState.map || !mapState.maps) return;
    var maps = mapState.maps;
    pins.forEach(function (s) {
      var c = siteCoords(s);
      if (!c) return;
      var on = s.id === state.mapSel;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kmap-pin-btn' + (on ? ' is-selected' : '');
      btn.setAttribute('data-map-pin', s.id);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', s.name + ' ' + (s.feeShort || '') + ' 현장 요약 카드 열기');
      btn.innerHTML = '<span class="kmap-pin-dot"></span><span class="kmap-pin-name">' + esc(s.short || s.name) + '</span><span class="kmap-pin-fee">' + esc(s.feeShort || '수수료 협의') + '</span>';
      var overlay = new maps.CustomOverlay({
        content: btn,
        position: new maps.LatLng(c.lat, c.lng),
        xAnchor: 0.5,
        yAnchor: 1.12,
        zIndex: on ? 12 : 5
      });
      overlay.setMap(mapState.map);
      mapState.overlays.push(overlay);
    });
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
    var card = document.getElementById('mapCard');
    var padLeft = card && !card.hidden ? 420 : 70;
    try { mapState.map.setBounds(bounds, 80, 70, 70, padLeft); } catch (e) {}
  }

  function mapCardHTML(s) {
    return '' +
      '<div class="kmap-card-head">' +
      '  <button class="kmap-card-back" type="button" data-map-back="1">← 뒤로가기</button>' +
      '  <span class="kmap-card-region">' + esc(s.region) + ' · ' + esc(s.district || '') + '</span>' +
      '</div>' +
      '<div class="kmap-card-photo"><img src="' + esc(sitePhoto(s)) + '" alt="' + esc(s.name) + ' 예시 사진" decoding="async" /></div>' +
      '<div class="kmap-card-body">' +
      '  <div class="kmap-card-badges">' +
      '    <span class="bd bd-type">' + esc(s.type || '아파트') + '</span>' +
           (s.hot ? '<span class="bd bd-hot">HOT 현장</span>' : '') +
      '  </div>' +
      '  <h3 class="kmap-card-title">' + esc(s.name) + ' ' + esc(s.roleText) + ' 모집</h3>' +
      '  <p class="kmap-card-loc">📍 ' + esc(s.location || s.districtFull || '') + '</p>' +
      '  <div class="kmap-card-fee"><span>수수료</span><b>' + esc(s.feeShort || '수수료 협의') + '</b></div>' +
      '  <p class="kmap-card-sub">' + esc(s.sub || '') + '</p>' +
      '  <div class="kmap-card-btns">' +
      '    <button class="btn-primary" type="button" data-map-detail="' + esc(s.id) + '">현장 상세 보기 →</button>' +
      '    <a class="btn-gold" href="' + esc(osilMapUrl(s)) + '" target="_blank" rel="noopener">오실 실거래 지도로 보기 →</a>' +
      '  </div>' +
      '</div>';
  }

  function renderMapCard(s) {
    var card = document.getElementById('mapCard');
    if (!card) return;
    if (!s) { card.hidden = true; card.innerHTML = ''; return; }
    card.innerHTML = mapCardHTML(s);
    card.hidden = false;
    card.scrollTop = 0;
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

  function mapSelect(id) {
    var s = findSite(id);
    if (!s) return;
    state.mapSel = id;
    renderMapCard(s);
    updateMapOverlays(mapPins());
    var c = siteCoords(s);
    if (c && mapState.ready && mapState.map && mapState.maps) {
      try { mapState.map.panTo(new mapState.maps.LatLng(c.lat, c.lng)); } catch (e) {}
    }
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

    if (!state.mapSel || !pins.some(function (s) { return s.id === state.mapSel; })) {
      var prefer = (state.selectedId && pins.some(function (s) { return s.id === state.selectedId; })) ? state.selectedId : (pins[0] ? pins[0].id : null);
      state.mapSel = prefer;
    }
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
      fitMapToPins(pins);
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

  // 로그인 / 회원가입 (localStorage 데모 계정)
  var loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', function (e) { e.preventDefault(); doLogin(); });
  var signupForm = document.getElementById('signupForm');
  if (signupForm) signupForm.addEventListener('submit', function (e) { e.preventDefault(); doSignup(); });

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

  // 오버레이 닫기 (배경 클릭 · [data-close] · ESC)
  [applyOverlay, postOverlay, infoOverlay, document.getElementById('installOverlay'), detailOverlay, authOverlay].forEach(function (ov) {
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
    if ((el = t.closest('[data-auth-open]'))) { openAuthModal(el.getAttribute('data-auth-open')); return; }
    if ((el = t.closest('[data-authtab]'))) { setAuthTab(el.getAttribute('data-authtab')); return; }
    if ((el = t.closest('[data-sns]'))) { doSnsLogin(el.getAttribute('data-sns')); return; }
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
      if (state.view === 'map') renderMap();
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
    if ((el = t.closest('[data-inquiry]'))) { toast('데모 사이트예요 · 실제 문의는 접수되지 않아요'); return; }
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

  /* ---------------- 화면 캡처 (Alt+1 · 웨일식 영역 선택) ---------------- */

  var capOverlay = document.getElementById('capOverlay');
  var capBox = document.getElementById('capBox');
  var capSize = document.getElementById('capSize');
  var cap = { active: false, dragging: false, busy: false, sx: 0, sy: 0, rect: null };

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function capStamp(d) {
    return String(d.getFullYear()) + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' +
      pad2(d.getHours()) + pad2(d.getMinutes()) + pad2(d.getSeconds());
  }
  function capViewport() {
    return {
      w: document.documentElement.clientWidth || window.innerWidth,
      h: document.documentElement.clientHeight || window.innerHeight
    };
  }
  function capClamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function capRenderRect(x, y, w, h) {
    if (capBox) {
      capBox.style.left = x + 'px';
      capBox.style.top = y + 'px';
      capBox.style.width = w + 'px';
      capBox.style.height = h + 'px';
    }
    if (capSize) {
      capSize.textContent = Math.round(w) + ' × ' + Math.round(h) + ' px';
      var vp = capViewport();
      var labelTop = y - 30;
      if (labelTop < 8) labelTop = Math.min(vp.h - 30, y + 8);
      var labelLeft = capClamp(x, 8, Math.max(8, vp.w - 110));
      capSize.style.left = labelLeft + 'px';
      capSize.style.top = labelTop + 'px';
    }
  }

  function capUpdate(cx, cy) {
    var vp = capViewport();
    var x1 = capClamp(cap.sx, 0, vp.w);
    var y1 = capClamp(cap.sy, 0, vp.h);
    var x2 = capClamp(cx, 0, vp.w);
    var y2 = capClamp(cy, 0, vp.h);
    var x = Math.min(x1, x2), y = Math.min(y1, y2);
    var w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
    cap.rect = { x: x, y: y, w: w, h: h };
    capRenderRect(x, y, w, h);
  }

  function capOpenPicker() {
    if (!capOverlay) return;
    if (cap.active || cap.busy) return;
    if (typeof window.html2canvas !== 'function') {
      toast('캡처 라이브러리를 불러오지 못했어요');
      return;
    }
    cap.active = true;
    cap.dragging = false;
    cap.rect = null;
    capOverlay.hidden = false;
    capOverlay.classList.remove('is-selecting');
    if (capBox) capBox.hidden = true;
    if (capSize) capSize.hidden = true;
    document.documentElement.classList.add('is-capture');
    var ae = document.activeElement;
    if (ae && ae.blur) { try { ae.blur(); } catch (err) {} }
  }

  function capHideOverlay() {
    cap.active = false;
    cap.dragging = false;
    cap.rect = null;
    if (capOverlay) {
      capOverlay.hidden = true;
      capOverlay.classList.remove('is-selecting');
    }
    if (capBox) capBox.hidden = true;
    if (capSize) capSize.hidden = true;
    document.documentElement.classList.remove('is-capture');
  }

  function capCancel() {
    capHideOverlay();
  }

  function capDownload(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    try { a.click(); } catch (err) {}
    setTimeout(function () {
      try { URL.revokeObjectURL(url); } catch (err) {}
      if (a.parentNode) a.parentNode.removeChild(a);
    }, 4000);
  }

  function capCopyClipboard(blob) {
    try {
      if (navigator.clipboard && navigator.clipboard.write && typeof window.ClipboardItem === 'function') {
        var item = new ClipboardItem({ 'image/png': blob });
        navigator.clipboard.write([item]).catch(function () {});
      }
    } catch (err) {}
  }

  function capRun(rect) {
    capHideOverlay();
    cap.busy = true;
    toast('📸 캡처 중…');
    // 선택 오버레이가 사라진 뒤 프레임을 잡는다
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        setTimeout(function () { capShoot(rect); }, 60);
      });
    });
  }

  function capShoot(rect) {
    var sx = window.pageXOffset || document.documentElement.scrollLeft || 0;
    var sy = window.pageYOffset || document.documentElement.scrollTop || 0;
    var vp = capViewport();
    var w = Math.max(1, Math.round(rect.w));
    var h = Math.max(1, Math.round(rect.h));
    var opts = {
      x: Math.round(rect.x) + sx,
      y: Math.round(rect.y) + sy,
      width: w,
      height: h,
      scrollX: sx,
      scrollY: sy,
      windowWidth: vp.w,
      windowHeight: vp.h,
      scale: 2,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
      imageTimeout: 8000
    };
    var finish = function () { cap.busy = false; };
    var fail = function () { finish(); toast('캡처에 실패했어요'); };
    if (typeof window.html2canvas !== 'function') { fail(); return; }
    window.html2canvas(document.body, opts).then(function (canvas) {
      var name = 'osil-bunyang-' + capStamp(new Date()) + '.png';
      var done = function (blob) {
        if (!blob) { fail(); return; }
        capDownload(blob, name);
        capCopyClipboard(blob);
        finish();
        toast('📸 캡처 저장 완료!');
      };
      if (canvas.toBlob) {
        try {
          canvas.toBlob(function (blob) { done(blob); }, 'image/png');
        } catch (err) { fail(); }
      } else {
        try {
          var dataUrl = canvas.toDataURL('image/png');
          var bin = atob(dataUrl.split(',')[1]);
          var arr = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          done(new Blob([arr], { type: 'image/png' }));
        } catch (err) { fail(); }
      }
    }, fail);
  }

  if (capOverlay) {
    capOverlay.addEventListener('pointerdown', function (e) {
      if (!cap.active || cap.busy) return;
      if (e.button != null && e.button !== 0) return;
      e.preventDefault();
      cap.dragging = true;
      var vp = capViewport();
      cap.sx = capClamp(e.clientX, 0, vp.w);
      cap.sy = capClamp(e.clientY, 0, vp.h);
      cap.rect = { x: cap.sx, y: cap.sy, w: 0, h: 0 };
      capOverlay.classList.add('is-selecting');
      if (capBox) capBox.hidden = false;
      if (capSize) capSize.hidden = false;
      capRenderRect(cap.sx, cap.sy, 0, 0);
      try { capOverlay.setPointerCapture(e.pointerId); } catch (err) {}
    });
    capOverlay.addEventListener('pointermove', function (e) {
      if (!cap.active || !cap.dragging) return;
      e.preventDefault();
      capUpdate(e.clientX, e.clientY);
    });
    capOverlay.addEventListener('pointerup', function (e) {
      if (!cap.active || !cap.dragging) return;
      e.preventDefault();
      cap.dragging = false;
      capUpdate(e.clientX, e.clientY);
      var r = cap.rect;
      if (!r || r.w < 6 || r.h < 6) { capCancel(); return; }
      capRun(r);
    });
    capOverlay.addEventListener('pointercancel', function () {
      if (cap.active) { cap.dragging = false; capCancel(); }
    });
  }

  // 캡처 단축키는 다른 키 처리보다 먼저 잡는다 (capture 단계)
  document.addEventListener('keydown', function (e) {
    var isAlt1 = e.altKey && !e.ctrlKey && !e.metaKey && (e.code === 'Digit1' || e.key === '1');
    if (isAlt1) {
      e.preventDefault();
      e.stopPropagation();
      if (cap.active || cap.busy) return; // 연속 입력·캡처 중 중복 실행 방지
      capOpenPicker();
      return;
    }
    if (!cap.active) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      capCancel();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      if (cap.busy) return;
      var vp = capViewport();
      capRun({ x: 0, y: 0, w: vp.w, h: vp.h });
      return;
    }
  }, true);

  window.addEventListener('wheel', function (e) {
    if (cap.active) e.preventDefault();
  }, { passive: false });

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

const categories = {
  korean: {
    label: "한식 추천",
    visual: "🥘",
    items: [
      {
        name: "김치찌개",
        note: "얼큰하고 든든한 국물 한 끼가 필요할 때 좋아요.",
        restaurant: {
          name: "은주정",
          meta: "중구 주교동 · 김치찌개/쌈밥",
          note: "김치찌개가 나왔을 때 바로 어울리는 서울 김치찌개 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%9D%80%EC%A3%BC%EC%A0%95%20%EA%B9%80%EC%B9%98%EC%B0%8C%EA%B0%9C",
        },
      },
      {
        name: "비빔밥",
        note: "채소와 고추장이 어우러진 균형 잡힌 메뉴예요.",
        restaurant: {
          name: "목멱산방",
          meta: "중구 남산동 · 비빔밥",
          note: "비빔밥이 나왔을 때 메뉴와 직접 맞는 한식 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%AA%A9%EB%A9%B1%EC%82%B0%EB%B0%A9%20%EB%B9%84%EB%B9%94%EB%B0%A5",
        },
      },
      {
        name: "제육볶음",
        note: "매콤한 고기 반찬으로 밥 한 공기 뚝딱이에요.",
        restaurant: {
          name: "뭉치바위",
          meta: "종로구 원서동 · 제육쌈밥",
          note: "제육볶음이 나왔을 때 순대국밥집 대신 제육쌈밥 식당을 추천해요.",
          url: "https://mapz.dododo.co.kr/view.php?id=3656",
        },
      },
      {
        name: "된장찌개",
        note: "구수하고 편안한 맛이 당기는 날에 잘 맞아요.",
        restaurant: {
          name: "또순이네",
          meta: "영등포구 양평동 · 된장찌개",
          note: "된장찌개 메뉴에 맞춘 서울 된장찌개 대표 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%98%90%EC%88%9C%EC%9D%B4%EB%84%A4%20%EB%90%9C%EC%9E%A5%EC%B0%8C%EA%B0%9C",
        },
      },
      {
        name: "불고기",
        note: "달짝지근한 양념과 고기가 실패 없는 선택이에요.",
        restaurant: {
          name: "한일관 압구정점",
          meta: "강남구 신사동 · 불고기",
          note: "불고기가 나왔을 때 메뉴 결이 맞는 오래된 한식 식당이에요.",
          url: "https://map.kakao.com/?q=%ED%95%9C%EC%9D%BC%EA%B4%80%20%EC%95%95%EA%B5%AC%EC%A0%95%EC%A0%90%20%EB%B6%88%EA%B3%A0%EA%B8%B0",
        },
      },
      {
        name: "칼국수",
        note: "따뜻한 면과 국물이 생각날 때 추천해요.",
        restaurant: {
          name: "찬양집",
          meta: "종로구 돈의동 · 칼국수",
          note: "칼국수가 나왔을 때 바로 맞는 노포 칼국수 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%B0%AC%EC%96%91%EC%A7%91%20%EC%B9%BC%EA%B5%AD%EC%88%98",
        },
      },
      {
        name: "순두부찌개",
        note: "부드러운 순두부와 칼칼한 국물이 잘 어울려요.",
        restaurant: {
          name: "백년옥",
          meta: "서초구 서초동 · 순두부",
          note: "순두부찌개가 나왔을 때 두부 요리 중심으로 잘 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%B0%B1%EB%85%84%EC%98%A5%20%EC%88%9C%EB%91%90%EB%B6%80",
        },
      },
      {
        name: "갈비탕",
        note: "맑고 깊은 국물에 고기까지 든든한 메뉴예요.",
        restaurant: {
          name: "버드나무집",
          meta: "서초구 서초동 · 갈비탕/갈비",
          note: "갈비탕처럼 고기 국물 메뉴가 나왔을 때 어울리는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%B2%84%EB%93%9C%EB%82%98%EB%AC%B4%EC%A7%91%20%EA%B0%88%EB%B9%84%ED%83%95",
        },
      },
      {
        name: "닭갈비",
        note: "매콤한 양념과 볶음밥 마무리까지 기대되는 메뉴예요.",
        restaurant: {
          name: "여의도숯닭",
          meta: "영등포구 영등포동 · 닭갈비",
          note: "닭갈비가 나왔을 때 메뉴와 직접 맞는 닭갈비 식당이에요.",
          url: "https://banjibbap.tistory.com/entry/%EC%88%AF%EB%8B%AD",
        },
      },
      {
        name: "보쌈",
        note: "담백한 고기와 김치 조합이 좋은 선택이에요.",
        restaurant: {
          name: "오복보쌈족발",
          meta: "종로구 관철동 · 보쌈",
          note: "보쌈이 나왔을 때 고기와 김치 조합이 잘 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%98%A4%EB%B3%B5%EB%B3%B4%EC%8C%88%EC%A1%B1%EB%B0%9C",
        },
      },
      {
        name: "냉면",
        note: "시원하고 깔끔한 한 끼가 필요할 때 추천해요.",
        restaurant: {
          name: "을밀대",
          meta: "마포구 염리동 · 평양냉면",
          note: "냉면이 나왔을 때 바로 떠올릴 수 있는 서울 냉면 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%9D%84%EB%B0%80%EB%8C%80%20%ED%8F%89%EC%96%91%EB%83%89%EB%A9%B4",
        },
      },
      {
        name: "감자탕",
        note: "진한 국물과 푸짐한 고기가 당길 때 잘 맞아요.",
        restaurant: {
          name: "태조감자국",
          meta: "성북구 동소문동 · 감자탕",
          note: "감자탕 메뉴가 나왔을 때 같은 메뉴로 이어지는 식당이에요.",
          url: "https://map.kakao.com/?q=%ED%83%9C%EC%A1%B0%EA%B0%90%EC%9E%90%EA%B5%AD",
        },
      },
    ],
  },
  chinese: {
    label: "중식 추천",
    visual: "🥟",
    items: [
      {
        name: "짜장면",
        note: "고소하고 짭조름한 소스가 생각나는 날의 기본 메뉴예요.",
        restaurant: {
          name: "팔공",
          meta: "관악구 신림동 · 짜장면/볶음밥",
          note: "짜장면이 나왔을 때 기본 중식 메뉴와 잘 맞는 중국집이에요.",
          url: "https://aiweather.tistory.com/entry/%EC%84%9C%EC%9A%B8-%EA%B4%80%EC%95%85%EA%B5%AC-%EB%A7%9B%EC%A7%91-%EB%B2%A0%EC%8A%A4%ED%8A%B8-10-%ED%98%84%EC%A7%80%EC%9D%B8%EC%9D%B4-%EC%B0%BE%EB%8A%94-%EC%A7%84%EC%A7%9C-%EB%A7%9B%EC%A7%912026%EB%85%84-2%EC%9B%94",
        },
      },
      {
        name: "짬뽕",
        note: "칼칼한 국물과 해산물 맛이 당길 때 좋아요.",
        restaurant: {
          name: "초마",
          meta: "마포구 서교동 · 짬뽕",
          note: "짬뽕이 나왔을 때 칼칼한 중식 국물 메뉴로 맞춘 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%B4%88%EB%A7%88%20%EC%A7%AC%EB%BD%95",
        },
      },
      {
        name: "탕수육",
        note: "바삭한 튀김과 새콤달콤한 소스 조합이 좋아요.",
        restaurant: {
          name: "신홍러우 여의도점",
          meta: "영등포구 여의도동 · 탕수육/중식 요리",
          note: "탕수육이 나왔을 때 중식 요리류로 바로 맞는 식당이에요.",
          url: "https://banjibbap.tistory.com/entry/%EC%A4%91%EC%8B%9D2",
        },
      },
      {
        name: "마라탕",
        note: "얼얼하고 진한 향신료 맛을 즐기고 싶을 때 추천해요.",
        restaurant: {
          name: "라공방 홍대점",
          meta: "마포구 서교동 · 마라탕",
          note: "마라탕이 나왔을 때 메뉴 자체가 맞는 마라 전문 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%9D%BC%EA%B3%B5%EB%B0%A9%20%ED%99%8D%EB%8C%80%EC%A0%90",
        },
      },
      {
        name: "볶음밥",
        note: "간단하지만 불맛 나는 한 끼로 잘 맞아요.",
        restaurant: {
          name: "홍명",
          meta: "강남구 논현동 · 볶음밥/중식",
          note: "볶음밥이 나왔을 때 중식 식사 메뉴로 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%ED%99%8D%EB%AA%85%20%EB%85%BC%ED%98%84%EB%8F%99%20%EC%A4%91%EC%8B%9D",
        },
      },
      {
        name: "깐풍기",
        note: "매콤달콤한 닭고기 요리가 당길 때 좋아요.",
        restaurant: {
          name: "대가방",
          meta: "강남구 논현동 · 중식 요리",
          note: "깐풍기처럼 튀김 중식 요리가 나왔을 때 어울리는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%8C%80%EA%B0%80%EB%B0%A9%20%EA%B9%90%ED%92%8D%EA%B8%B0",
        },
      },
      {
        name: "양장피",
        note: "여러 재료를 겨자 소스와 함께 즐기기 좋아요.",
        restaurant: {
          name: "팔진향 방이점",
          meta: "송파구 방이동 · 중식 코스/요리",
          note: "양장피처럼 여럿이 먹는 중식 요리에 맞는 식당이에요.",
          url: "https://dinner.ambitstock.com/dinner/jamsil/restaurant/%ED%8C%94%EC%A7%84%ED%96%A5%20%EB%B0%A9%EC%9D%B4%EC%A0%90",
        },
      },
      {
        name: "고추잡채",
        note: "아삭한 채소와 고기를 꽃빵에 곁들이면 든든해요.",
        restaurant: {
          name: "초류향",
          meta: "중구 다동 · 중식 요리",
          note: "고추잡채처럼 식사보다 요리에 가까운 중식 메뉴에 맞췄어요.",
          url: "https://map.kakao.com/?q=%EC%B4%88%EB%A5%98%ED%96%A5%20%EA%B3%A0%EC%B6%94%EC%9E%A1%EC%B1%84",
        },
      },
      {
        name: "유산슬",
        note: "부드럽고 담백한 중식 요리가 당길 때 추천해요.",
        restaurant: {
          name: "도원스타일 서울역점",
          meta: "용산구 동자동 · 중식 요리",
          note: "유산슬처럼 부드러운 중식 요리가 나왔을 때 어울리는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%8F%84%EC%9B%90%EC%8A%A4%ED%83%80%EC%9D%BC%20%EC%84%9C%EC%9A%B8%EC%97%AD%EC%A0%90",
        },
      },
      {
        name: "마파두부",
        note: "매콤하고 고소한 두부 요리로 밥과 잘 어울려요.",
        restaurant: {
          name: "진진",
          meta: "마포구 서교동 · 사천식 중식",
          note: "마파두부처럼 향과 매운맛이 있는 중식 메뉴에 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%A7%84%EC%A7%84%20%EB%A7%88%ED%8C%8C%EB%91%90%EB%B6%80",
        },
      },
      {
        name: "멘보샤",
        note: "바삭한 식감과 새우 풍미를 가볍게 즐기기 좋아요.",
        restaurant: {
          name: "목란",
          meta: "서대문구 연희동 · 멘보샤/중식",
          note: "멘보샤가 나왔을 때 메뉴와 가장 직접적으로 맞는 중식 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%AA%A9%EB%9E%80%20%EB%A9%98%EB%B3%B4%EC%83%A4",
        },
      },
      {
        name: "꿔바로우",
        note: "쫀득하고 바삭한 튀김에 새콤한 소스가 잘 맞아요.",
        restaurant: {
          name: "하얼빈양꼬치",
          meta: "광진구 자양동 · 꿔바로우/양꼬치",
          note: "꿔바로우가 나왔을 때 동북식 중식 메뉴로 잘 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%ED%95%98%EC%96%BC%EB%B9%88%EC%96%91%EA%BC%AC%EC%B9%98%20%EA%BF%94%EB%B0%94%EB%A1%9C%EC%9A%B0",
        },
      },
    ],
  },
  japanese: {
    label: "일식 추천",
    visual: "🍣",
    items: [
      {
        name: "초밥",
        note: "깔끔하고 신선한 한 끼가 필요할 때 좋아요.",
        restaurant: {
          name: "권초밥하이",
          meta: "영등포구 여의도동 · 초밥",
          note: "초밥이 나왔을 때 메뉴와 직접 맞는 서울 초밥 식당이에요.",
          url: "https://banjibbap.tistory.com/entry/%EC%B4%88%EB%B0%A5",
        },
      },
      {
        name: "라멘",
        note: "진한 국물과 면이 든든하게 채워주는 메뉴예요.",
        restaurant: {
          name: "멘야하나비 합정점",
          meta: "마포구 합정동 · 라멘/마제소바",
          note: "라멘이 나왔을 때 일본식 면 메뉴로 맞춰 추천해요.",
          url: "https://map.kakao.com/?q=%EB%A9%98%EC%95%BC%ED%95%98%EB%82%98%EB%B9%84%20%ED%95%A9%EC%A0%95%EC%A0%90",
        },
      },
      {
        name: "돈카츠",
        note: "바삭한 튀김옷과 고소한 고기가 잘 어울려요.",
        restaurant: {
          name: "정돈 대학로본점",
          meta: "종로구 명륜동 · 돈카츠",
          note: "돈카츠가 나왔을 때 메뉴와 직접 맞는 돈카츠 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%A0%95%EB%8F%88%20%EB%8C%80%ED%95%99%EB%A1%9C%EB%B3%B8%EC%A0%90",
        },
      },
      {
        name: "규동",
        note: "짭조름한 소고기 덮밥으로 빠르게 먹기 좋아요.",
        restaurant: {
          name: "동경규동 홍대점",
          meta: "마포구 서교동 · 규동",
          note: "규동이 나왔을 때 일본식 소고기 덮밥으로 바로 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%8F%99%EA%B2%BD%EA%B7%9C%EB%8F%99%20%ED%99%8D%EB%8C%80%EC%A0%90",
        },
      },
      {
        name: "우동",
        note: "따뜻하고 부드러운 국물이 당길 때 추천해요.",
        restaurant: {
          name: "교다이야",
          meta: "마포구 합정동 · 우동",
          note: "우동이 나왔을 때 수타 우동 메뉴와 잘 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EA%B5%90%EB%8B%A4%EC%9D%B4%EC%95%BC%20%EC%9A%B0%EB%8F%99",
        },
      },
      {
        name: "카레라이스",
        note: "진한 일본식 카레가 편안하게 잘 맞아요.",
        restaurant: {
          name: "카린지",
          meta: "성동구 성수동 · 카츠/카레",
          note: "카레라이스가 나왔을 때 일본식 카레 메뉴로 맞는 식당이에요.",
          url: "https://www.epicure.co.kr/detail?shopId=5300",
        },
      },
      {
        name: "오코노미야키",
        note: "소스와 마요네즈가 어우러진 든든한 철판 메뉴예요.",
        restaurant: {
          name: "하카타분코",
          meta: "마포구 상수동 · 일본식 철판/요리",
          note: "오코노미야키처럼 캐주얼한 일본식 요리에 맞춰 추천해요.",
          url: "https://map.kakao.com/?q=%ED%95%98%EC%B9%B4%ED%83%80%EB%B6%84%EC%BD%94%20%EC%98%A4%EC%BD%94%EB%85%B8%EB%AF%B8%EC%95%BC%ED%82%A4",
        },
      },
      {
        name: "가츠동",
        note: "돈카츠와 달걀이 올라간 덮밥으로 포만감이 좋아요.",
        restaurant: {
          name: "온미동",
          meta: "영등포구 여의도동 · 가츠동/일식 덮밥",
          note: "가츠동이 나왔을 때 메뉴와 직접 맞는 일식 덮밥 식당이에요.",
          url: "https://banjibbap.tistory.com/entry/%EC%9D%BC%EC%8B%9D",
        },
      },
      {
        name: "텐동",
        note: "바삭한 튀김을 덮밥으로 즐기고 싶을 때 좋아요.",
        restaurant: {
          name: "텐동요츠야",
          meta: "관악구 봉천동 · 텐동",
          note: "텐동이 나왔을 때 튀김 덮밥 메뉴와 바로 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%ED%85%90%EB%8F%99%EC%9A%94%EC%B8%A0%EC%95%BC",
        },
      },
      {
        name: "소바",
        note: "가볍고 깔끔한 면 요리가 당기는 날 추천해요.",
        restaurant: {
          name: "미미면가",
          meta: "강남구 신사동 · 소바",
          note: "소바가 나왔을 때 깔끔한 일본식 면 메뉴로 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%AF%B8%EB%AF%B8%EB%A9%B4%EA%B0%80",
        },
      },
      {
        name: "야키소바",
        note: "짭조름한 볶음면으로 캐주얼하게 즐기기 좋아요.",
        restaurant: {
          name: "야끼소바 니주마루",
          meta: "마포구 연남동 · 야키소바",
          note: "야키소바가 나왔을 때 같은 볶음면 메뉴로 이어지는 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%95%BC%EB%81%BC%EC%86%8C%EB%B0%94%20%EB%8B%88%EC%A3%BC%EB%A7%88%EB%A3%A8",
        },
      },
      {
        name: "사케동",
        note: "연어를 좋아한다면 실패하기 어려운 선택이에요.",
        restaurant: {
          name: "스시소라그린 잠실점",
          meta: "송파구 방이동 · 스시/사케동",
          note: "사케동처럼 생선 중심 일식이 나왔을 때 어울리는 식당이에요.",
          url: "https://dinner.ambitstock.com/dinner/jamsil/restaurant/%EC%8A%A4%EC%8B%9C%EC%86%8C%EB%9D%BC%EA%B7%B8%EB%A6%B0%20%EC%9E%A0%EC%8B%A4%EC%A0%90",
        },
      },
    ],
  },
  western: {
    label: "양식 추천",
    visual: "🍝",
    items: [
      {
        name: "토마토 파스타",
        note: "상큼한 토마토 소스로 가볍게 즐기기 좋아요.",
        restaurant: {
          name: "카멜로연남",
          meta: "마포구 연남동 · 파스타",
          note: "토마토 파스타가 나왔을 때 파스타 메뉴와 잘 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%B9%B4%EB%A9%9C%EB%A1%9C%EC%97%B0%EB%82%A8",
        },
      },
      {
        name: "크림 리조또",
        note: "부드럽고 고소한 식감이 필요한 날에 잘 맞아요.",
        restaurant: {
          name: "멜팅샵 치즈룸 파르나스몰",
          meta: "강남구 삼성동 · 리조또/양식",
          note: "크림 리조또가 나왔을 때 치즈와 크림 계열 양식으로 잘 맞아요.",
          url: "https://dinner.ambitstock.com/dinner/samseong/restaurant/%EB%A9%9C%ED%8C%85%EC%83%B5%20%EC%B9%98%EC%A6%88%EB%A3%B8%20%ED%8C%8C%EB%A5%B4%EB%82%98%EC%8A%A4%EB%AA%B0",
        },
      },
      {
        name: "스테이크",
        note: "제대로 된 한 끼를 먹고 싶은 날 추천해요.",
        restaurant: {
          name: "도깨비굴",
          meta: "영등포구 여의도동 · 스테이크/양식",
          note: "스테이크가 나왔을 때 분위기 있는 양식 식당으로 맞춰 추천해요.",
          url: "https://banjibbap.tistory.com/entry/%EA%B9%A8%EB%B9%84",
        },
      },
      {
        name: "피자",
        note: "여러 명이 같이 먹거나 편하게 즐기기 좋아요.",
        restaurant: {
          name: "비바나폴리",
          meta: "강서구 마곡동 · 화덕피자",
          note: "피자가 나왔을 때 메뉴 자체가 맞는 피자 식당이에요.",
          url: "https://aiweather.tistory.com/entry/%EC%84%9C%EC%9A%B8-%EA%B0%95%EC%84%9C%EA%B5%AC-%EB%A7%9B%EC%A7%91-%EB%B2%A0%EC%8A%A4%ED%8A%B8-10-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%A7%B5-%EB%B9%85%EB%8D%B0%EC%9D%B4%ED%84%B0-%EA%B8%B0%EC%A4%80-%EC%B0%90-%EC%B6%94%EC%B2%9C-2026%EB%85%84-2%EC%9B%94",
        },
      },
      {
        name: "수제버거",
        note: "든든하고 캐주얼한 메뉴가 당길 때 좋아요.",
        restaurant: {
          name: "다운타우너 한남점",
          meta: "용산구 한남동 · 수제버거",
          note: "수제버거가 나왔을 때 메뉴와 직접 맞는 버거 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%8B%A4%EC%9A%B4%ED%83%80%EC%9A%B0%EB%84%88%20%ED%95%9C%EB%82%A8%EC%A0%90",
        },
      },
      {
        name: "라자냐",
        note: "치즈와 소스가 겹겹이 어우러진 진한 메뉴예요.",
        restaurant: {
          name: "오스테리아 오르조",
          meta: "용산구 한남동 · 이탈리안",
          note: "라자냐처럼 진한 이탈리안 메뉴가 나왔을 때 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%98%A4%EC%8A%A4%ED%85%8C%EB%A6%AC%EC%95%84%20%EC%98%A4%EB%A5%B4%EC%A1%B0",
        },
      },
      {
        name: "알리오 올리오",
        note: "마늘 향과 올리브오일의 깔끔한 맛이 좋아요.",
        restaurant: {
          name: "바로 파스타마켓",
          meta: "중구 명동 · 파스타",
          note: "알리오 올리오처럼 기본 파스타가 나왔을 때 맞는 식당이에요.",
          url: "https://gajaseoul.com/ko/store/baro_pastamarket",
        },
      },
      {
        name: "봉골레 파스타",
        note: "조개 향이 살아 있는 가벼운 파스타예요.",
        restaurant: {
          name: "파스토",
          meta: "용산구 한남동 · 생면 파스타",
          note: "봉골레처럼 해산물 파스타가 나왔을 때 어울리는 식당이에요.",
          url: "https://map.kakao.com/?q=%ED%8C%8C%EC%8A%A4%ED%86%A0%20%ED%95%9C%EB%82%A8%EB%8F%99",
        },
      },
      {
        name: "감바스",
        note: "새우와 마늘 오일을 빵에 곁들이기 좋은 메뉴예요.",
        restaurant: {
          name: "스페인클럽 이태원점",
          meta: "용산구 이태원동 · 스페인 요리",
          note: "감바스가 나왔을 때 스페인 요리 메뉴로 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EC%8A%A4%ED%8E%98%EC%9D%B8%ED%81%B4%EB%9F%BD%20%EC%9D%B4%ED%83%9C%EC%9B%90%EC%A0%90",
        },
      },
      {
        name: "샐러드 파스타",
        note: "가볍지만 산뜻한 한 끼가 필요할 때 추천해요.",
        restaurant: {
          name: "닥터로빈 광화문점",
          meta: "종로구 세종로 · 건강식/파스타",
          note: "샐러드 파스타처럼 가벼운 양식 메뉴와 잘 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%8B%A5%ED%84%B0%EB%A1%9C%EB%B9%88%20%EA%B4%91%ED%99%94%EB%AC%B8%EC%A0%90",
        },
      },
      {
        name: "로제 리조또",
        note: "부드럽고 진한 소스가 당기는 날 잘 맞아요.",
        restaurant: {
          name: "보나세라",
          meta: "강남구 신사동 · 이탈리안",
          note: "로제 리조또처럼 진한 이탈리안 메뉴가 나왔을 때 맞는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%B3%B4%EB%82%98%EC%84%B8%EB%9D%BC%20%EC%8B%A0%EC%82%AC%EB%8F%99",
        },
      },
      {
        name: "치킨 그라탕",
        note: "따뜻한 치즈와 닭고기 조합이 든든해요.",
        restaurant: {
          name: "매드포갈릭 광화문D타워점",
          meta: "종로구 청진동 · 그라탕/이탈리안",
          note: "치킨 그라탕처럼 치즈 오븐 메뉴가 나왔을 때 어울리는 식당이에요.",
          url: "https://map.kakao.com/?q=%EB%A7%A4%EB%93%9C%ED%8F%AC%EA%B0%88%EB%A6%AD%20%EA%B4%91%ED%99%94%EB%AC%B8D%ED%83%80%EC%9B%8C%EC%A0%90",
        },
      },
    ],
  },
};

const categoryPanel = document.querySelector(".category-panel");
const introPanel = document.querySelector(".intro");
const resultPanel = document.querySelector(".result-panel");
const resultVisual = document.querySelector("#resultVisual");
const resultCategory = document.querySelector("#resultCategory");
const menuName = document.querySelector("#menuName");
const menuNote = document.querySelector("#menuNote");
const restaurantTitle = document.querySelector("#restaurantTitle");
const restaurantMeta = document.querySelector("#restaurantMeta");
const restaurantNote = document.querySelector("#restaurantNote");
const restaurantLink = document.querySelector("#restaurantLink");
const backButton = document.querySelector("#backButton");
const rerollButton = document.querySelector("#rerollButton");

let selectedCategory = null;
let previousMenu = null;

function pickMenu(categoryKey) {
  const category = categories[categoryKey];
  const candidates = category.items.filter((item) => item.name !== previousMenu);
  const pool = candidates.length > 0 ? candidates : category.items;
  const item = pool[Math.floor(Math.random() * pool.length)];
  const { restaurant } = item;

  selectedCategory = categoryKey;
  previousMenu = item.name;
  resultVisual.textContent = category.visual;
  resultCategory.textContent = category.label;
  menuName.textContent = item.name;
  menuNote.textContent = item.note;
  restaurantTitle.textContent = restaurant.name;
  restaurantMeta.textContent = restaurant.meta;
  restaurantNote.textContent = restaurant.note;
  restaurantLink.href = restaurant.url;
  restaurantLink.setAttribute("aria-label", `${restaurant.name} 식당 정보 보기`);
}

function showResult(categoryKey) {
  pickMenu(categoryKey);
  introPanel.hidden = true;
  categoryPanel.hidden = true;
  resultPanel.hidden = false;
}

function showCategories() {
  introPanel.hidden = false;
  resultPanel.hidden = true;
  categoryPanel.hidden = false;
  selectedCategory = null;
  previousMenu = null;
}

categoryPanel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  showResult(button.dataset.category);
});

rerollButton.addEventListener("click", () => {
  if (selectedCategory) {
    pickMenu(selectedCategory);
  }
});

backButton.addEventListener("click", showCategories);

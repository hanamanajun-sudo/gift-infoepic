import { h2, h3, p, bullet, bulletMixed, link, table } from '../lib.mjs';

// 60대 부모님 선물 — 신규 상품 가이드 (슬랙 #gift-infoepic 12/15 대박 A-1, 주인장 채택).
// 슬러그·라인업은 12/18 스레드 토론으로 합의(대박·주농님 위임 조율 1797562291.643769):
//   1편 통합 + [엄마]/[아빠]/[공통] 라벨 / 설화수 유지(+대체 브랜드 팁 1줄) / 여성 가방 → 닥스 실크 스카프 /
//   운동화 카드 1개 + 사이즈 안내 / 브라운은 크리스마스 TOP8(시리즈5)과 겹치지 않게 시리즈7 세척 스테이션 세트.
// 근거:
//   - npm run collect "60대 엄마 선물 후기" "60대 아빠 선물 후기" "60대 부모님 선물 추천" (2026-12-18)
//     블로그 60건 + 유튜브 15개 영상 댓글 320건. 언급: 화장품 36·가방 25(대부분 명품)·신발 26·마사지/찜질 19·
//     영양제 14·니트/패딩 13·지갑 7·현금 40. "현금은 결국 자식한테 돌아온다", "본인 돈으론 안 사는 것" 반복.
//   - 일본 교차검증(웹 검색, 知恵袋 직접 글은 안 잡혀 선물 매체 기사로 대체): 60대 엄마 스킨케어·패션 소품,
//     아빠 건강기기·그루밍, "너무 비싸면 부담스러워하신다" — 한국 신호와 같은 방향.
//   - 가격·로켓 여부: 쿠팡 파트너스 상품검색 API 2026-12-18. 리뷰 수·평점은 API에 없어 본문에 쓰지 않음.
//   - 홍삼·정관장은 API 검색이 무관한 기본 목록만 돌려줘 검증 불가 → 제외.
// 링크: 공식 Deeplink API, subId 빈값(합의대로 보류).

const SITE = 'https://gift.infoepic.com/선물/';

export const slug = '60대-부모님-선물';
export const title = '60대 부모님 선물 추천 TOP8 — 엄마·아빠별 10만원대, 현금보다 오래 남는 것';
export const description =
  '60대 부모님 선물 추천 TOP8. 엄마에게는 설화수·손 마사지기·실크 스카프, 아빠에게는 편한 운동화·가죽 지갑·전기면도기, ' +
  '두 분 모두에게 찜질기·관절 영양제를 골랐습니다. "현금이 최고"라는 말 뒤에 숨은 기준과 예산별 조합도 정리했습니다.';
export const occasion = ['생일', '어버이날', '설날'];
export const relation = ['엄마', '아빠', '부모님'];
export const ageGroup = ['60대'];
export const budgetTag = ['5만원이하', '10만원이하', '20만원이하'];
export const interests = ['건강', '패션', 'K뷰티'];
export const recipientGender = '공통';
export const priceMin = 42400;
export const priceMax = 188900;

export const intro =
  '60대 부모님께 뭘 드리고 싶냐고 여쭤보면 대부분 "현금이 최고"라고 하십니다. 그런데 후기를 모아 보면 다른 이야기도 많습니다. ' +
  '"돈을 드려도 아까워서 안 쓰시고 결국 자식한테 돌아온다", "본인 돈으로는 절대 안 사는 걸 드렸더니 제일 오래 쓰신다"는 반응입니다. ' +
  '네이버 블로그 60건과 유튜브 댓글 320건에서 60대 엄마·아빠가 실제로 좋아하셨다는 품목을 세어 보고, ' +
  '매일 손이 가는 것 위주로 8개를 골랐습니다. 엄마·아빠별로 나눠 두었고, 두 분 모두에게 통하는 것은 [공통]으로 표시했습니다.';

export const blocks = [
  h2('60대 부모님 선물 추천 TOP8 — 엄마·아빠·공통'),
  h3('[엄마] 매일 아침 쓰시는 "설화수 자음 2종 세트"'),
  p(
    '60대 엄마 선물 후기에서 가장 많이 나온 품목이 화장품이었고, 그중 이름이 가장 자주 나온 브랜드가 설화수였습니다. ' +
      '"다른 거 필요 없고 무조건 윤조·자음"이라는 댓글처럼 이미 쓰시는 분이 많아 실패가 적습니다. 자음 2종은 토너와 로션 ' +
      '구성이라 피부 타입을 크게 타지 않습니다. 다만 "누군가 꼭 선물해서 1년에 두세 개씩 받으신다"는 반응도 있으니, ' +
      '이미 자주 받으시는 편이라면 SK-II나 에스티로더처럼 평소 안 쓰시던 브랜드로 눈을 돌리는 것도 방법입니다.',
  ),
  h3('[아빠] 하루 종일 신어도 편한 "스케쳐스 고워크 플렉스"'),
  p(
    '아빠 선물 후기에서 신발이 가장 많이 언급됐고, 엄마 쪽에서도 "발 편한 운동화"가 꾸준히 나왔습니다. 고워크는 걷기용으로 ' +
      '만든 가벼운 워킹화라 "족저근막염이나 평발이면 결국 고워크로 돌아온다"는 후기가 있을 만큼 편한 쪽에 초점을 둔 신발입니다. ' +
      '같은 라인의 여성용(7만원대)도 있어 엄마 선물로 바꿔도 됩니다. 사이즈는 평소 신으시는 신발 안쪽 라벨(mm)을 먼저 확인하고, ' +
      '주문 전에 상품 페이지의 교환·반품 조건을 꼭 보세요.',
  ),
  h3('[공통] 저녁마다 꺼내 쓰시는 "오아 온열 목·등·어깨 찜질기"'),
  p(
    '"60대에 안 아프신 분은 별로 없다"는 댓글처럼, 마사지기·찜질기는 엄마·아빠 양쪽 후기에 모두 나온 품목입니다. ' +
      '어깨 찜질기를 처음 써 보신 아버지가 "이거 신세계네" 하셨다는 후기도 있었습니다. 목과 등, 어깨에 걸쳐 쓰는 온열 ' +
      '찜질기라 사용법이 단순하고, 4만원대라 다른 선물과 함께 드리기에도 부담이 적습니다.',
  ),
  h3('[엄마] 집안일 끝나고 쓰시는 "필립스 공기압 손 마사지기"'),
  p(
    '손 마사지기는 유튜브 선물 영상 댓글에서 "보자마자 주문했다"는 반응이 몇 차례 나온 품목입니다. 손과 손목을 공기압으로 ' +
      '감싸 주무르고 온열 기능이 있어, 손을 많이 쓰시는 엄마께 잘 맞습니다. 목·어깨 마사지기보다 덜 흔해서 ' +
      '"이런 것도 있구나" 하시는 반응을 기대할 수 있고, 필립스 제품이라 브랜드를 알아보시는 분도 많습니다.',
  ),
  h3('[아빠] 낡은 지갑을 바꿔 드리는 "닥스 소가죽 반지갑 (선물 패키지)"'),
  p(
    '"아빠 지갑을 보니 세월의 흔적이 보여서" 바꿔 드렸다는 후기가 반복해서 나왔습니다. 아빠들은 지갑이 해져도 ' +
      '"아직 쓸 만하다"며 직접 사지 않는 경우가 많아, 대표적인 "본인 돈으로는 안 사는 물건"입니다. 닥스는 60대 ' +
      '아버지 세대가 익숙하게 아는 브랜드이고, 백화점 선물 패키지 구성이라 따로 포장할 필요가 없습니다.',
  ),
  h3('[공통] 꾸준히 챙겨 드시는 "종근당건강 콘드로이친 선물세트"'),
  p(
    '"건강식품은 그래도 다 드신다", "현금은 다시 돌아오는데 영양제는 드신다"는 댓글처럼, 영양제는 현금과 함께 드리기 ' +
      '좋은 선물로 자주 언급됐습니다. 그중 60대 부모님 선물로 반복해서 나온 것이 관절 영양제입니다. 콘드로이친은 관절·연골 ' +
      '건강 기능성 원료로 알려진 성분이고, 선물세트 구성이라 그대로 드리기 좋습니다. 복용 중인 약이 있으시면 드시기 전에 ' +
      '약사와 확인하시도록 말씀드리세요.',
  ),
  h3('[아빠] 매일 아침 쓰시는 "브라운 시리즈7 전기면도기 + 세척 스테이션"'),
  p(
    '"60대 아빠 생일선물은 늘 홍삼으로 끝나는데, 이번엔 매일 쓰시는 걸로 바꿨다"는 후기에서 나온 품목이 전기면도기입니다. ' +
      '세척 충전 스테이션에 꽂아 두면 면도기를 세척하고 충전까지 해 줘서, 날을 따로 씻고 말리는 번거로움이 줄어듭니다. ' +
      '18만원대로 이 가이드에서 가장 비싼 선물이라 환갑·칠순 같은 큰 생신에 어울립니다. 10만원 안쪽을 원하시면 ' +
      '시리즈5도 있습니다.',
  ),
  h3('[엄마] 외출할 때 두르시는 "닥스 실크 스카프"'),
  p(
    '60대 엄마 선물에서 가방 이야기가 많았지만 대부분 명품 가방이었습니다. 같은 "꾸밈" 선물을 10만원 안쪽에서 고른다면 ' +
      '스카프가 실패 위험이 적습니다. 사이즈가 없어서 맞지 않을 일이 없고, 모임이나 결혼식처럼 차려입는 날에 꺼내 쓰시기 좋습니다. ' +
      '일본 선물 매체에서도 "엄마는 자기 멋을 뒤로 미루기 쉬워 패션 소품이 반응이 좋다"고 할 만큼 스스로는 잘 사지 않는 물건입니다. ' +
      '닥스 백화점 정품이고 선물 포장이 포함돼 있습니다.',
  ),

  h2('가격대별로 고르기'),
  table(
    ['예산', '엄마', '아빠', '두 분 함께'],
    [
      ['5만원 안팎', '—', '—', '오아 찜질기(4만원대) · 콘드로이친 선물세트(4만원대)'],
      ['5만~10만원', '닥스 실크 스카프(5만원대)', '스케쳐스 고워크(8만원대)', '찜질기 + 영양제 함께(9만원대)'],
      ['10만원대', '설화수 자음 2종(11만원대) · 필립스 손 마사지기(12만원대)', '닥스 반지갑(15만원대) · 브라운 시리즈7(18만원대)', '스카프 + 지갑을 한 분씩'],
    ],
  ),
  p('가격은 12월 18일 쿠팡 기준이며 판매처 사정에 따라 바뀔 수 있습니다.'),
  bulletMixed('10만원 안쪽에서 더 보고 싶다면 ', link('10만원 이하 선물 추천', SITE + '10만원이하-선물/'), '을 참고하세요.'),
  bulletMixed('20만원까지 생각한다면 ', link('20만원 이하 선물 추천', SITE + '20만원이하-선물/'), '에 후보가 더 있습니다.'),

  h2('60대 부모님 선물 고르는 법'),
  h3('현금만 드리기 허전하다면 — 현금 + 작은 물건'),
  p(
    '후기에서 "현금"은 40번 넘게 나와 단일 품목으로는 가장 많았습니다. 현금을 기본으로 드리면서 ' +
      '영양제나 찜질기 같은 작은 물건을 함께 드렸다는 후기가 여럿 있었습니다. "현금은 결국 자식한테 돌아오지만 물건은 남는다"는 말이 ' +
      '이 조합이 많은 이유입니다. 현금을 드린다면 봉투보다 용돈 박스나 케이크 토퍼처럼 꺼내는 재미를 더하면 반응이 다릅니다.',
  ),
  h3('엄마 선물 — "나를 위해 써 본 적 없는 것"'),
  p(
    '60대 엄마 선물 후기에는 "엄마는 늘 저렴한 동네 화장품만 쓰셨다"는 댓글이 있었고, 일본 선물 매체도 "엄마는 자기 멋을 뒤로 미룬다"고 설명합니다. ' +
      '그래서 브랜드 화장품이나 스카프처럼 스스로는 잘 사지 않는 물건이 반응이 좋습니다. 손 마사지기처럼 ' +
      '집안일로 지친 곳을 챙겨 드리는 선물도 반응이 좋습니다. "엄마 피부 생각해 주는 건 딸밖에 없다"는 댓글처럼, 자식이 챙겨 줘야 쓰시게 되는 물건들입니다.',
  ),
  h3('아빠 선물 — "아직 쓸 만하다"는 물건을 새것으로'),
  p(
    '아빠 선물이 가장 어렵다는 말이 많습니다. "명품 지갑을 사드려도 지금 지갑이 아직 쓸 만하다며 안 바꾸신다"는 후기처럼, ' +
      '아빠들은 낡은 물건을 계속 쓰시는 경우가 많습니다. 지갑·신발·면도기처럼 매일 쓰는데 오래돼 보이는 물건을 새것으로 ' +
      '바꿔 드리는 것이 가장 확실합니다. 사이즈가 있는 신발은 몰래 사기보다 "신발 하나 사 드릴게요" 하고 사이즈를 여쭤보는 편이 낫습니다.',
  ),

  h2('이건 사지 마세요'),
  bullet('효과를 장담하는 건강기기 — "혈압이 내려간다", "병이 낫는다" 같은 문구가 붙은 제품은 피하세요. 마사지기·찜질기는 피로를 푸는 용도로만 드리는 것이 맞습니다.'),
  bullet('몸에 맞춰야 하는 옷 — 니트·패딩은 사이즈와 취향을 모두 맞춰야 해서 교환이 잦습니다. 입는 것을 드리고 싶다면 스카프처럼 사이즈가 없는 것으로 고르세요.'),
  bullet('너무 비싼 선물 — 60대 부모님은 비싼 선물을 받으면 기뻐하시기보다 "이걸 왜 샀냐"며 부담스러워하시는 경우가 많습니다. 큰 생신이 아니라면 10만원대가 무난합니다.'),

  h2('상황별로 더 보기'),
  bulletMixed('50대 부모님이라면 ', link('50대 부모님 생일선물 추천', SITE + '50대-부모님-생일선물/'), '을 보세요.'),
  bulletMixed('환갑이나 은퇴를 맞으셨다면 ', link('환갑 선물 추천', SITE + '환갑-선물/'), ' · ', link('퇴직 선물 추천', SITE + '퇴직-선물/'), '에 맞춘 구성이 있습니다.'),
  bulletMixed('명절·어버이날이라면 ', link('설날 선물 추천', SITE + '설날-선물/'), ' · ', link('어버이날 선물 추천', SITE + '어버이날-선물/'), '을 참고하세요.'),
  bulletMixed('부모님 선물을 고르는 기준부터 보고 싶다면 ', link('부모님 선물 고르는 법', SITE + '부모님-선물-고르는-법/'), '에 정리했습니다.'),

  h2('자주 묻는 질문'),
  h3('60대 부모님 선물, 얼마가 적당한가요?'),
  p('정해진 기준은 없습니다. 일본 선물 매체도 "너무 비싸면 부모님이 오히려 부담스러워하신다"고 조언할 만큼 금액보다 쓰임새가 중요합니다. 이 가이드는 4만~18만원대로 구성했고, 현금을 함께 드린다면 물건은 4만~5만원대로 맞추면 부담이 적습니다.'),
  h3('엄마 선물과 아빠 선물을 따로 사야 하나요?'),
  p('따로 드리면 각자 쓰시는 물건이 되어 좋습니다. 예산이 한정돼 있다면 찜질기나 관절 영양제처럼 두 분이 함께 쓰실 수 있는 것을 하나 드리는 방법도 있습니다.'),
  h3('현금이 최고라고 하시는데 그냥 현금을 드릴까요?'),
  p('현금이 실용적인 것은 맞지만, 후기에서는 "결국 자식한테 다시 돌아온다", "물건은 볼 때마다 생각난다"는 반응이 많았습니다. 현금에 작은 물건 하나를 더하는 방식이 가장 많이 보였습니다.'),
  h3('60대 엄마가 좋아하는 화장품 브랜드는 무엇인가요?'),
  p('후기에서는 설화수가 가장 많이 언급됐고, 설화수 대신 SK-II·에스티로더·랑콤을 드린다는 댓글도 있었습니다. 이미 쓰시는 브랜드가 있다면 그 브랜드의 같은 라인으로 드리는 것이 가장 안전합니다.'),
];

export const products = [
  {
    "rank": 1,
    "name": "설화수 자음 2종 세트 (토너+로션)",
    "price": 118800,
    "pros": "엄마. 60대 엄마 선물 후기 언급 1위 브랜드. 토너·로션 구성이라 피부 타입을 덜 탐. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/IXC1Q2Pjlbimz4eXIRMPA_6-xyPh5hBh_1ytMiQqGKDSKq7F6b6rWWjUvgWD_Ln2Id1Lzivmdjj2enK33feLo4LI06Hn8WqUpzh4TipbDJ7JlVKXCfOf9Eho-qqSB65bw1ZWyBA2BPbcnNHs-NBBwAajfvm6ckurSq27HUKb60Voe-RYTfhDhuVnpOn3lap3FnhH6VeF-LZ9d1JNaLRaSwkfFhTGXppOe0Wcx_ibHXcHvUtyOfeaRqBImWlFxXMYJIfrLOlodrc3ryDvaViS6tKGF1FwfCJOmsmHstn-ZHttId0QAQfZJ-dXyDTLVNb3LvQEoYpL67mx3sNHeZQyWIDyC89bcfn_3_SUGzyq3CgOrq6SxnfODRNTKx9udw5L8lZeyhfDhn2N-BLOdsvbcFmW1KlcDGEFs8Qpvib5tdAahr1MKGL-mXWIvRA6YSTGye7Py5dfFFKpO2JtASnj5SEidspTxRs9NaUWrhweCzHDTLCPZ-doE_zkycvp8kY655AmDQGhFMiA8Ey6LHx6iJXm",
    "coupangUrl": "https://link.coupang.com/a/jzyFE6XgOG",
    "naverUrl": null
  },
  {
    "rank": 2,
    "name": "스케쳐스 남성 고워크 플렉스 운동화",
    "price": 86330,
    "pros": "아빠(여성용 7만원대도 있음). 걷기용 경량 워킹화. 사이즈는 신던 신발 안쪽 라벨(mm) 확인. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/WrW7of_2tnhKkH5WWpVgq0fP6SAoask3CTVWb319_wKP81DOtZIjoQGhJOkwPQiUbzh6d0j6xiWjXUeapicBB9MijPbAnxkm_Q7RYhQUQZgscwRXIIPWty1QiCNt1Yep60LNh5z8YQpGg-eoY9UDH9CW2h5lWCMd2Ozp18O6UCYXpXttOt3NHGM8kbDb7RSpYlxrH9FUhtmlkym8F9n1Xho4YoXCfsR-O0EUp40V4ql8-EaOyVXwNOe3keBZiYMZPaWPf69Sc_V-TAx11djEKm4RFulIzGlWUzkOkntB58OnNzKj2L7cy0lLjPkrxOY81NvLf9hrQzSB7xXhmhTS7I4TJUy9IqVS64u8qopS-KzuSIZEXoc50LgUnmh9lM2z5Do5KkpxWh39KOFvzxvzVOy2tU2bM-vembxHCOfukBLkCRDTRLhzVXQva9ZdGXFV55s3XB87gR1kAS04mJ2vrAm7oxeYkCUl4Eu0Th1pdJr00S-ZHpo4Gaw7iXG3GIjH6S1mTnNtEn7Ihwhifv52",
    "coupangUrl": "https://link.coupang.com/a/jzyFFa92vA",
    "naverUrl": null
  },
  {
    "rank": 3,
    "name": "오아 온열 목·등·어깨 찜질기 OMS-033DG",
    "price": 47800,
    "pros": "엄마·아빠 공통. 걸쳐서 쓰는 온열 찜질기, 사용법이 단순함. 현금과 함께 드리기 좋은 4만원대. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/ZMbO3HV1cN9HH7DnZKf75-RwpvAIPZ23a2u1GOdpL2l8SqV8YIrZVfwSKQsp5WOv3OO5mr7dexzOCij1EbMYJQGpIK0SQuAwbVSyvd3fwNk9rB2-bl7v2ShP-oFOfVvP_CWbnLkgBOaw4JsfSjOSpyDL2oxnRNQuUpMiVGlL1aspKsUowqVBW-4bxMJ0V_LnsebhZCmG6QP9riNuQ9OxhcaxVXb-cmT1_8bkYK5RWZ0ZMkfK24UevNsUHtkZLvYTk6DyLrcsl15NSGPII1EgnxmQImHTXlnT4R8hUQG2ENrdAhvC2IHnGz_T4by2xFrvGz2daIDjguM87JkjSicKCVZGrDEWmIDwP6wzwfcWF40-1cIJQ-YVEuiZa4wmfXWTSer-3bK5YSKnXY8ou6kvG2-d9ch6uf4K3ZzWojl978pXKpatVFNB6AKfvgF-vF87BoTCa5z2it6OWOLzS8tYEFadTAmofssXMnRUMdndC6sO7A3562rHyNN2yERM87zgYhdsrkszsGE=",
    "coupangUrl": "https://link.coupang.com/a/jzyFFhdapM",
    "naverUrl": null
  },
  {
    "rank": 4,
    "name": "필립스 온열 에어백 공기압 손 마사지기 PPM8301",
    "price": 120950,
    "pros": "엄마. 손·손목을 공기압으로 감싸는 온열 마사지기. 목·어깨 마사지기보다 덜 흔함. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/fA8k0Uigv0PW8Ua3fJqf2HNukbbB31ydvISYbQovcd44SWuqpbHFqmhiv2TR3uYyGsmzGDekH2ql0Mr0XQFOjCZ8xMRf-qOqfOJvCtXl17hyvRROcbee85gTaSjPNNs6KAunegNDcZxVCCC0gSe2kSywALXmvI0GM7K2F1AghV3uNypn1pIYcmK3OA8-sM9igAKQ-pukzRiKpnRodaA5wS07hDitRS2nZYH7lrDepWTNN6epBFmR6qlzs39ZrQDs8hSPzayvaTEJuzelE364YRjSpNsaKZOWlwn8pDTgSNSINJHdUspzv647zrSfhstU4WucPNO2IuRtApNEZR5zJcSt0BpNeegC-WAfLZihybb36Cu8I4KAAat_VTTuil2igRSsrYjCeKcaxkwTYaVe5RsfxWSBPieFbkDWzQws_2X952HQPAqNTiEQVqo4RmQ9lZzr9bHGYbbRY9-vKtPh6wOryMxDpR1YW2i17HwbsuWHx1fuJ5uvBYDLzi6UL3ejBOamZe7cbQ==",
    "coupangUrl": "https://link.coupang.com/a/jzyFFmscdU",
    "naverUrl": null
  },
  {
    "rank": 5,
    "name": "닥스 남성 소가죽 반지갑 (백화점 선물 패키지)",
    "price": 157000,
    "pros": "아빠. 해져도 직접 안 바꾸시는 대표 물건. 선물 패키지 구성이라 포장 불필요. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/IqAdbkf8IH5rIfdTIgk4SAjo58xTP5MvS-AW4RDR064b2SA9Ux_SoWubdW9zGd1hapkiDswHa9hUFxbaLuBip4TzfY5lsropeQ_Wka_LcheuRNC4NVSJFmWclKMPgK_7SDPR7VTm2kY4lYjEKE8yfUD-Y9ultQTqdFoTDt_Xh1BIqvIHk3S7Kdh7iRTrKUAeVbf9Vli8-l1qRig51RM9ai1IanBAucDUOvsRIlr4CAO2C5MeMPKLKdQ5HA6wpbRRRbnQDIp3vlfslRQCP1zwA_ShU4rCvS15bblXLvoB3ZoVVNMm0MZ2QRU7tJ09zSMyKSnu8dvVB-V0IR1ckER4_qg4rzK7ok-R5u1lY1XjovUr1-dBjRdl4RvgJuogewAnv0QE6XmkgfYWyZTxcmp7nn1hoY58Hxyct00wvK3Pp4MsbfD131JgL72PXgcYlFMaOVXNKlLeyL2nj8Mu8qA9IfEGjHJ5m3JjN-5pQHFfh4nX-WRcDGnyuvuqaElrWG2P-SGGgeZuGAILz5bk1M-x2itOlVb2xfs=",
    "coupangUrl": "https://link.coupang.com/a/jzyFFrFZjo",
    "naverUrl": null
  },
  {
    "rank": 6,
    "name": "종근당건강 관절연골 뮤코다당단백 콘드로이친 선물세트",
    "price": 42400,
    "pros": "엄마·아빠 공통. 현금과 함께 드리기 좋은 영양제 선물세트. 복용 중인 약이 있으면 약사 확인. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/yaNuzdUZvLPEsSLOydD1nyEWrrjPMcKNMFN4NNiMt-R_k2Ur2VGL7mfrm1pSi2TFac7wG_7yb5gOkxHuq3sE-Wqs9nj6K_NpCIMBEdew5Po2OK7czQTbcRGEzvApgl2ABRvgC8wgh9gswQgAwf1_X4cGS87ktrUUPJ7Ksshz_71JyLytFTJztb1RIJq_Fl03dCNCDC7xG6ofvQuCIC5kHLCsNRcQLTUjnPe5v7q8F00MFacdn84xKJXg39qeHGd4acW7OSTRa8aNECY7VOn-FlzDtR4eM0RvJFwXdM14Bo4rnKkk8vIn0B5pzqN6t7V1cZc8sTw4i_VzQuS24AyjUEbOFrUgj5ymvPixhZ3abOJp4UxJETYnGgfqyAO_hww1-JlEa4HRyy-YMgDQvGP0Y1m98gTzxNRzxTpsO5g0b_TzxYNo_GOenri7d012DnpFgvuxfFN5aNsldw3ZM-JUY2WiYpfJMf3BxRr-oYEwBUFQ1lTbfU7mRDihaC7yRgJ_Ya0HpACddL-PQSnggE-GqQ==",
    "coupangUrl": "https://link.coupang.com/a/jzyFFwJyou",
    "naverUrl": null
  },
  {
    "rank": 7,
    "name": "브라운 시리즈7 전기면도기 + 세척 충전 스테이션 세트",
    "price": 188900,
    "pros": "아빠. 세척·충전을 스테이션이 해 줌. 환갑·칠순 같은 큰 생신용. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/XrqiB1ywP56R3kt8XrEptD8QOfeAR3KqH69sd59a9_lHf5Ou21PPbUEjg151WsfCXnLHn4y73BBRhqbToOdF2vJ5BYfM23TRbulyIA7-C48R1uuNXvS_vnze25AoiiM00Zf-uilyCgdp7oLwA-CQixkwx6KLNT9wc5QNgw9gLqZTweYbupWclphUovA62v36JpkRwE5FRUJwPxiku3vko2RjWVH5WswPL40McWWQw4q94qWuZXSireepJmDHkJA-Y6xKxK2VFHihavuy6J4jqO2hxz5GKHIF5_3q4sc7J1WytjH2_HOc9uTJjaEv7fb2JhTVTX00bTLNtJq_3Oc0zCa_BdMhUUUm8PqzxYa1pABvHOh9gdgEj8Gzb2zSmKMLcktfuKvGhZrSzIO90mfua8YYwQTTBBYQDXI42Mbk70eIaTLn95q-T2qgAZY-F8OeTXj_Shp9Ryv7uKimqzib0aFWr8I8V2WFGVTwJ-AybTQEpiU-e8UmBvtHP78NfQbtgBjFVRPeB1D5icf7-diuGQ0zBg==",
    "coupangUrl": "https://link.coupang.com/a/jzyFFBmGEm",
    "naverUrl": null
  },
  {
    "rank": 8,
    "name": "닥스 실크 스카프 사각 여성용 (백화점 정품·선물포장)",
    "price": 53090,
    "pros": "엄마. 사이즈가 없어 실패가 적은 꾸밈 선물. 선물포장 포함. 판매자 배송이라 미리 주문.",
    "imageUrl": "https://ads-partners.coupang.com/image1/QeXauMgcX-Dufn0mQZECXBARKbkeeRVHj04c3u1TMaIIyuCm8vwaNgszlCncFjvvTjSf2zYV25ZrDHHU9RRZGCulPdLtYqlLAnxo2ioQ6IHB9GEbU2RWtSZ9SL-574GnhrhxR1QZ_hIAHXW-ZQ0_lD993G-1HCbmG_iC4DBBXUFzuYoSnP1WPiis4expk5O7yj9aVsfTCY2iMsgjnvKo16wSdp2SydLV0bs7IzvNYhR63BNyUp0jfD8clpgTFjEs-AgISweJTTkMC8mT741hG9yiGdp1YB3asIbbGUgzDOtobo5ZJAej2Ij5yKW9-OQpohXZCWQ_XpiBlQFy5yF_dQRP05vRAn-VtNrRr55RQyj0GjG7DEy_yFXUXIau3gHV-fPJK1Ny9P-WO72GKl8d66r0cRGAhSbnvXCLqTCyt3epKocU0hADUsJyJk0y8tg18DmLRZ4mtykcdc3v6AzrCW123rXRHC5L_QpY9r_xAAIC1d24p82GBzQyGOnLGvuxrNlB6WB7t9wSGhQCO1YaY-_FljzguIx1AOIfAJhk-z77GA==",
    "coupangUrl": "https://link.coupang.com/a/jzyFFGTjAy",
    "naverUrl": null
  }
];

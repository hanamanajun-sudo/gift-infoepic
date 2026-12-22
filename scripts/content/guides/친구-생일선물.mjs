import { h2, h3, p, bullet, table, pMixed, link } from '../lib.mjs';

export const slug = '친구-생일선물';
export const title = '친구 생일선물 추천 TOP6 — 성별을 모른다면 무난함이 먼저입니다';
export const description =
  '친구 생일선물 추천 TOP6. 성별·취향 정보가 부족할 때도 안전한 무난한 ' +
  '선물로 골랐습니다. 성별을 아는 친구라면 20대 남성·여성 가이드가 더 ' +
  '정확할 수 있습니다.';
export const occasion = ['생일'];
export const relation = ['친구'];
export const ageGroup = ['20대', '30대'];
export const budgetTag = ['3만원이하', '5만원이하', '10만원이하'];
export const interests = ['생활', '패션', '건강'];
export const recipientGender = '공통';
export const priceMin = 17380;
export const priceMax = 38540;

export const intro =
  '친구 생일선물을 검색하면 "무난한 선물 30가지" 같은 범용 리스트가 ' +
  '유독 많이 나옵니다. 가족이나 연인과 달리 친구 사이에는 성별·취향 ' +
  '정보가 부족한 채로 선물을 골라야 하는 경우가 많기 때문입니다. 이 글도 ' +
  '그 전제로 구성했습니다 — 성별을 몰라도 무난하게 고를 수 있는 선물 ' +
  '위주로 골랐습니다. 성별을 아는 친구에게 드릴 선물이라면, 이 글보다 ' +
  '20대 남성·여성 생일선물 가이드가 더 정확할 수 있습니다.'
  ;

export const blocks = [
  h2('가격대별로 고르기'),
  table(
    ['예산', '추천', '이럴 때'],
    [
      ['1만원대후반', '메디플라워 핸드크림세트', '가볍게 무난한 선물을 원할 때'],
      ['1만원대후반', '하영이네 다이어리 꾸미기 세트', '취향을 몰라도 무난한 문구 선물'],
      ['1만원대후반', '마음담은집 유리돔 무드등 꽃다발', '인테리어 소품을 원할 때'],
      ['2만원대후반', '케익팩토리 레터링 케이크', '생일 당일 함께 축하하고 싶을 때'],
      ['2만원대후반', '쏘빗 미니 블루투스 스피커', '실용적인 테크 선물을 원할 때'],
      ['3만원대후반', '스탠리 에어로라이트 텀블러', '요즘 트렌드 아이템을 원할 때'],
    ]
  ),

  h2('친구 생일선물 추천 TOP6'),

  h3('가볍게 무난한 "메디플라워 보니타가든 6종 핸드크림세트"'),
  p(
    '쇼핑백 포함으로 따로 포장할 필요가 없습니다. 향이 여러 종류라 ' +
    '취향을 몰라도 무난하게 고를 수 있습니다. 17,380원.'
  ),

  h3('취향을 몰라도 무난한 "하영이네 감성 일상 다이어리 꾸미기 세트"'),
  p(
    '다이어리는 성별·취향을 크게 타지 않는 문구 선물입니다. 꾸미기용 ' +
    '스티커까지 포함돼 있습니다. 17,600원.'
  ),

  h3('인테리어 소품이라면 "마음담은집 유리돔 무드등 꽃다발"'),
  p(
    '시들지 않는 꽃다발과 무드등을 겸한 소품입니다. 책상이나 협탁에 ' +
    '두기 좋은 크기입니다. 18,500원.'
  ),

  h3('생일 당일 함께라면 "케익팩토리 레터링 케이크"'),
  p(
    '평일 낮 12시 이전 주문 시 당일 출발입니다. 생일에만 맞는 선물이라 ' +
    '다른 날 챙기는 선물과는 느낌이 다릅니다. 배송 시간을 미리 확인하고 ' +
    '주문하세요. 25,800원.'
  ),

  h3('실용적인 테크 선물 "쏘빗 휴대용 미니 블루투스 스피커"'),
  p(
    '휴대하기 좋은 크기의 무선 스피커입니다. 성별 구분 없이 무난하게 ' +
    '고를 수 있는 테크 카테고리입니다. 28,800원.'
  ),

  h3('요즘 트렌드라면 "스탠리 에어로라이트 진공 텀블러"'),
  p(
    '최근 몇 년간 꾸준히 언급되는 텀블러 브랜드입니다. 무난하면서도 ' +
    '트렌드를 놓치지 않는 선택입니다. 38,540원.'
  ),

  h2('성별을 모른다면 무난함이 먼저입니다'),
  p(
    '친구 생일선물은 가족이나 연인 선물과 성격이 다릅니다. 부모님· ' +
    '남편·여자친구 같은 관계는 성별과 취향이 이미 정해져 있어 그 기준 ' +
    '으로 좁혀서 고르면 되지만, 친구는 관계의 폭이 넓어서 성별이나 ' +
    '취향 정보가 부족한 채로 선물을 골라야 하는 경우가 많습니다. ' +
    '"무난한 선물 리스트" 형태의 콘텐츠가 유독 많이 검색되는 이유도 ' +
    '이 때문입니다. 성별을 정확히 아는 친구라면 20대 남성·여성 생일 ' +
    '선물 가이드에서 더 취향에 맞는 선택지를 찾을 수 있습니다. 이 글은 ' +
    '그 정보가 부족할 때, 실패 확률이 낮은 카테고리로 채웠습니다.'
  ),

  h2('이건 사지 마세요'),
  bullet('성별 정보 없이 색조 화장품·향수 등 취향을 크게 타는 아이템 — 무난한 카테고리부터 고르세요.'),
  bullet('케이크는 배송 시간 미리 확인 없이 주문 — 생일 당일 놓칠 수 있습니다.'),
  bullet('너무 화려하거나 개성 강한 디자인 — 무난한 디자인이 활용도가 높습니다.'),
  bullet('성별을 아는 친구에게도 무난한 선물만 — 정보가 있다면 20대 남성·여성 가이드의 픽이 더 정확합니다.'),

  h2('자주 묻는 질문'),
  h3('친구 생일선물, 성별을 모르면 뭘 사야 하나요?'),
  p('핸드크림·다이어리·텀블러처럼 성별·취향을 크게 타지 않는 카테고리가 무난합니다.'),
  h3('성별을 안다면요?'),
  p('20대 남성 생일선물, 20대 여성 생일선물 가이드에서 더 취향에 맞는 선택지를 찾을 수 있습니다.'),
  h3('예산은 얼마가 적당한가요?'),
  pMixed('1만원대 후반부터 3만원대 후반까지 다양합니다. 친분 정도에 따라 조정하면 됩니다.', ' 얼마가 적당한지 고민된다면 ', link('관계별 선물 예산 가이드 보기', 'https://gift.infoepic.com/선물/관계별-선물-예산/')),

  h2('관련 가이드'),
  bullet('20대 여성 생일선물: 연인 말고 친구·동료 기준'),
  bullet('20대 남성 생일선물: 친구·형제 기준, 뜻밖의 1위는 피부'),
  bullet('캔들 선물 추천: 촛불이냐 워머냐, 그게 먼저입니다'),
];

export const products = [
  {
    rank: 1,
    name: '메디플라워 보니타가든 6종 핸드크림세트+쇼핑백',
    price: 17380,
    pros: '쇼핑백 포함으로 따로 포장 불필요. 여러 향 구성으로 취향 몰라도 무난.',
    imageUrl: 'https://ads-partners.coupang.com/image1/gz01EpMbEf5on12lg4v9FittMx3D5j6yFk1rfoep-hfcYd-ZfOGjdwD8lywzcqi5hrWEcin0HcJeqLzkQg7rtO1JyuPW282SR0A7-x0d038famRs-CIlooqtYc4nlvRvlAGJrFCqjcLHg6M2z_JcYCED2agA_1Qd9GwHkgAu-5M6u_jGuAIEcLTeTVXGG1nLZ_h7JpgG-qzal2XME1RK6LtguW4BgH1rPVIRw1P07pCGUOLcNFfUILq84-jk2nXz-E8TiG1XLTyQetD93nJTxOzItLnnkUYJSNHL_0AYnfVbfuxIDqSESHjbasx2DoBOIStrnlBoEhYxhAuBhjsGXssB8aFs4gDKDZ3paY773We-pmpzHbxE64r4f_wA6BS8XGW6wcx2fvZZVWJLjc9dmpwFNesb7DIgvjFY5ayJ4SyO81wK8qjJkbj0Mxik0XPcvs1BxOxOk0iwQkfPNshAruk1H3mWNe7t676QQBMlugOX25-duaYDFIjoUa1ZYai1QzGeKw0uKDV1ajdXUtPFFrM=',
    coupangUrl: 'https://link.coupang.com/a/gNWN6Uhu8a',
    naverUrl: null,
  },
  {
    rank: 2,
    name: '하영이네 감성 일상 다이어리 꾸미기 세트',
    price: 17600,
    pros: '성별·취향을 크게 타지 않는 문구 선물. 꾸미기 스티커 포함.',
    imageUrl: 'https://ads-partners.coupang.com/image1/VJjUyr-UjXjbnWWNVHj1jKUyZ2S15cwOo17a0PGKQlUK76xDJmFYQ7Kcw4Tnyd2uhKEbdNWudlV2X58D_N_cKXjwM5q4zeNS1ADw-VwzM1yzzSn301X2yaRh-g7IyK2juoTXzf4oQ_IIBg2otgiwQrZTQ_MAuUm1mLbU38kFO1epjaWhKXPDPWpIgYxVcGYQ2Bxb40ovsZ1A2FPzLXiKpZM39AA_a24BZzytwPSZ8DgUIKWK61zd0XQf1CG_UbLvRBLrkKbT_pXuo-7Vy2pkTxmBCVxH-Jf5h26axPORNLggzN_0sJXl4es9qxNHZuZuV733AxzeujcWt4l0L3PtKYhemcgeFxwWaw0xeIF3Ad2fMb0bHaoxAIqFoC6IaNPMsK6TCu6bSA7avsjyuX75TPU0D4mNm1JlOEvAdH9O0KRpIfQWnLxptyplGMXuwtFEVWhvfSNnwNhfoWC4Q85lcLEtmu5D4vm6m-K09cEUGIatcDeELXmxIjSqN2Rtju5PiyATvcUntCw=',
    coupangUrl: 'https://link.coupang.com/a/gNWN63U0g8',
    naverUrl: null,
  },
  {
    rank: 3,
    name: '마음담은집 "영생화" 시들지 않는 유리돔 무드등 꽃다발',
    price: 18500,
    pros: '시들지 않는 프리저브드 꽃+무드등. 책상·협탁용 인테리어 소품.',
    imageUrl: 'https://ads-partners.coupang.com/image1/cg9JxTzOL859g8vAcnSl1OduAgtv6eiXCG6ApD2J0VQTAle-iCdb_8EyyYGmpBql46L7ETEVkREAjho_hYeAHhKepG-lAPIjbQIQeMeyXB9ccoES9IaXXQTfHxQGvt7rdmAGTL0jFo6ac5L-Itf18m_H1siRHMWQSd-2uydlvoibXKxWP33ASo3JT-9-kDQXIIu4POKb8uuXOPsXoWbmfzuqOFqFMGBByOj3X-xaL4S7OEE0ozs2YLB8cCE6AgqaNrNXghIxuHH9dtWcceYGtEjG1DHwIzIXTv1powYo_O5zL5rvaGkDo70bX8ZfEULW1DYnWm6U6iBv418-kcZVtWE_Hf25uKXVjSguFEKFAv0aZfFNIRNhgDL43icy0iJLDxFlbKBzrjL9eayT8vFqdSAKnQl-T3yPSEQ35fuk2vA815Ff-o9nHWWI6pBqe71vHfZdjqtgIyfo4Vxw9vHD-Gnn4VRFiPqXKHBW2Iqi6NuS1-Ty5FET-K7cyOlCX2pcVCCa_780ZC8865Go_p6kf-hmbP-Rn30=',
    coupangUrl: 'https://link.coupang.com/a/gNWN6NWv6W',
    naverUrl: null,
  },
  {
    rank: 4,
    name: '케익팩토리 화이트폼폼 레터링 케이크',
    price: 25800,
    pros: '평일 낮 12시 이전 주문 시 당일 출발. 생일 당일에 맞춰 준비 가능.',
    imageUrl: 'https://ads-partners.coupang.com/image1/kbMHTLQM5vpCYvurke_6MU0jwfwas9dqII_5KRXIStM8SEQHpY4GQ24f9G9Z6Lu7vYBnn3nP5ofk-K9ZLVmt3wfCq8N_agIazb30jjV6Y2gTJTpofbnlympY4QVS0R9Dq4PEGbFFInde4oyluiVVAh15JL0hicYzZH0J8XpKpqllwD7Pusbn2HDTCGeluh_cUlGd5OgpQeUn2mNG1CPcxAvuI90msXlRy3q9shq5aASkvOrg4eVQArKkuAaTIE5XDaKrbXo43lFcrnXrBrw1LgLdrEtzvd_y2nBfn86n7RN-WhZ4do43mV1In7AP2h6pWwKCFNjrzVMtV9ggP-oAGwNASvXeTIb9jZRdvMA7vedCduIJKYM4L57htEE3uzjxWCzz_Era3J3CjmYHjduExG9Pfuvy749ZVyHLpscOSuPm8rH20cEUdS0Nx_9__hkvlH-TSivr8y36ogJRjHMeF7yPOqlt-g_qDr4KHP1AOd6ae3rFkLMGzlgvxAoaE8xKCgtT7P2uF47NXi7edOvQYtIQ5nvhGZ26JA==',
    coupangUrl: 'https://link.coupang.com/a/gNWN6Dwovs',
    naverUrl: null,
  },
  {
    rank: 5,
    name: '쏘빗 휴대용 미니 블루투스 스피커',
    price: 28800,
    pros: '휴대하기 좋은 크기의 무선 스피커. 성별 구분 없이 무난.',
    imageUrl: 'https://ads-partners.coupang.com/image1/zgX9aTUdo8Ip_XiZzu_hPV65gvi-_rzLHclv9uEN0YmzXXyfcEtN-TxdloK-9ExVhssuX9O8TqmOluboCwWW46qe7rDXVN4FGRPwOFPrlLVM9scfHUuF1P0a8-FH6rfYCdxMi8ljTINkaEVVfsrSFFDUrkB6lybLVz8NZLCiPNnh3sf9JUEgiZlBDzuvLzm35l-rZygPN3-euP8VChn3cAX2uDhy0C0-vtzHYmnK_KR-VrL2Syfdd4VtObw65gdL-Dj8EawGQMOeYA6ooI7ztpi-UheHK85MVoJ38VQaxJmvn8dQAx0wTY-bn0RMBfsZKaUfNmwsyq0EkNKmGox-iGQitK1jCOBpri0FCod47Ghr8o9rvmqB7atgSQRe7iWrrz8ZzlH_yHJM59s8LLlDKhO_osFuiiNTK2_lR3tsgJ8HhjIkPhxHR_EBjYTtRRA-NfmW6lxUfU3w2vpl5exkZnKyiGxefSVCjZ5KCAZfTk4j_MniNeXrnsEEyKpvz-bWJdqZvHKgbSgVdCDSFh7Taug54kypVcj7m9ZTJSKEDPvcH5E=',
    coupangUrl: 'https://link.coupang.com/a/gNWN6Y5Uom',
    naverUrl: null,
  },
  {
    rank: 6,
    name: '스탠리 에어로라이트 진공 텀블러, 크림2.0, 591ml',
    price: 38540,
    pros: '최근 몇 년간 꾸준히 언급되는 텀블러 브랜드. 무난하면서 트렌디함.',
    imageUrl: 'https://ads-partners.coupang.com/image1/s9ozki3TUNRs4Qmxs2WDCGelRRwc4BMo3SDuYKafHMPxslXtGUjCM1XSqn66xhubK_KIxuk7UJTL927i5NMTlIelG7ch7ilhyI7Slv-ifWJ72Lv4qBQXrnzRVZV8f-Tem-D7PRoG2xoN_LmtNLEQhFfSKvBP10hv0ItfHsFELDhjfxgLBrLJnr-tU7gonkSQkWeUJOK06YNIxPgiCr_qjT5hxTpdVxTZpdeX4UEgXznFzyRLz5g7BDyDWyQJy1QfuxlXIfrvfNfxjpOAy9dzu8tthk2eQaeZ_AgauVf3kdLmBTzXspziNSgwJQmzvPs99FUewtITOjGZVE2VZ9fp07Elj26n3lH3QWk0k3ZmVCHCTTTUWFdrUHdFcrIoNov1kaX0UfapB2JB02KEmRgn6BjsZ2m8gycKwXAwE-iTmEjBeauuiE5BwxnGk_rj7PddAs6q4kt6Uljp2RCAKFAJ6b02-k-AbrRhz0taOO1mo8QtQMT7rAYg1ul4jn8dyuswNf11jzdQnw==',
    coupangUrl: 'https://link.coupang.com/a/gNWN6IUGEm',
    naverUrl: null,
  },
];

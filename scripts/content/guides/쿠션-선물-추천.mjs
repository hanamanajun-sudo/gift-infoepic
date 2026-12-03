import { h2, h3, p, pMixed, rt } from '../lib.mjs';

// 2026-12-03 상품 교체 (사용자 승인, 대박 후보 → 쿠팡 파트너스 API 확인).
// 이전 상품 3개가 화장품 쿠션 파운데이션(지베르니·클리오·자빈드서울)이라 본문(인테리어 쿠션)과 불일치.
// 대박 1순위 '라뽀므 드리밍 반달 쿠션'(8863986567)은 파트너스 검색 API에 잡히지 않아
// 같은 자리(소파 반달 쿠션·로켓·3만원 이하)를 LINU 뉴문쿠션(8866270363)으로 대체.
// 본문은 구조(H2 3·H3 4) 그대로 두고 '네이버 쇼핑' 판매처 표기와 검증 불가한 9월 가격만 정리.
// 이 글은 원래 Python 스크립트로 Notion에 직접 썼던 글이라 이번에 처음 mjs 원본을 만든다.

export const slug = '쿠션-선물-추천';
export const title = '쿠션 선물 추천 — 집들이·생일 인테리어 선물';
export const description = '쿠션을 선물하고 싶다면? 소재, 사이즈, 디자인별 쿠션 선물 추천 — 집들이·생일 인테리어 선물';
export const occasion = ['집들이'];
export const budgetTag = ['3만원이하', '5만원이하', '10만원이하'];
export const priceMin = 10800;
export const priceMax = 29700;

export const intro =
  '쿠션 선물, 소파 인테리어용? 바디필로우? 등받이? 용도별로 고르는 법과 바로 선물하기 좋은 제품을 정리했습니다.';

const bold = (t) => rt(t, { bold: true })[0];

export const blocks = [
  h2('쿠션 선물, 용도별로 고르는 법'),
  p('쿠션은 종류가 다양해서 같은 이름으로 불러도 실제 제품은 완전히 다릅니다. 받는 사람이 어디에 쓸지에 따라 용도별로 나눠 정리했습니다.'),
  h3('소파 인테리어 쿠션'),
  p('소파나 침대에 올려두는 인테리어용 쿠션입니다. 커버만 따로 판매하는 제품이 많아서 선물할 때는 속통이 포함된 제품인지 확인해야 합니다.'),
  h3('바디필로우 (롱쿠션)'),
  p('잠잘 때 안고 자는 긴 베개 형태의 쿠션입니다. 옆으로 누워 자는 사람에게 특히 좋은 선물입니다.'),
  h3('캐릭터 쿠션'),
  p('동물·캐릭터 모양 쿠션은 귀여운 디자인이라 아이들 선물이나 집들이 선물로 좋습니다. 대형 캐릭터 쿠션은 바디필로우를 겸하기도 합니다.'),
  h3('등받이 허리 쿠션'),
  p('의자에 앉아 오래 일하는 사람에게 실용적인 선물입니다. 메모리폼 소재가 인기고, 1~3만원대 제품이 다양합니다. 의자에 앉아 일하는 직장인이나 수험생에게 추천합니다.'),
  h2('예산별 추천'),
  pMixed(bold('~1만원'), ' 캐릭터 쿠션(소형), 동물 인형 쿠션'),
  pMixed(bold('1~3만원'), ' 인테리어 쿠션, 등받이 쿠션, 쿠션 커버'),
  pMixed(bold('3~5만원'), ' 바디필로우, 대형 인테리어 쿠션 세트'),
  pMixed(bold('5만원+'), ' 기능성 쿠션(목/허리), 고급 소재 쿠션'),
  h2('마치며'),
  p('쿠션 선물은 받는 사람이 어떤 용도로 사용할지를 먼저 생각하는 게 중요합니다. 인테리어용인지, 수면용인지, 허리 건강용인지에 따라 선택이 달라집니다. 개별 가격은 쿠팡·네이버쇼핑에서 확인하세요.'),
];

export const products = [
  {
    "rank": 1,
    "name": "LINU 리누 뉴문쿠션 카치온 반달쿠션, 오렌지",
    "price": 23900,
    "pros": "소파 인테리어용 반달형 쿠션. 속통이 든 완제품이라 바로 쓸 수 있습니다. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/_q8UlumSZOSBSeKY_i4jSbMwntHJ0Pw8oFgqiC4ds1ht_VQ5IebpF2CBtebyXjE-Bvuz8E749kyVwi4BrdIZflJqJ8lb4G8x0GdvrmAidYhvHgyDU_hQOt8oxQUC6E2DxvQ1CP_Ro_5aNCrgPZq3LbARQBhd8dQHg1ZGgCd4oRmxeZxtpFVJiEQ7dyyV-5zGQWdFnfDDCaV4yIkVoht0IDKxCyb7HzNqafKcWL3QM6xekTHrVeMxWPVSusWGdPtkRwZyTank7xxwdHNq1amEXDmla5Qi73OibD_ssVt2WiVF-MdtKR9_7evEwHFe8mt3DbVtkzytsGYJ7FzsNpYW4CmA7nEr5aDSfn1Ez9Peq3-YuHYjJWIPa6Wmzlm5w_ckPsFFXJoC_tczYr2KKVzq4c35CjNpYuJ0I-RhI5WTnsPjXt1L597IWz6u1zg0zj7FPwLPB2s6CHtTmpL0tOXIwYPxYfvc7Qci9orzy3ydZ6Xjj7f5OfpgQiL_ce1Uzd2B3fOkOJ-10ahsc-UoAgn90kz0GZfRjBtk",
    "coupangUrl": "https://link.coupang.com/a/ja4oK5rOIC",
    "naverUrl": null
  },
  {
    "rank": 2,
    "name": "앙플러스 오리쿠션 대형 거위 바디필로우 베개",
    "price": 29700,
    "pros": "안고 자는 대형 오리 모양 바디필로우. 캐릭터 쿠션과 바디필로우를 겸합니다. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/um4UtheGviTy4H3UugG5d5GVozKR8eDBDv_etUqTVHcEX1jGUGmtTNp1XQviRqmasLmM8AJ_Rl3y2SP3geie23ISZKbnYEbeDPmYG0nRZMastASufJdPPU12NcRoZ4j987Q1sImL4P14uCoQZ6eY71PjSxajBj0LZ1_gz90N4tfsN_mwHvI08iaV7XiIDP0iEhdk_l6_g66gaAuE3k0_diI041cK0-MJXjuPQqV5Z8ECCIwc1uoby5-j66eIzw3ywbCQ2vhecMME52u3Tau5WGpAC1Jdt0Nbm5oT3az-de1xXaRgWkscEEYyO2rlFwk1gZ9aoJfEGCcH5m6yVY6mBf_7gpqAgrkM0lX_s5gmCfqbI7UMk8dIQlr-ZTByRSWjRCGQkGNU11dPJig-dU-fTuKjLjZ0eyQbORL5slTxFeYDQCbppZVxvybbzPW_IfqtFLa-AVBTtHQwJqhvIplS548Rfmn3z1Iu6cL-0Z8MFThn2OGWWLVVtJCNUW0coR0aV6TEU62yA8bFdSLAwL-49iEDAgZaoSPfAeGuX0tAk0ufZ7c=",
    "coupangUrl": "https://link.coupang.com/a/ja4oLfNG8a",
    "naverUrl": null
  },
  {
    "rank": 3,
    "name": "대한 바른자세 메모리폼 사무실 의자 등받이 쿠션 허리 받침대 메쉬 티포쿠션",
    "price": 10800,
    "pros": "사무실 의자용 메모리폼 등받이 쿠션. 직장인·수험생 선물로 실용적인 1만원대. 로켓배송.",
    "imageUrl": "https://ads-partners.coupang.com/image1/Jje0qbEXKN9qoW-SJth-Y2069yDAQDVuwdqlbf8snxT8O5dlQeGc3I1XSjHicQ3aPac2uhRBRMC9AT5PGG_rhrG4tF6oCE1JshCCOL25m2tVQa67lu3XukeRAnNfCajMuAzmNaI9VqZQkMVn6XH3wriug1L-T9xL4IPlX5d2GEka5GZANgSMUJcu9g-vYjz5OHh1p_KiHlb8Soeyy_xuGyAaelLca3aATEbf7LKA2AoSFOY5kUfuGN74XVQyKeaEQx-IFqLcmSqwToZSQaC3gskMqm-GIKVj6929gT_UM4QGucq-QMI2-ynHq-DKyg5-Q-VWRWCDKiYV0EK1j_LuXCOQHhwgwKFEhVLhPSiQZtgl4npGSuVe2Xx36SmHmzTx_mliwhRM4EzM6YztSeKMJYrMxOgg0UlYRF3XlFZwdHa6iynijLWqWgFiGBpjjAZC7MYS9598xL2tkjumATxkR0SvHMeDJu9rMFbuuUHHh-ukMXQwzE68NIAy-3I7ZT0TV6uo1jOz3AW7Zbl-AgZCg_Dl",
    "coupangUrl": "https://link.coupang.com/a/ja4oLlHhEy",
    "naverUrl": null
  }
];

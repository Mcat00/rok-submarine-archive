export interface GlossaryTerm {
  id: string
  term: string
  fullName?: string
  category: string
  summary: string
  details: string
  rokContext: string
  aliases: string[]
  relatedTermIds?: string[]
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'aip',
    term: 'AIP',
    fullName: 'Air-Independent Propulsion · 공기불요추진',
    category: '추진 체계',
    summary:
      '외부 공기를 흡입하지 않고도 수중에서 전력을 생산해 장기간 잠항 작전을 유지할 수 있게 해주는 보조 추진 체계입니다.',
    details:
      '일반 재래식(디젤-전기) 잠수함은 축전지를 충전하기 위해 며칠에 한 번씩 수면 가까이 올라와 스노클링을 해야 하며, 이때 레이더·초계기에 탐지될 위험이 커집니다. AIP는 저장된 연료와 산화제로 수중에서 직접 전기를 만들어 저속 잠항 상태를 2주 안팎까지 연장함으로써 은밀성을 크게 높입니다.',
    rokContext:
      '대한민국 해군은 2007년 취역한 손원일급(KSS-II)부터 독일 HDW PEM 연료전지 기반 AIP를 도입했고, 도산안창호급(KSS-III)에서는 국산 PEM 연료전지 4기를 탑재해 기술 자립을 이루었습니다.',
    aliases: ['공기불요추진', '비AIP', 'AIP'],
    relatedTermIds: ['pem-fuel-cell', 'diesel-electric', 'lithium-ion'],
  },
  {
    id: 'pem-fuel-cell',
    term: 'PEM 연료전지',
    fullName: 'Polymer Electrolyte Membrane Fuel Cell · 고분자 전해질막 연료전지',
    category: '추진 체계',
    summary:
      '수소와 산소의 전기화학 반응으로 전력을 생산하는 저소음·고효율 연료전지 방식으로, 현대 재래식 잠수함 AIP의 핵심 동력원입니다.',
    details:
      '내연기관처럼 폭발·회전 소음이 없고 작동 온도가 낮아 적외선 및 음향 신호가 극도로 작습니다. 부산물로 물만 생성되기 때문에 수중 은밀성이 중요한 잠수함 운용 환경에 최적화되어 있습니다.',
    rokContext:
      '손원일급(Type 214)에는 독일 지멘스제 PEM 연료전지가, 도산안창호급(KSS-III Batch-I)에는 국내 독자 개발(범한산업) 150kW급 PEM 연료전지 4기가 탑재되었습니다.',
    aliases: ['PEM 연료전지', '연료전지'],
    relatedTermIds: ['aip', 'diesel-electric'],
  },
  {
    id: 'diesel-electric',
    term: '디젤-전기 추진',
    fullName: 'Diesel-Electric Propulsion',
    category: '추진 체계',
    summary:
      '수상이나 스노클 심도에서 디젤 발전기로 전기를 만들어 축전지에 저장하고, 수중에서는 전기모터로 추진하는 재래식 잠수함의 기본 동력 방식입니다.',
    details:
      '핵추진 잠수함에 비해 고속 장기 항속력은 제한되지만, 수중에서 전기모터만 가동할 때는 냉각수 펌프 소음이 없어 매우 조용하다는 강점이 있습니다. 연안·협수로가 많은 한반도 해역의 매복 및 대잠·대함 작전에 적합한 구조입니다.',
    rokContext:
      '장보고급(KSS-I)은 순수 디젤-전기 추진 방식이며, 이후 손원일급과 도산안창호급은 디젤-전기 기본 체계에 AIP와 대용량 전지를 결합하는 방향으로 발전했습니다.',
    aliases: ['디젤-전기 추진', '디젤-전기'],
    relatedTermIds: ['aip', 'lithium-ion'],
  },
  {
    id: 'vls',
    term: 'VLS',
    fullName: 'Vertical Launching System · 수직발사관',
    category: '무장 체계',
    summary:
      '잠수함 선체 내부에 수직으로 배치된 발사 셀에서 탄도미사일이나 순항미사일을 수중 발사할 수 있도록 설계된 무장 발사 체계입니다.',
    details:
      '기존 533mm 어뢰발사관은 직경과 길이 제약 때문에 대형 탄도미사일을 운용하기 어렵습니다. VLS는 선체 수직 공간을 활용해 대구경 미사일을 수납·발사하며, 주로 고압 기체로 미사일을 수면 위로 사출한 뒤 공중에서 로켓을 점화하는 콜드 런치(Cold Launch) 방식을 사용합니다.',
    rokContext:
      '도산안창호급(KSS-III Batch-I)은 재래식 잠수함으로서는 드물게 VLS 6문을 탑재해 SLBM 발사에 성공했으며, 후속 장영실급(Batch-II)은 10문으로 확대되었습니다.',
    aliases: ['수직발사관(VLS)', '수직발사관', 'VLS'],
    relatedTermIds: ['slbm', 'torpedo-tube'],
  },
  {
    id: 'slbm',
    term: 'SLBM',
    fullName: 'Submarine-Launched Ballistic Missile · 잠수함발사탄도미사일',
    category: '전략 무장',
    summary:
      '수중에서 은밀히 기동하는 잠수함에서 발사되는 탄도미사일로, 사전 탐지가 어려워 핵심적인 전략 억제 자산으로 평가받습니다.',
    details:
      '지상 발사대나 이동식 발사차량(TEL)은 위성과 정찰자산에 노출될 수 있지만, 바다 속에 숨은 잠수함은 위치를 특정하기가 극도로 어렵습니다. 이 때문에 수중 SLBM 발사 능력은 적의 선제 타격 이후에도 보복 타격 능력을 유지하는 핵심 억제 수단으로 기능합니다.',
    rokContext:
      '2021년 9월 15일 도산안창호함(SS-083)이 충남 태안 서해 해상에서 실제 잠수함 수중 발사시험에 성공하면서 대한민국은 세계 7번째 SLBM 잠수함 발사 보유국이 되었습니다.',
    aliases: ['SLBM'],
    relatedTermIds: ['vls'],
  },
  {
    id: 'torpedo-tube',
    term: '533mm 어뢰발사관',
    fullName: '533mm (21-inch) Torpedo Tube',
    category: '무장 체계',
    summary:
      '서방권과 한국 해군 잠수함의 표준 규격 발사관으로, 중어뢰뿐 아니라 기뢰와 캡슐형 잠대함·잠대지 미사일 발사에도 쓰입니다.',
    details:
      '잠수함 함수(앞부분)에 집중 배치되며, 유압 또는 압축공기 방식으로 어뢰를 수중 사출합니다. 현대 잠수함에서는 어뢰 외에도 수중 기뢰 부설이나 잠대함 유도탄 발사 플랫폼으로 다목적 활용됩니다.',
    rokContext:
      '장보고급과 손원일급은 533mm 발사관 8문을, VLS를 별도 탑재한 도산안창호급은 6문을 갖추고 있으며 SUT·백상어·범상어 중어뢰 등을 운용합니다.',
    aliases: ['533mm 어뢰발사관', '어뢰발사관'],
    relatedTermIds: ['vls', 'heavy-torpedo'],
  },
  {
    id: 'heavy-torpedo',
    term: '중어뢰 (SUT · 백상어)',
    fullName: '533mm Heavyweight Torpedo',
    category: '무장 체계',
    summary:
      '잠수함에서 발사해 적 수상함의 용골 하부나 적 잠수함을 정밀 타격하는 대구경 유도 어뢰입니다.',
    details:
      '유선 유도(Wire-guided)와 능동/수동 음향 탐색기를 결합해 표적의 회피 기동과 기만기를 뚫고 추적합니다. 특히 수상함 선저 아래에서 폭발해 가스 버블로 선체를 절단하는 방식은 대형 함정에도 치명적인 타격을 입힙니다.',
    rokContext:
      '초기 장보고급은 독일제 SUT 어뢰를 도입해 운용했고, 이후 국내 독자 개발에 성공한 국산 중어뢰 백상어와 차세대 범상어로 전력화 범위를 넓혔습니다.',
    aliases: ['중어뢰(SUT/백상어)', '중어뢰', '백상어', 'SUT'],
    relatedTermIds: ['torpedo-tube'],
  },
  {
    id: 'haeseong-2',
    term: '해성-II 순항미사일',
    fullName: 'Haeseong-II Submarine-Launched Cruise Missile',
    category: '무장 체계',
    summary:
      '잠수함의 533mm 어뢰발사관에서 수중 발사해 원거리 지상 표적을 정밀 타격하는 국산 잠대지 순항미사일입니다.',
    details:
      '수중 캡슐 형태로 발사되어 수면 돌파 후 캡슐을 분리하고, 저고도 순항 비행을 통해 적 방공망을 피해 핵심 지휘시설이나 미사일 기지를 타격합니다.',
    rokContext:
      '손원일급(KSS-II)에 실전 배치되어 대한민국 잠수함 전력이 대함·대잠 임무를 넘어 전략적 지상 정밀 타격 능력까지 확장하는 계기가 되었습니다.',
    aliases: ['해성-II 순항미사일', '해성-II', '잠대함 미사일'],
    relatedTermIds: ['torpedo-tube', 'vls'],
  },
  {
    id: 'single-hull',
    term: '단선체 구조',
    fullName: 'Single-Hull Submarine Design',
    category: '선체 설계',
    summary:
      '수압을 견디는 압력선체가 곧 잠수함의 외판 역할을 겸하는 설계 방식으로, 선체를 콤팩트하고 기민하게 만들 수 있습니다.',
    details:
      '이중선체(복선체) 대비 내부 공간 활용 효율이 높고 선체 크기와 배수량을 줄일 수 있어, 연안 작전과 기동성이 중시되는 재래식 잠수함(독일 Type 209·214 계열 등)에서 널리 채택됩니다.',
    rokContext:
      '장보고급(Type 209/1200)은 대표적인 단선체 재래식 잠수함으로, 좁은 한반도 주변 해역과 얕은 서해·남해 작전 환경에서 높은 운용 효율을 발휘했습니다.',
    aliases: ['단선체'],
    relatedTermIds: ['hdw', 'diesel-electric'],
  },
  {
    id: 'combat-system',
    term: '국산 전투체계',
    fullName: 'Submarine Combat Management System',
    category: '전투 체계',
    summary:
      '소나·잠망경·전자전 장비 등 모든 센서 정보를 통합 분석해 표적의 위치와 침로를 산출하고 무장 발사를 통제하는 잠수함의 두뇌입니다.',
    details:
      '수중에서는 레이더나 육안 관측이 불가능하므로, 수동·능동 소나가 포착한 미약한 음향 신호를 실시간으로 융합해 전술 상황을 그려내는 전투체계의 성능이 곧 잠수함의 생존성과 전투력을 좌우합니다.',
    rokContext:
      '도산안창호급(KSS-III)은 선체 설계뿐 아니라 핵심 두뇌에 해당하는 전투체계와 소나 체계까지 국내 기술로 개발·통합하며 실질적인 잠수함 독자 개발 시대를 열었습니다.',
    aliases: ['국산 전투체계', '전투체계'],
    relatedTermIds: ['vls', 'aip'],
  },
  {
    id: 'rimpac',
    term: 'RIMPAC',
    fullName: 'Rim of the Pacific Exercise · 환태평양훈련',
    category: '연합 훈련',
    summary:
      '미국 태평양함대가 주관해 격년으로 하와이 근해에서 실시하는 세계 최대 규모의 다국적 해상 연합훈련입니다.',
    details:
      '항공모함 전단, 이지스 구축함, 핵추진·재래식 잠수함, 대잠초계기 등이 대거 참여해 실전에 준하는 대잠·대함·상륙·해상교통로 보호 작전을 검증합니다.',
    rokContext:
      '1998년 이종무함(SS-066)이 한국 잠수함 최초로 참가해 하와이 원거리 전개에 성공하고 다수의 가상 표적을 격침하는 성과를 거두며 한국 해군 잠수함의 국제적 신뢰도를 끌어올렸습니다.',
    aliases: ['환태평양훈련(RIMPAC 98)', 'RIMPAC 98', '환태평양훈련', 'RIMPAC'],
    relatedTermIds: ['diesel-electric'],
  },
  {
    id: 'hdw',
    term: '독일 HDW',
    fullName: 'Howaldtswerke-Deutsche Werft (현 TKMS)',
    category: '조선 · 설계',
    summary:
      '독일 킬(Kiel)에 거점을 둔 세계적인 재래식 잠수함 전문 조선사로, Type 209 및 Type 214 설계의 원천 개발사입니다.',
    details:
      '제2차 세계대전 이후 축적된 정밀 잠수함 설계 기술과 단선체·AIP 연료전지 기술을 바탕으로 전 세계 수많은 해군에 재래식 잠수함 설계를 공급했습니다.',
    rokContext:
      '대한민국 1번 잠수함 장보고함(SS-061)이 독일 킬 HDW 조선소에서 직접 건조되었으며, 이후 기술 이전을 통해 국내 건조(장보고급 2~9번함, 손원일급)와 독자 설계(도산안창호급)의 디딤돌이 되었습니다.',
    aliases: ['독일 HDW', 'HDW 조선소', 'HDW'],
    relatedTermIds: ['single-hull', 'aip'],
  },
  {
    id: 'lithium-ion',
    term: '리튬이온 전지',
    fullName: 'Lithium-Ion Submarine Battery System',
    category: '추진 체계',
    summary:
      '기존 납축전지 대비 에너지 밀도와 충·방전 효율이 월등히 높아 수중 고속 기동 시간과 잠항 지속력을 획기적으로 늘려주는 차세대 축전지입니다.',
    details:
      '납축전지는 고속 방전 시 용량이 급격히 줄고 충전 시간이 길지만, 리튬이온 전지는 높은 출력으로 장시간 수중 고속 기동이 가능하며 스노클 충전 시간도 크게 단축됩니다.',
    rokContext:
      '장보고-III Batch-II(장영실급)에 국산 리튬이온 전지 체계가 적용되어 기존 AIP와 결합한 세계 최고 수준의 재래식 잠수함 수중 작전 능력을 구현할 예정입니다.',
    aliases: ['리튬이온 전지', '리튬전지'],
    relatedTermIds: ['aip', 'diesel-electric'],
  },
  {
    id: 'beomsangeo',
    term: '범상어 중어뢰',
    fullName: 'Tiger Shark (K761) Heavyweight Torpedo',
    category: '무장 체계',
    summary:
      '광섬유 유선 유도와 최신 음향 탐색기를 갖춘 대한민국 독자 개발 차세대 533mm 중어뢰입니다.',
    details:
      '기존 중어뢰 대비 사거리와 속력이 크게 향상되었고, 광섬유 케이블을 통해 잠수함 전투체계와 대용량 표적 정보를 실시간으로 주고받으며 적의 기만기를 식별해 회피합니다.',
    rokContext:
      '도산안창호급(KSS-III)을 비롯한 최신 대한민국 잠수함의 주력 대함·대잠 어뢰로 전력화되고 있습니다.',
    aliases: ['범상어 중어뢰', '범상어'],
    relatedTermIds: ['heavy-torpedo', 'torpedo-tube'],
  },
  {
    id: 'hy80-steel',
    term: 'HY-80 고장력강',
    fullName: 'High-Yield 80 Submarine Hull Steel',
    category: '선체 설계',
    summary:
      '수백 미터 심해의 막대한 수압을 견딜 수 있도록 개발된 잠수함 압력선체용 특수 고장력 강재입니다.',
    details:
      '높은 항복강도(약 80,000 psi)와 우수한 용접성·내충격성을 겸비해, 잠항 심도를 늘리면서도 선체 무게를 효율적으로 제어할 수 있게 해줍니다.',
    rokContext:
      '장보고급(Type 209) 압력선체에 적용되었으며, 이후 국내 철강·조선 기술 발전으로 더 깊은 잠항을 지원하는 고장력강 국산화로 이어졌습니다.',
    aliases: ['HY-80 고장력강', 'HY-80'],
    relatedTermIds: ['single-hull'],
  },
  {
    id: 'subcom',
    term: '잠수함사령부',
    fullName: 'ROK Navy Submarine Force Command',
    category: '부대 · 교리',
    summary:
      '대한민국 해군의 모든 잠수함 전력 운용·훈련·정비·작전을 총괄하는 독립 기능사령부입니다.',
    details:
      '잠수함 전력은 수상함과 달리 고도의 은밀 통신, 독자적인 해역 통제, 장기 잠항 승조원 관리가 필요해 일정 규모 이상의 잠수함을 운용하는 해군은 독립 사령부를 편성합니다.',
    rokContext:
      '1990년 제57잠수함전대로 출발해 제9잠수함전단을 거쳐 2015년 2월 1일 진해에 창설되며, 대한민국은 세계 6번째 잠수함사령부 보유국이 되었습니다.',
    aliases: ['잠수함사령부'],
    relatedTermIds: ['rimpac', 'silent-shark'],
  },
  {
    id: 'silent-shark',
    term: '사일런트 샤크',
    fullName: 'Exercise Silent Shark · 한미 연합 대잠훈련',
    category: '연합 훈련',
    summary:
      '대한민국 해군과 미국 해군이 괌 근해 등 서태평양 해역에서 실시하는 고강도 연합 대잠전 훈련입니다.',
    details:
      '양국의 잠수함과 해상초계기(P-3/P-8)가 참여해 원해 수중 탐색·추적·회피 기동과 연합 작전 절차의 상호운용성을 검증합니다.',
    rokContext:
      '2019년 손원일급 윤봉길함(SS-077) 등 한국 해군 잠수함이 정기적으로 참가하며 한반도 연안을 넘어 서태평양 원해 대잠작전 능력을 고도화하고 있습니다.',
    aliases: ['사일런트 샤크', 'Silent Shark'],
    relatedTermIds: ['rimpac', 'aip'],
  },
  {
    id: 'steel-cutting',
    term: '강재절단식',
    fullName: 'First Steel Cutting Ceremony',
    category: '조선 · 설계',
    summary:
      '설계 단계를 마친 함정의 첫 선체 철판을 절단하며 실제 건조 공정에 공식 착수하는 조선 의식입니다.',
    details:
      '함정 건조는 통상 강재절단(착공) → 용골거치(기공) → 진수 → 시운전·시험평가 → 인도·취역의 5단계로 이어지며, 강재절단식은 도면 위의 함정이 실체화되는 출발점입니다.',
    rokContext:
      '2014년 11월 27일 도산안창호함 강재절단식은 대한민국 독자 설계 3,000톤급 잠수함 건조의 역사적 시작을 알렸습니다.',
    aliases: ['강재절단식'],
    relatedTermIds: ['hdw', 'hy80-steel'],
  },
]

export const glossaryById = new Map<string, GlossaryTerm>(
  GLOSSARY_TERMS.map((item) => [item.id, item]),
)

export interface GlossaryCategorySummary {
  name: string
  count: number
}

export function getGlossaryCategories(): GlossaryCategorySummary[] {
  const counts = new Map<string, number>()
  for (const item of GLOSSARY_TERMS) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1)
  }
  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }))
}

export function getGlossaryTermsByCategory(category: string): GlossaryTerm[] {
  return GLOSSARY_TERMS.filter((item) => item.category === category)
}

interface AliasEntry {
  alias: string
  term: GlossaryTerm
}

// Sorted longest-first so compound terms (e.g. "수직발사관(VLS)", "PEM 연료전지") match cleanly before shorter tokens
const SORTED_ALIASES: AliasEntry[] = GLOSSARY_TERMS.flatMap((term) =>
  term.aliases.map((alias) => ({ alias, term })),
).sort((a, b) => b.alias.length - a.alias.length)

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const TERM_REGEX = new RegExp(
  `(${SORTED_ALIASES.map((entry) => escapeRegExp(entry.alias)).join('|')})`,
  'g',
)

const ALIAS_TO_TERM = new Map<string, GlossaryTerm>(
  SORTED_ALIASES.map((entry) => [entry.alias, entry.term]),
)

export interface TextSegment {
  text: string
  term?: GlossaryTerm
}

export function tokenizeGlossaryText(text: string): TextSegment[] {
  if (!text) return []

  const segments: TextSegment[] = []
  let lastIndex = 0

  for (const match of text.matchAll(TERM_REGEX)) {
    const matchedText = match[0]
    const index = match.index ?? 0

    // Prevent matching ASCII acronyms inside larger ASCII words (e.g. "AIR" or "SAIP")
    const isAsciiToken = /^[A-Za-z0-9-]+$/.test(matchedText)
    if (isAsciiToken) {
      const charBefore = index > 0 ? text[index - 1] : ''
      const charAfter = index + matchedText.length < text.length ? text[index + matchedText.length] : ''
      if (/[A-Za-z0-9]/.test(charBefore) || /[A-Za-z0-9]/.test(charAfter)) {
        continue
      }
    }

    if (index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, index) })
    }

    const foundTerm = ALIAS_TO_TERM.get(matchedText)
    segments.push({ text: matchedText, term: foundTerm })
    lastIndex = index + matchedText.length
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) })
  }

  return segments
}

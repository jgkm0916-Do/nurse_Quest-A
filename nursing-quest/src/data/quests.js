// ────────────────────────────────────────────
//  퀘스트 데이터
//  새 퀘스트 추가: QUESTS 배열에 객체 추가
// ────────────────────────────────────────────

const QUESTS = [
  {
    id: 0,
    chapter: 1,
    title: '숨이 차요',
    subtitle: '호흡곤란 환자 인식',
    xp: 100,
    note: {
      title: '호흡곤란 환자 핵심 정리',
      body: '위험 징후: SpO₂ < 94%, 호흡수 > 20회/분, 보조호흡근 사용, 식은땀\n행동 순서: 이상 인식 → 산소 적용 → 즉시 보고(SBAR)\nSBAR: Situation(상황) - Background(배경) - Assessment(판단) - Recommendation(요청)',
    },
    steps: [
      {
        scenario: '오전 10시, 병실 라운딩 중 603호 김철수 환자(68세, 폐렴 3일째)가 말합니다.\n\n"간호사 선생님… 아까부터 숨이 좀 차요."',
        vitals: [
          { label: 'SpO₂', value: '88%', state: 'danger' },
          { label: '호흡수', value: '28회/분', state: 'danger' },
          { label: '맥박', value: '108회/분', state: 'warn' },
          { label: '혈압', value: '138/88', state: 'ok' },
        ],
        observations: ['보조호흡근 사용', '식은땀', '안절부절못함'],
        question: '이 환자를 보고 가장 먼저 드는 생각은?',
        options: [
          { text: '체위를 바꿔드리고 다음 라운딩 때 다시 확인해야지.', correct: false },
          { text: '지금 상태가 정상이 아니다. 즉시 뭔가 해야 한다.', correct: true },
          { text: '입원 중에 이런 증상은 흔하니까 차트부터 확인해야지.', correct: false },
          { text: '보호자한테 먼저 연락해서 상황을 전달해야지.', correct: false },
        ],
        feedbackCorrect: 'SpO₂ 88%, 호흡수 28회, 보조호흡근 사용 — 세 가지 모두 위험신호입니다. "뭔가 이상하다"는 직감을 믿고 즉각 반응하는 것, 그게 첫 번째 임상 역량이에요.',
        feedbackWrong: 'SpO₂ 88%는 정상(94~100%)보다 훨씬 낮고, 호흡수 28회도 위험 범위입니다. 식은땀과 보조호흡근 사용까지 더하면 이 환자는 즉각 반응이 필요한 상태예요.',
      },
      {
        scenario: '이 환자가 위험하다고 판단했습니다.\n지금 당장 첫 번째로 해야 할 행동은?',
        vitals: null,
        observations: null,
        question: '나는 지금 무엇을 해야 하나?',
        options: [
          { text: '차트를 열어 최근 주치의 오더를 확인한다.', correct: false },
          { text: '산소를 적용하고 담당 의사 또는 charge nurse에게 즉시 보고한다.', correct: true },
          { text: '환자를 안심시키고 잠시 변화를 관찰한다.', correct: false },
          { text: '다른 환자 처치를 먼저 마무리한다.', correct: false },
        ],
        feedbackCorrect: '맞아요! 산소 적용 → 즉시 보고가 핵심입니다. 혼자 판단하지 않고 에스컬레이션하는 것 자체가 실력이에요. 빠른 보고가 환자를 살립니다.',
        feedbackWrong: '호흡 곤란 환자는 기다릴 시간이 없어요. 산소 적용 → 즉시 보고가 정답입니다. 신규간호사가 혼자 해결하려 하거나 미루면 안 됩니다.',
      },
      {
        scenario: '담당 레지던트에게 전화로 보고하려 합니다.\n뭐라고 말해야 할까요?',
        vitals: null,
        observations: null,
        question: '가장 적절한 보고 방식은?',
        options: [
          { text: '"603호 환자 좀 이상한 것 같아요, 와서 봐주세요."', correct: false },
          { text: '"603호 김철수 환자, 68세, 폐렴 3일째입니다. SpO₂ 88%, 호흡수 28회, 보조호흡근 사용 중이고 식은땀을 흘립니다. 호흡 상태가 악화된 것 같아 보고드립니다."', correct: true },
          { text: '"선생님 지금 바쁘세요? 603호 환자가 숨차다고 해서요."', correct: false },
          { text: '"603호 환자 산소포화도가 떨어졌는데 어떻게 할까요?"', correct: false },
        ],
        feedbackCorrect: '완벽한 SBAR 보고예요! 환자 이름·나이·진단·수치·증상·판단을 담았습니다. 의사가 전화 한 통으로 상황을 파악하고 결정을 내릴 수 있는 보고예요.',
        feedbackWrong: '보고할 때는 구체적인 정보가 필요합니다: 환자 이름 + 나이 + 진단 + 객관적 수치 + 현재 상태. 이것을 SBAR 보고라고 해요. 다음 챕터에서 자세히 배울 거예요!',
      },
    ],
  },

  // ── 퀘스트 2 (예시 틀 — 내용 추가 예정) ──
  {
    id: 1,
    chapter: 1,
    title: '가슴이 두근거려요',
    subtitle: '부정맥 의심 환자',
    xp: 120,
    note: {
      title: '부정맥 의심 환자 핵심 정리',
      body: '추후 추가 예정',
    },
    steps: [
      {
        scenario: '501호 이영희 환자(72세, 고혈압 조절 입원)가 호출 버튼을 눌렀습니다.\n\n"선생님, 갑자기 가슴이 막 두근거리고 좀 어지러워요."',
        vitals: [
          { label: '맥박', value: '142회/분', state: 'danger' },
          { label: '혈압', value: '94/60', state: 'danger' },
          { label: '호흡수', value: '20회/분', state: 'ok' },
          { label: 'SpO₂', value: '96%', state: 'ok' },
        ],
        observations: ['불규칙한 맥박', '어지러움 호소', '창백한 안색'],
        question: '이 환자에서 가장 먼저 확인해야 할 것은?',
        options: [
          { text: '어지러움이니까 침대를 눕히고 수분을 드린다.', correct: false },
          { text: '맥박 142회 + 혈압 저하 = 위험 상황으로 판단하고 심전도 모니터 연결 후 즉시 보고한다.', correct: true },
          { text: '심전도는 의사 오더가 있어야 하니 먼저 오더를 확인한다.', correct: false },
          { text: '고혈압 환자니까 혈압약 투여 시간을 확인한다.', correct: false },
        ],
        feedbackCorrect: '정확해요! 빠른 맥박 + 혈압 저하는 함께 오면 위험합니다. 모니터 연결로 리듬을 확인하면서 즉시 보고가 맞는 방향이에요.',
        feedbackWrong: '맥박 142회 단독도 위험하지만, 혈압이 94/60까지 떨어졌다면 이건 즉각 대응이 필요한 상황입니다. 심전도 모니터 연결 후 즉시 보고해야 해요.',
      },
    ],
  },

  // ── 퀘스트 3 (예시 틀) ──
  {
    id: 2,
    chapter: 1,
    title: '환자가 처져있어요',
    subtitle: '의식 변화 환자',
    xp: 130,
    note: {
      title: '의식 변화 환자 핵심 정리',
      body: '추후 추가 예정',
    },
    steps: [
      {
        scenario: '옆 병실 보호자가 급하게 달려왔습니다.\n\n"간호사 선생님! 우리 아버지가 갑자기 말도 못하고 처져있어요!"',
        vitals: [
          { label: 'GCS', value: '10점', state: 'danger' },
          { label: '혈당', value: '38 mg/dL', state: 'danger' },
          { label: '혈압', value: '110/70', state: 'ok' },
          { label: 'SpO₂', value: '97%', state: 'ok' },
        ],
        observations: ['눈은 뜨나 반응 느림', '말 못함', '식은땀'],
        question: '이 상황에서 가장 가능성 높은 원인은?',
        options: [
          { text: '뇌졸중 의심, 즉시 CT 촬영을 요청한다.', correct: false },
          { text: '혈당 38mg/dL = 저혈당, 즉시 포도당 투여 후 보고한다.', correct: true },
          { text: '수면 중이니 깨어날 때까지 기다린다.', correct: false },
          { text: '의식 저하이므로 CPR을 시작한다.', correct: false },
        ],
        feedbackCorrect: '핵심 체크! 혈당 38은 심각한 저혈당입니다. 의식 변화 환자에서 혈당 측정은 반드시 첫 번째 확인 항목이에요. 포도당 투여 후 즉시 보고가 맞습니다.',
        feedbackWrong: '의식 변화의 원인은 여러 가지지만, 혈당 38mg/dL이라는 수치가 이미 답을 알려주고 있어요. 저혈당은 빠른 교정이 생명이에요.',
      },
    ],
  },
];

// 레벨 시스템
const LEVELS = [
  { level: 1, title: '신규 간호사',     minXP: 0   },
  { level: 2, title: '적응 중인 간호사', minXP: 200 },
  { level: 3, title: '경력 간호사',     minXP: 500 },
  { level: 4, title: '베테랑 간호사',   minXP: 900 },
  { level: 5, title: '수간호사',        minXP: 1400 },
];

function getLevelInfo(xp) {
  let info = LEVELS[0];
  for (const l of LEVELS) {
    if (xp >= l.minXP) info = l;
  }
  const idx = LEVELS.indexOf(info);
  const next = LEVELS[idx + 1];
  const prevXP = info.minXP;
  const nextXP = next ? next.minXP : prevXP + 500;
  const pct = Math.min(100, Math.round(((xp - prevXP) / (nextXP - prevXP)) * 100));
  return { ...info, nextXP, pct };
}

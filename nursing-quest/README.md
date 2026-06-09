# NurseQuest 🏥

임상 판단력을 게임처럼 키워가는 신규간호사 학습 플랫폼

## 프로젝트 구조

```
nursing-quest/
├── index.html                    # 진입점
├── src/
│   ├── styles/
│   │   └── main.css              # 전체 스타일
│   ├── data/
│   │   └── quests.js             # 퀘스트 데이터 (여기만 수정)
│   └── components/
│       ├── app.js                # 앱 상태, HUD, 탭 관리
│       └── quest-engine.js       # 퀘스트 모달 렌더링 로직
└── README.md
```

## 실행 방법

별도 빌드 없이 `index.html`을 브라우저에서 열면 됩니다.
GitHub Pages에 올려도 바로 동작합니다.

## 퀘스트 추가 방법

`src/data/quests.js`의 `QUESTS` 배열에 아래 형식으로 추가:

```js
{
  id: 3,                        // 고유 번호 (순서대로)
  chapter: 2,                   // 챕터 번호
  title: '퀘스트 제목',
  subtitle: '부제목',
  xp: 150,                      // 보상 XP
  note: {
    title: '학습 노트 제목',
    body: '핵심 내용 요약\n줄바꿈은 \\n 사용',
  },
  steps: [                      // 1~3단계 권장
    {
      scenario: '상황 설명\n줄바꿈 가능',
      vitals: [                 // null 가능
        { label: 'SpO₂', value: '88%', state: 'danger' },
        // state: 'danger' | 'warn' | 'ok'
      ],
      observations: ['보조호흡근 사용', '식은땀'],  // null 가능
      question: '질문 텍스트',
      options: [
        { text: '선택지 1', correct: false },
        { text: '선택지 2', correct: true },  // 정답은 하나
        { text: '선택지 3', correct: false },
        { text: '선택지 4', correct: false },
      ],
      feedbackCorrect: '정답일 때 설명',
      feedbackWrong: '오답일 때 설명',
    },
  ],
},
```

## HTML에 퀘스트 노드 추가

`index.html`의 퀘스트 맵 섹션에 노드와 커넥터를 추가:

```html
<div class="quest-connector" id="conn-2-3"></div>
<div class="quest-node locked" id="qnode-3" onclick="openQuest(3)">
  <div class="qnode-ring"><div class="qnode-inner"><span class="qnode-num">4</span></div></div>
  <div class="qnode-label">퀘스트 제목</div>
  <div class="qnode-sub">부제목</div>
</div>
```

## 레벨 시스템

| 레벨 | 직급 | 필요 XP |
|------|------|---------|
| 1 | 신규 간호사 | 0 |
| 2 | 적응 중인 간호사 | 200 |
| 3 | 경력 간호사 | 500 |
| 4 | 베테랑 간호사 | 900 |
| 5 | 수간호사 | 1400 |

레벨 타이틀 변경: `quests.js`의 `LEVELS` 배열 수정

## 향후 추가 예정 (TODO)

- [ ] Claude API 튜터 연동 (힌트 요청 기능)
- [ ] 챕터 2, 3 퀘스트 콘텐츠
- [ ] 캐릭터 아바타 & 뱃지 시스템
- [ ] 사용자별 서버 저장 (현재는 localStorage)

// ────────────────────────────────────────────
//  Quest Engine
//  퀘스트 모달 렌더링 + 진행 로직
// ────────────────────────────────────────────

let currentQuest = null;
let currentStep = 0;
let stepAnsweredCorrect = false;

function openQuest(questId) {
  const quest = QUESTS.find(q => q.id === questId);
  if (!quest) return;

  // 잠김 확인
  const node = document.getElementById('qnode-' + questId);
  if (node && node.classList.contains('locked')) return;

  currentQuest = quest;
  currentStep = 0;

  document.getElementById('modalChapter').textContent = `Chapter ${quest.chapter}`;
  document.getElementById('modalQuestNum').textContent = quest.title;

  renderStep();
  document.getElementById('questModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('questModal').classList.remove('open');
  document.body.style.overflow = '';
  currentQuest = null;
  currentStep = 0;
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('questModal')) closeModal();
}

function renderStep() {
  const quest = currentQuest;
  const step = quest.steps[currentStep];
  const body = document.getElementById('modalBody');
  const totalSteps = quest.steps.length;
  const isLastStep = currentStep === totalSteps - 1;

  let html = '';

  // 퀘스트 제목
  html += `<h2 class="quest-title">${quest.title}</h2>`;
  html += `<div class="quest-xp-badge">+${quest.xp} XP</div>`;

  // 진행 표시
  if (totalSteps > 1) {
    html += `<div style="display:flex;gap:6px;margin-bottom:14px;">`;
    for (let i = 0; i < totalSteps; i++) {
      const active = i === currentStep;
      const done = i < currentStep;
      html += `<div style="height:3px;flex:1;border-radius:2px;background:${done ? 'var(--mint)' : active ? 'var(--mint)' : 'var(--bg-surface)'}; opacity:${active ? 1 : done ? 0.6 : 1};"></div>`;
    }
    html += `</div>`;
    html += `<div style="font-size:12px;color:var(--text-muted);margin-bottom:14px;">${currentStep + 1} / ${totalSteps} 상황</div>`;
  }

  // 시나리오 박스
  html += `<div class="scenario-box">`;
  html += `<div class="scenario-eyebrow">시나리오</div>`;
  html += `<div class="scenario-text">${step.scenario.replace(/\n/g, '<br>')}</div>`;

  if (step.vitals) {
    html += `<div class="vital-row">`;
    step.vitals.forEach(v => {
      html += `<div class="vital-chip">
        <div class="vital-chip-label">${v.label}</div>
        <div class="vital-chip-val ${v.state}">${v.value}</div>
      </div>`;
    });
    html += `</div>`;
  }

  if (step.observations && step.observations.length) {
    html += `<div class="obs-tag-row">`;
    step.observations.forEach(o => {
      html += `<span class="obs-tag">${o}</span>`;
    });
    html += `</div>`;
  }

  html += `</div>`;

  // 질문 + 선택지
  html += `<div class="question-label">${step.question}</div>`;
  html += `<div class="option-list" id="optionList">`;
  step.options.forEach((opt, i) => {
    html += `<button class="option-btn" onclick="chooseOption(${i})">${opt.text}</button>`;
  });
  html += `</div>`;

  html += `<div id="feedbackArea"></div>`;

  body.innerHTML = html;
}

function chooseOption(idx) {
  const step = currentQuest.steps[currentStep];
  const isCorrect = step.options[idx].correct;
  stepAnsweredCorrect = isCorrect;

  // 버튼 상태 업데이트
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === idx) {
      btn.classList.add(isCorrect ? 'correct' : 'wrong');
    } else if (step.options[i].correct) {
      btn.classList.add('reveal');
    }
  });

  // 피드백
  const fb = document.getElementById('feedbackArea');
  const isLastStep = currentStep === currentQuest.steps.length - 1;
  const nextLabel = isLastStep ? '퀘스트 완료!' : '다음 상황 →';

  fb.innerHTML = `
    <div class="feedback-box ${isCorrect ? 'correct' : 'wrong'}">
      <div class="feedback-title">${isCorrect ? '✓ 정답!' : '✗ 다시 생각해봐요'}</div>
      <div>${isCorrect ? step.feedbackCorrect : step.feedbackWrong}</div>
    </div>
    <div class="quest-nav-row">
      <button class="btn-next" onclick="nextStep()">${nextLabel}</button>
    </div>
  `;

  // 통계 업데이트 (첫 시도 정답)
  if (isCorrect) {
    appState.correctAnswers = (appState.correctAnswers || 0) + 1;
    appState.streak = (appState.streak || 0) + 1;
    if (appState.streak > (appState.bestStreak || 0)) appState.bestStreak = appState.streak;
  } else {
    appState.streak = 0;
    appState.totalAnswers = (appState.totalAnswers || 0) + 1;
  }
  appState.totalAnswers = (appState.totalAnswers || 0) + 1;
  saveState();
  updateHUD();
}

function nextStep() {
  const quest = currentQuest;
  const totalSteps = quest.steps.length;

  if (currentStep < totalSteps - 1) {
    currentStep++;
    renderStep();
  } else {
    // 퀘스트 완료
    completeQuest(quest);
  }
}

function completeQuest(quest) {
  const body = document.getElementById('modalBody');

  // XP 지급
  const prevXP = appState.totalXP || 0;
  appState.totalXP = prevXP + quest.xp;
  appState.clearedQuests = appState.clearedQuests || [];

  const alreadyCleared = appState.clearedQuests.includes(quest.id);
  if (!alreadyCleared) {
    appState.clearedQuests.push(quest.id);
  }

  // 히스토리 추가
  appState.history = appState.history || [];
  appState.history.unshift({
    questTitle: quest.title,
    xp: quest.xp,
    date: new Date().toLocaleDateString('ko-KR'),
  });
  if (appState.history.length > 20) appState.history.pop();

  // 노트 추가
  appState.notes = appState.notes || [];
  const noteExists = appState.notes.find(n => n.questId === quest.id);
  if (!noteExists) {
    appState.notes.unshift({ questId: quest.id, ...quest.note });
  }

  saveState();

  // 레벨업 체크
  const prevLevel = getLevelInfo(prevXP).level;
  const newLevel = getLevelInfo(appState.totalXP).level;
  const leveledUp = newLevel > prevLevel;

  // 완료 화면 렌더
  body.innerHTML = `
    <div class="quest-complete-box">
      <div class="qc-icon">🎉</div>
      <div class="qc-title">퀘스트 클리어!</div>
      <div class="qc-body">${quest.note.body.split('\n')[0]}</div>
      <div class="qc-xp">+${quest.xp} XP</div>
      <div class="qc-xp-label">획득</div>
      <button class="btn-next" onclick="closeModal(); refreshMapAndHUD();">맵으로 돌아가기</button>
    </div>
  `;

  updateHUD();
  updateMap();

  if (leveledUp) {
    setTimeout(() => showLevelUp(newLevel), 800);
  }
}

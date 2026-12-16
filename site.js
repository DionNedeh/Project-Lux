'use strict';
document.documentElement.classList.add('js');

// Advect the wire grid around the original torus. The projection never moves.
const fieldScene = document.querySelector('.plasma-scene');
const motionToggle = document.querySelector('.motion-toggle');
if (fieldScene && motionToggle) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'field-grid-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d');
  if (context) {
    fieldScene.append(canvas);
    const samples = Array.from({length: 241}, (_, i) => {
      const u = Math.PI * 2 * i / 240;
      return [Math.cos(u), Math.sin(u), Math.cos(2 * u), Math.sin(2 * u)];
    });
    const rotationCos = Math.cos(-0.45);
    const rotationSin = Math.sin(-0.45);
    let phase = 0;
    let userPaused = false;
    let inView = false;
    let frame = 0;
    let lastPaint = 0;
    function drawGrid() {
      context.setTransform(canvas.width / 600, 0, 0, canvas.height / 540, 0, 0);
      context.clearRect(0, 0, 600, 540);
      context.lineWidth = 0.65;
      context.globalAlpha = 0.55;
      for (let j = 0; j < 64; j++) {
        const angle = Math.PI * 2 * j / 64 + phase;
        const cosPhase = Math.cos(angle);
        const sinPhase = Math.sin(angle);
        context.beginPath();
        samples.forEach(([cosU, sinU, cos2U, sin2U], i) => {
          const cosV = cosPhase * cos2U - sinPhase * sin2U;
          const sinV = sinPhase * cos2U + cosPhase * sin2U;
          const radius = 157 + 58 * cosV;
          const x = radius * cosU;
          const y = radius * sinU * 0.64 + 58 * sinV * 0.72;
          const px = 300 + x * rotationCos - y * rotationSin;
          const py = 268 + x * rotationSin + y * rotationCos;
          if (i === 0) context.moveTo(px, py); else context.lineTo(px, py);
        });
        context.strokeStyle = j % 3 ? '#a75b35' : '#c48d45';
        context.stroke();
      }
    }
    function resizeGrid() {
      const rect = fieldScene.getBoundingClientRect();
      const density = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * density));
      canvas.height = Math.max(1, Math.round(rect.height * density));
      drawGrid();
    }
    function animateGrid(now) {
      const elapsed = now - lastPaint;
      if (elapsed >= 1000 / 30) {
        phase = (phase + Math.min(elapsed, 100) * 0.00022) % (2 * Math.PI);
        lastPaint = now;
        drawGrid();
      }
      frame = requestAnimationFrame(animateGrid);
    }
    function updateFieldMotion() {
      const running = !userPaused && !reducedMotion.matches && inView && !document.hidden;
      fieldScene.classList.toggle('motion-ready', !reducedMotion.matches);
      fieldScene.classList.toggle('motion-running', running);
      if (running && !frame) {
        lastPaint = performance.now();
        frame = requestAnimationFrame(animateGrid);
      } else if (!running && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      motionToggle.disabled = reducedMotion.matches;
      motionToggle.textContent = reducedMotion.matches ? 'Reduced motion enabled' : userPaused ? 'Play motion' : 'Pause motion';
    }
    resizeGrid();
    new ResizeObserver(resizeGrid).observe(fieldScene);
    motionToggle.hidden = false;
    motionToggle.addEventListener('click', () => { userPaused = !userPaused; updateFieldMotion(); });
    reducedMotion.addEventListener('change', updateFieldMotion);
    document.addEventListener('visibilitychange', updateFieldMotion);
    new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      updateFieldMotion();
    }, {threshold: 0}).observe(fieldScene);
    updateFieldMotion();
  }
}
const stageButtons = [...document.querySelectorAll('[data-stage]')];
const stagePanels = [...document.querySelectorAll('.stage-panel')];
function showStage(name) {
  stagePanels.forEach(panel => { panel.hidden = panel.id !== `stage-${name}`; });
  stageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stage === name)));
}
if (stageButtons.length) {
  document.querySelector('.stage-buttons').hidden = false;
  function followStageLink() {
    const stage = location.hash.replace('#stage-', '');
    if (['learn', 'predict', 'control'].includes(stage)) {
      showStage(stage);
      requestAnimationFrame(() => document.getElementById(`stage-${stage}`).scrollIntoView());
    }
  }
  showStage('learn');
  followStageLink();
  window.addEventListener('hashchange', followStageLink);
  stageButtons.forEach(button => button.addEventListener('click', () => showStage(button.dataset.stage)));
}
const rows = [...document.querySelectorAll('.library-section .library-row')];
const search = document.querySelector('#library-search');
const filters = [...document.querySelectorAll('[data-filter]')];
let selectedFilter = 'all';
function filterLibrary() {
  const terms = search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  let shown = 0;
  rows.forEach(row => {
    const haystack = `${row.textContent} ${row.dataset.keywords || ''}`.toLocaleLowerCase();
    const matches = (selectedFilter === 'all' || row.dataset.category === selectedFilter) && terms.every(term => haystack.includes(term));
    row.hidden = !matches;
    if (matches) shown += 1;
  });
  document.querySelector('#result-count').textContent = `${shown} of ${rows.length} references`;
  document.querySelector('.empty-state').hidden = shown > 0;
  filters.forEach(button => {
    const active = button.dataset.filter === selectedFilter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
if (search) {
  document.querySelector('.library-tools').hidden = false;
  search.addEventListener('input', filterLibrary);
  filters.forEach(button => button.addEventListener('click', () => { selectedFilter = button.dataset.filter; filterLibrary(); }));
  document.querySelector('#reset-search').addEventListener('click', () => { selectedFilter = 'all'; search.value = ''; filterLibrary(); search.focus(); });
}
{
  const ladder = document.querySelector('#ladder');
  if (ladder) {
    const reading = ladder.querySelector('#ladder-reading');
    const activity = ladder.querySelector('.ladder-activity');
    const switcher = ladder.querySelector('.ladder-switch');
    const placeButton = ladder.querySelector('#ladder-mode-place');
    const readButton = ladder.querySelector('#ladder-mode-read');
    const cardTitle = ladder.querySelector('#ladder-card-title');
    const cardMeta = ladder.querySelector('#ladder-card-meta');
    const cardReported = ladder.querySelector('#ladder-card-reported');
    const cardLink = ladder.querySelector('#ladder-card-link');
    const progress = ladder.querySelector('#ladder-progress');
    const choices = ladder.querySelector('#ladder-choices');
    const feedback = ladder.querySelector('#ladder-feedback');
    const prev = ladder.querySelector('#ladder-prev');
    const next = ladder.querySelector('#ladder-next');
    const steps = ladder.querySelector('#ladder-steps');
    const recapList = ladder.querySelector('#ladder-recap-list');
    const recapNote = ladder.querySelector('#ladder-recap-note');
    const text = element => element.textContent.trim();
    const rungs = new Map([...reading.querySelectorAll('.ladder-rung-block')].map(block => {
      const id = block.dataset.rung;
      return [id, {
        id,
        name: text(block.querySelector('.ladder-rung-name')),
        definition: text(block.querySelector('.ladder-def')),
        contrast: text(block.querySelector('.ladder-contrast')),
      }];
    }));
    const records = [...reading.querySelectorAll('.ladder-record')].map(record => ({
      id: record.dataset.id,
      rung: record.dataset.rung,
      order: Number(record.dataset.order),
      title: text(record.querySelector('.ladder-record-title')),
      meta: text(record.querySelector('.ladder-meta')),
      reported: text(record.querySelector('.ladder-reported')),
      why: text(record.querySelector('.ladder-why')),
      href: record.querySelector('a').getAttribute('href'),
      link: text(record.querySelector('a')),
    })).sort((a, b) => a.order - b.order);
    const placed = new Map();
    let index = 0;
    let focusCard = false;
    function showMode(place) {
      placeButton.setAttribute('aria-pressed', String(place));
      readButton.setAttribute('aria-pressed', String(!place));
      activity.hidden = !place;
      reading.hidden = place;
    }
    function addParagraph(parent, content, lead) {
      const paragraph = document.createElement('p');
      if (lead) {
        const strong = document.createElement('strong');
        strong.textContent = lead;
        paragraph.append(strong);
      } else {
        paragraph.textContent = content;
      }
      parent.append(paragraph);
    }
    function paint() {
      const record = records[index];
      const choice = placed.get(record.id) || '';
      progress.textContent = `Record ${index + 1} of ${records.length}`;
      cardMeta.textContent = record.meta;
      cardTitle.textContent = record.title;
      cardReported.textContent = record.reported;
      cardLink.href = record.href;
      cardLink.textContent = record.link;
      choices.setAttribute('aria-label', `Choose a rung for ${record.title}`);
      choices.querySelectorAll('.ladder-choice').forEach(button => {
        const id = button.dataset.rung;
        const selected = id === choice;
        button.setAttribute('aria-pressed', String(selected));
        button.classList.toggle('is-library', Boolean(choice) && id === record.rung);
        const mark = button.querySelector('.ladder-choice-mark');
        if (!choice) mark.textContent = '';
        else if (id === record.rung && selected) mark.textContent = "Your placement, and the library's";
        else if (id === record.rung) mark.textContent = 'Library placement';
        else if (selected) mark.textContent = 'Your placement';
        else mark.textContent = '';
      });
      feedback.replaceChildren();
      if (!choice) addParagraph(feedback, 'Choose the rung that matches what this record demonstrates. The definitions stay visible: this is a reading exercise, not a memory test.');
      else if (choice === record.rung) {
        addParagraph(feedback, '', 'This is the rung the library uses.');
        addParagraph(feedback, record.why);
      } else {
        addParagraph(feedback, '', `The library places this on “${rungs.get(record.rung).name}”.`);
        addParagraph(feedback, record.why);
        addParagraph(feedback, rungs.get(choice).contrast);
      }
      prev.disabled = index === 0;
      next.disabled = index === records.length - 1;
      steps.querySelectorAll('.ladder-step').forEach((button, step) => {
        if (step === index) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
        button.classList.toggle('is-placed', placed.has(records[step].id));
      });
      recapList.replaceChildren(...records.filter(item => placed.has(item.id)).map(item => {
        const row = document.createElement('li');
        const title = document.createElement('span');
        title.className = 'ladder-recap-title';
        title.textContent = item.title;
        const yours = document.createElement('span');
        const library = document.createElement('span');
        const chosen = placed.get(item.id);
        if (chosen === item.rung) yours.textContent = `Same rung: ${rungs.get(item.rung).name}`;
        else {
          yours.textContent = `Your placement: ${rungs.get(chosen).name}`;
          library.textContent = `Library: ${rungs.get(item.rung).name}`;
        }
        row.append(title, yours, library);
        return row;
      }));
      if (placed.size === 0) recapNote.textContent = 'As you place each record, a comparison appears here. Differences are for reading. This is not a grade, a certification, or advice.';
      else if (placed.size === records.length) recapNote.textContent = "You have placed all six. Where a row names two rungs, the library's wording is the one to carry forward. Nothing here certifies understanding, and nothing here is advice.";
      else recapNote.textContent = `${placed.size} of ${records.length} placed. The comparison is a reading aid, not a grade.`;
      if (focusCard) {
        cardTitle.focus();
        focusCard = false;
      }
    }
    function moveChoiceTab(target) {
      choices.querySelectorAll('.ladder-choice').forEach(button => { button.tabIndex = button === target ? 0 : -1; });
    }
    [...rungs.keys()].forEach((id, position) => {
      const rung = rungs.get(id);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ladder-choice';
      button.dataset.rung = id;
      button.tabIndex = position === 0 ? 0 : -1;
      button.setAttribute('aria-pressed', 'false');
      const number = document.createElement('span');
      number.className = 'ladder-choice-num';
      number.textContent = id === 'none' ? '—' : String(Number(id)).padStart(2, '0');
      const name = document.createElement('span');
      name.className = 'ladder-choice-name';
      name.textContent = rung.name;
      const definition = document.createElement('span');
      definition.className = 'ladder-choice-def';
      definition.textContent = rung.definition;
      const mark = document.createElement('span');
      mark.className = 'ladder-choice-mark';
      button.append(number, name, definition, mark);
      button.addEventListener('click', () => {
        placed.set(records[index].id, id);
        moveChoiceTab(button);
        paint();
        feedback.scrollIntoView({block: 'nearest'});
      });
      choices.append(button);
    });
    records.forEach((record, step) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ladder-step';
      button.textContent = String(step + 1);
      button.setAttribute('aria-label', `Record ${step + 1}: ${record.title}`);
      button.addEventListener('click', () => {
        index = step;
        paint();
      });
      steps.append(button);
    });
    choices.addEventListener('keydown', event => {
      const buttons = [...choices.querySelectorAll('.ladder-choice')];
      const current = buttons.indexOf(document.activeElement);
      if (current < 0) return;
      let target = null;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') target = buttons[(current + 1) % buttons.length];
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') target = buttons[(current - 1 + buttons.length) % buttons.length];
      else if (event.key === 'Home') target = buttons[0];
      else if (event.key === 'End') target = buttons[buttons.length - 1];
      if (!target) return;
      event.preventDefault();
      moveChoiceTab(target);
      target.focus();
    });
    prev.addEventListener('click', () => {
      if (index === 0) return;
      index -= 1;
      focusCard = true;
      paint();
    });
    next.addEventListener('click', () => {
      if (index === records.length - 1) return;
      index += 1;
      focusCard = true;
      paint();
    });
    placeButton.addEventListener('click', () => showMode(true));
    readButton.addEventListener('click', () => showMode(false));
    switcher.hidden = false;
    showMode(true);
    paint();
    feedback.setAttribute('role', 'status');
  }
}

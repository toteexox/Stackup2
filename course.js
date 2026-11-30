// The 12-chapter course uses Korean civil dates and independent step records.
const COURSE_PARTS = [
    { key: 'mystory', label: 'MS' },
    { key: 'useful_mystory', label: 'MS UE' },
    { key: 'realconvo', label: 'RC' },
    { key: 'useful_realconvo', label: 'RC UE' },
    { key: 'grammar', label: 'GRMR' }
];
const PRACTICE_PARTS = [
    COURSE_PARTS[0], COURSE_PARTS[1], { key: 'live_mystory', label: 'MS Live' },
    COURSE_PARTS[2], COURSE_PARTS[3], { key: 'live_realconvo', label: 'RC Live' },
    COURSE_PARTS[4], { key: 'jubjub', label: '줍줍문장' }
];
const COURSE_CHAPTERS = Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0'));
const COURSE_STEPS = [
    { key: 'study', label: '데일리 학습' },
    { key: 'cards', label: '문장카드 학습' }
];
const COURSE_FIELD_PREFIX = 'course_20261207_';
const COURSE_DAY_MS = 86400000;
const courseDay = iso => Date.parse(iso + 'T00:00:00Z') / COURSE_DAY_MS;
const courseDate = day => new Date(day * COURSE_DAY_MS).toISOString().slice(0, 10);
const COURSE_START = courseDay('2026-12-07');
const COURSE_END = courseDay('2027-03-05');
const COURSE_HOLIDAYS = new Map([
    ['2026-12-25', '성탄절'], ['2027-01-01', '신정'],
    ['2027-02-08', '설 연휴'], ['2027-02-09', '설 대체공휴일'], ['2027-03-01', '삼일절']
]);
const COURSE_MISSIONS = [];
for (let day = COURSE_START; day <= COURSE_END; day++) {
    const weekday = new Date(day * COURSE_DAY_MS).getUTCDay();
    if (!weekday || weekday === 6 || COURSE_HOLIDAYS.has(courseDate(day))) continue;
    const index = COURSE_MISSIONS.length;
    COURSE_MISSIONS.push({
        day, number: index + 1,
        chapter: COURSE_CHAPTERS[Math.floor(index / COURSE_PARTS.length)],
        part: COURSE_PARTS[index % COURSE_PARTS.length]
    });
}
const COURSE_BY_DATE = new Map(COURSE_MISSIONS.map(mission => [mission.day, mission]));

function isMissionResetField(key) {
    return key.startsWith('progress_') || (key.startsWith(COURSE_FIELD_PREFIX) && !key.endsWith('_firstStudy'));
}

function courseField(mission, step) {
    return COURSE_FIELD_PREFIX + mission.number + '_' + step;
}

function courseStepCompleted(mission, step, data = userDB) {
    return data[courseField(mission, step)] || null;
}

function courseMissionCompleted(mission, data = userDB) {
    return COURSE_STEPS.every(step => courseStepCompleted(mission, step.key, data));
}

function cacheStackUpUser() {
    if (!currentUserUid) return;
    try { localStorage.setItem('stackup_cache_' + currentUserUid, JSON.stringify(userDB)); }
    catch (error) { diag('학습 기록 캐시 저장 실패', error.name); }
}

function writeCourseField(key, value) {
    return writeCourseFields({ [key]: value });
}

async function writeCourseFields(fields) {
    const uid = currentUserUid;
    if (!uid || !courseAccountReady) throw new Error('회원 기록을 불러오는 중입니다.');
    const previous = Object.fromEntries(Object.keys(fields).map(key => [key, userDB[key]]));
    Object.assign(userDB, fields);
    cacheStackUpUser();
    try {
        await db.collection('studyUsers').doc(uid).set(fields, { merge: true });
    } catch (error) {
        if (uid === currentUserUid) {
            for (const [key, value] of Object.entries(fields)) {
                if (userDB[key] !== value) continue;
                if (previous[key] === undefined) delete userDB[key];
                else userDB[key] = previous[key];
            }
            cacheStackUpUser();
        }
        throw error;
    }
}

function completeCourseStep(mission, step) {
    if (courseStepCompleted(mission, step)) return Promise.resolve();
    return writeCourseField(courseField(mission, step), new Date().toISOString());
}

function finishPartStudy(mission, dailyMission) {
    const completedAt = new Date().toISOString();
    const fields = {};
    const stampKey = courseField(mission, 'firstStudy');
    const studyKey = courseField(mission, 'study');
    if (!userDB[stampKey]) fields[stampKey] = completedAt;
    if (dailyMission && !userDB[studyKey]) fields[studyKey] = completedAt;
    return Object.keys(fields).length ? writeCourseFields(fields) : Promise.resolve();
}

function courseElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
}

function courseButton(text, className, action) {
    const button = courseElement('button', className, text);
    button.type = 'button';
    button.onclick = action;
    return button;
}

function partItems(chapter, key) {
    const section = studyData[chapter]?.[key];
    return section?.sentences || section?.chat || [];
}

function partCards(chapter, part) {
    if (part.key === 'jubjub') {
        return userDB.jubs.filter(jub => jub.ch === chapter).map(jub => ({
            ...jub, ch: chapter, badge: '줍줍 ' + chapter, chunks: []
        }));
    }
    return extractCards(partItems(chapter, part.key), part.label + ' ' + chapter,
        studyData[chapter]?.[part.key]?.audio, chapter).map(card => ({ ...card, baseType: part.key }));
}

function renderCourseToday(day) {
    const container = document.getElementById('todo-list-container');
    const mission = COURSE_BY_DATE.get(day);
    const renderKey = mission ? [day, currentUserUid, courseAccountReady,
        ...COURSE_STEPS.map(step => courseStepCompleted(mission, step.key)),
        userDB[courseField(mission, 'position')]].join('|') : String(day);
    if (container.dataset.day === renderKey) return;
    container.dataset.day = renderKey;
    container.replaceChildren();
    if (!mission) {
        const holiday = COURSE_HOLIDAYS.get(courseDate(day));
        let message = '오늘은 미션이 쉬는 날이에요.';
        if (day < COURSE_START) message = '미션은 12월 7일에 시작해요.';
        else if (day > COURSE_END) message = '12챕터 미션 일정이 끝났어요.';
        else if (holiday) message = holiday + ' · 미션 휴무';
        container.append(courseElement('div', 'mission-empty', message));
        return;
    }
    container.append(courseElement('div', 'course-mission-heading',
        `Day ${String(mission.number).padStart(2, '0')} · CH ${mission.chapter} · ${mission.part.label}`));
    COURSE_STEPS.forEach((step, index) => {
        const completed = courseStepCompleted(mission, step.key);
        const button = courseButton('', 'mission-card course-mission-button' + (completed ? ' completed' : ''),
            () => step.key === 'study' ? openPartStudy(mission, true) : startCourseCards(mission));
        button.disabled = !courseAccountReady;
        button.append(courseElement('strong', '', `미션 ${index + 1} · ${step.label}`));
        const resume = step.key === 'cards' && userDB[courseField(mission, 'position')] > 0;
        button.append(courseElement('span', 'day-pill', completed ? '완료' : resume ? '이어하기' : '시작'));
        container.append(button);
    });
}

function renderTracker() {
    const actualDay = getKSTCalendarParts().dayIndex;
    const visibleDay = actualDay - Number(isYesterdayMissionMode);
    renderCourseToday(visibleDay);

    const grid = document.getElementById('tracker-grid');
    if (!grid.childElementCount) {
        COURSE_CHAPTERS.forEach(chapter => {
            const box = courseElement('section', 'chapter-box');
            box.append(courseElement('h3', 'chapter-title', 'Chapter ' + chapter));
            const row = courseElement('div', 'task-grid');
            COURSE_MISSIONS.filter(mission => mission.chapter === chapter).forEach(mission => {
                const button = courseButton('', 'task-cell course-stamp', () => openPartStudy(mission));
                button.id = 'course-stamp-' + mission.number;
                button.append(courseElement('span', '', mission.part.label), courseElement('strong', '', 'X'));
                row.append(button);
            });
            box.append(row);
            const groups = new Set(COURSE_PARTS.filter(part => part.label.includes('UE') || part.key === 'grammar')
                .flatMap(part => partItems(chapter, part.key).map(item => item.group).filter(Boolean)));
            if (groups.size) {
                const expressions = courseElement('div', 'course-expressions');
                expressions.append(courseElement('strong', '', '주요 표현'));
                const list = courseElement('ul', '');
                groups.forEach(group => list.append(courseElement('li', '', group.replace(/\s*\|\s*/g, ' · '))));
                expressions.append(list);
                box.append(expressions);
            }
            grid.append(box);
        });
    }
    for (const mission of COURSE_MISSIONS) {
        const button = document.getElementById('course-stamp-' + mission.number);
        const complete = !!courseStepCompleted(mission, 'firstStudy');
        button.classList.toggle('completed', complete);
        button.classList.toggle('active-today', mission.day === visibleDay);
        button.lastElementChild.textContent = complete ? 'O' : 'X';
        button.setAttribute('aria-label', `CH ${mission.chapter} ${mission.part.label} ${complete ? '완료 O' : '미완료 X'}`);
    }
}

function openScheduleModal() {
    const grid = document.getElementById('schedule-calendar-grid');
    grid.replaceChildren();
    const table = courseElement('table', 'course-calendar');
    const header = table.createTHead().insertRow();
    for (const weekday of ['월', '화', '수', '목', '금', '토', '일']) {
        header.append(courseElement('th', '', weekday));
    }
    const body = table.createTBody();
    for (let day = COURSE_START; day <= COURSE_END; day += 7) {
        const row = body.insertRow();
        for (let offset = 0; offset < 7; offset++) {
            const cell = row.insertCell();
            const index = day + offset;
            if (index > COURSE_END) continue;
            const iso = courseDate(index);
            cell.append(courseElement('strong', '', iso.slice(5).replace('-', '/')));
            const mission = COURSE_BY_DATE.get(index);
            if (mission) cell.append(courseElement('div', 'course-calendar-mission', `CH ${mission.chapter} ${mission.part.label}`));
            const holiday = COURSE_HOLIDAYS.get(iso);
            if (holiday) cell.append(courseElement('div', 'course-calendar-holiday', holiday));
        }
    }
    grid.append(table);
    document.getElementById('schedule-modal').classList.add('active');
}

const PRACTICE_GROUPS = {
    all: PRACTICE_PARTS.map(part => part.key),
    ms: ['mystory', 'useful_mystory', 'live_mystory'],
    rc: ['realconvo', 'useful_realconvo', 'live_realconvo'],
    grammar: ['grammar'],
    jubjub: ['jubjub']
};
let coursePracticeOwner;
let coursePracticeTypes = new Set();
let coursePracticeChapters = new Set();

function renderPracticeSetup() {
    const container = document.getElementById('course-practice-setup');
    if (container.childElementCount && coursePracticeOwner === currentUserUid) return;
    coursePracticeOwner = currentUserUid;
    let saved;
    try { saved = JSON.parse(localStorage.getItem('stackup_practice_' + currentUserUid)); } catch {}
    coursePracticeTypes = new Set(PRACTICE_GROUPS.all.filter(key => !saved || saved.parts?.includes(key)));
    coursePracticeChapters = new Set(COURSE_CHAPTERS.filter(chapter => !saved || saved.chapters?.includes(chapter)));
    container.replaceChildren();
    const inputs = [];
    const sync = () => {
        for (const { input, selected, keys } of inputs) {
            const count = keys.filter(key => selected.has(key)).length;
            input.checked = count === keys.length;
            input.indeterminate = count > 0 && count < keys.length;
        }
        container.querySelectorAll('button[data-choice]').forEach(button => {
            const selected = button.dataset.group === 'part' ? coursePracticeTypes : coursePracticeChapters;
            button.setAttribute('aria-pressed', String(selected.has(button.dataset.choice)));
        });
        start.disabled = !coursePracticeTypes.size || !coursePracticeChapters.size;
    };
    const addGroupToggle = (parent, label, selected, keys) => {
        const wrapper = courseElement('label', '', label);
        const input = courseElement('input', '');
        input.type = 'checkbox';
        input.onchange = () => {
            keys.forEach(key => input.checked ? selected.add(key) : selected.delete(key));
            sync();
        };
        inputs.push({ input, selected, keys });
        wrapper.prepend(input);
        parent.append(wrapper);
    };
    const addChoices = (title, group, selected, choices, toggles) => {
        const fieldset = courseElement('fieldset', 'course-choices');
        fieldset.append(courseElement('legend', '', title));
        const groups = courseElement('div', 'course-choice-groups');
        toggles.forEach(([label, keys]) => addGroupToggle(groups, label, selected, keys));
        fieldset.append(groups);
        const buttons = courseElement('div', 'course-choice-grid');
        choices.forEach(({ key, label }) => {
            const button = courseButton(label, 'course-choice', () => {
                if (selected.has(key)) selected.delete(key);
                else selected.add(key);
                sync();
            });
            button.dataset.choice = key;
            button.dataset.group = group;
            buttons.append(button);
        });
        fieldset.append(buttons);
        container.append(fieldset);
    };
    addChoices('1. 학습할 파트를 선택하세요', 'part', coursePracticeTypes, PRACTICE_PARTS,
        [['전체', PRACTICE_GROUPS.all], ['MS', PRACTICE_GROUPS.ms], ['RC', PRACTICE_GROUPS.rc],
            ['GRMR', PRACTICE_GROUPS.grammar], ['줍줍', PRACTICE_GROUPS.jubjub]]);
    addChoices('2. 학습할 챕터를 선택하세요', 'chapter', coursePracticeChapters,
        COURSE_CHAPTERS.map(key => ({ key, label: 'CH ' + key })), [['전체', COURSE_CHAPTERS]]);
    const start = courseButton('툭탁 연습 시작하기', 'course-primary', startFreePractice);
    container.append(start);
    sync();
}

function startFreePractice() {
    const chapters = COURSE_CHAPTERS.filter(chapter => coursePracticeChapters.has(chapter));
    const parts = PRACTICE_PARTS.filter(part => coursePracticeTypes.has(part.key));
    const deck = chapters.flatMap(chapter => parts.flatMap(part => partCards(chapter, part)));
    if (!deck.length) return alert('선택한 범위에 학습할 카드가 없습니다.');
    try {
        localStorage.setItem('stackup_practice_' + currentUserUid, JSON.stringify({
            chapters, parts: parts.map(part => part.key)
        }));
    } catch {}
    startCardSession(deck);
}

function startCourseCards(mission) {
    if (!courseAccountReady || mission.day > getKSTCalendarParts().dayIndex) return;
    const deck = partCards(mission.chapter, mission.part);
    if (!deck.length) return alert('학습할 카드가 없습니다.');
    startCardSession(deck, mission);
}

let partStudyStop = null;
function closePartStudyPlayback() {
    partStudyStop?.();
    partStudyStop = null;
}

function speakCourseText(text, rate, done) {
    if (!('speechSynthesis' in window)) {
        done?.();
        return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.onend = done;
    utterance.onerror = done;
    window.speechSynthesis.speak(utterance);
}

function playFallbackTTS(text) {
    speakCourseText(text, currentAudioSpeed);
}

function openPartStudy(mission, dailyMission = false) {
    switchView('tracker');
    document.getElementById('view-tracker').classList.remove('active');
    const view = document.getElementById('view-part-study');
    view.replaceChildren();
    view.classList.add('active');
    window.scrollTo(0, 0);

    const { chapter, part } = mission;
    const section = studyData[chapter]?.[part.key];
    const header = courseElement('div', 'part-study-header');
    header.append(courseButton('진도 트래커', 'course-choice', () => switchView('tracker')));
    header.append(courseElement('h2', '', `CH ${chapter} · ${part.label}`));
    if (dailyMission) header.append(courseElement('div', 'course-mission-heading', '미션 1 · 데일리 학습'));
    if (section?.title) header.append(courseElement('p', '', section.title));
    view.append(header);

    const controls = courseElement('div', 'part-study-controls');
    const rate = courseElement('select', 'course-choice');
    rate.setAttribute('aria-label', '재생 속도');
    for (const speed of [0.5, 0.75, 1, 1.25, 1.5]) {
        const option = courseElement('option', '', speed + '×');
        option.value = speed;
        option.selected = speed === 1;
        rate.append(option);
    }
    const audio = courseElement('audio', '');
    audio.preload = 'metadata';
    if (section?.audio) audio.src = section.audio;
    const rows = [];
    let timer;
    let run = 0;
    let shadow = false;
    let continuous = false;
    const playAll = courseButton('전체 재생', 'course-choice', () => {
        if (continuous) { stop(); return; }
        const id = stop();
        continuous = true;
        playAll.textContent = '재생 중지';
        playRow(0, id);
    });
    const lang = courseButton('영어 먼저', 'course-choice', () => {
        const koreanFirst = view.classList.toggle('part-korean-first');
        lang.textContent = koreanFirst ? '한글 먼저' : '영어 먼저';
    });
    const detail = courseButton('IPA 표시', 'course-choice', () => {
        const hidden = view.classList.toggle('part-hide-ipa');
        detail.setAttribute('aria-pressed', String(!hidden));
    });
    detail.setAttribute('aria-pressed', 'true');
    const mode = courseButton('리스닝', 'course-choice', () => {
        shadow = !shadow;
        mode.textContent = shadow ? '섀도잉' : '리스닝';
    });
    rate.onchange = () => {
        audio.playbackRate = Number(rate.value);
    };
    controls.append(playAll, mode, lang, detail, rate);
    view.append(controls, audio);

    function stop() {
        run++;
        clearTimeout(timer);
        audio.pause();
        audio.ontimeupdate = null;
        audio.onended = null;
        audio.onerror = null;
        window.speechSynthesis?.cancel();
        rows.forEach(row => row.element.classList.remove('part-playing'));
        continuous = false;
        playAll.textContent = '전체 재생';
        return run;
    }
    partStudyStop = stop;

    function playSegment(segment, id, done) {
        if (id !== run) return;
        const speed = Number(rate.value);
        const fallback = () => {
            if (id !== run) return;
            audio.pause();
            audio.ontimeupdate = audio.onended = audio.onerror = null;
            speakCourseText(segment.text, speed, done);
        };
        if (!section?.audio || !(segment.end > segment.start)) { fallback(); return; }
        let finished = false;
        const finish = () => {
            if (finished || id !== run) return;
            finished = true;
            audio.pause();
            audio.ontimeupdate = audio.onended = audio.onerror = null;
            done();
        };
        audio.ontimeupdate = () => { if (audio.currentTime >= segment.end) finish(); };
        audio.onended = finish;
        audio.onerror = fallback;
        try {
            audio.playbackRate = speed;
            audio.currentTime = segment.start;
            audio.play().catch(fallback);
        } catch {
            fallback();
        }
    }

    function playRow(index, id) {
        if (id !== run) return;
        const row = rows[index];
        if (!row) { stop(); return; }
        row.element.classList.add('part-playing');
        if (continuous) row.element.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        playSegment(row, id, () => {
            if (id !== run) return;
            row.element.classList.remove('part-playing');
            if (continuous) {
                const pause = shadow ? Math.max(1200, (row.end - row.start) * 1000 / Number(rate.value)) : 150;
                timer = setTimeout(() => playRow(index + 1, id), pause);
            }
        });
    }

    let group;
    for (const item of partItems(chapter, part.key)) {
        if (item.group && item.group !== group) {
            group = item.group;
            view.append(courseElement('h3', 'part-group', group.replace(/\s*\|\s*/g, ' · ')));
        }
        if (item.type === 'note') {
            view.append(courseElement('p', 'part-note', item.text));
            continue;
        }
        const chunks = item.chunks || [];
        const text = chunks.length ? chunks.map(chunk => chunk.text).join(' ') : item.text;
        if (!text) continue;
        const element = courseElement('article', 'part-sentence');
        const row = { element, text, start: item.start, end: item.end };
        const index = rows.push(row) - 1;
        const sentenceButton = courseButton('▶', 'course-choice part-play', () => {
            const wasPlaying = element.classList.contains('part-playing');
            const id = stop();
            if (!wasPlaying) playRow(index, id);
        });
        sentenceButton.setAttribute('aria-label', '문장 듣기');
        const copy = courseElement('div', 'part-sentence-copy');
        const english = courseElement('div', 'part-english');
        if (item.speaker) english.append(courseElement('span', 'part-speaker', item.speaker));
        if (!chunks.length) english.append(document.createTextNode(text));
        chunks.forEach(chunk => {
            english.append(courseButton(chunk.text, 'part-chunk', () => {
                const id = stop();
                element.classList.add('part-playing');
                playSegment({ text: chunk.text, start: chunk.s, end: chunk.e }, id, () => {
                    if (id === run) element.classList.remove('part-playing');
                });
            }));
        });
        copy.append(english);
        if (item.ipa) copy.append(courseElement('div', 'part-ipa', item.ipa));
        if (item.trans) copy.append(courseElement('div', 'part-korean', item.trans));
        element.append(sentenceButton, copy);
        if (item.trans) {
            const isSaved = () => userDB.jubs.some(jub => jub.ch === chapter && jub.eng === text && jub.originalEng === text);
            const add = courseButton(isSaved() ? '담음' : '줍줍', 'course-choice part-jub', () => {
                if (!isSaved()) {
                    userDB.jubs.push({
                        id: crypto.randomUUID(), ch: chapter, baseType: part.key, section: part.label + ' ' + chapter,
                        kor: item.trans, eng: text, originalEng: text, ipa: item.ipa || '',
                        audio: section.audio || '', start: item.start || 0, end: item.end || 0
                    });
                    saveDB();
                }
                add.textContent = '담음';
                add.disabled = true;
            });
            add.disabled = isSaved() || !courseAccountReady;
            element.append(add);
        }
        view.append(element);
    }
    playAll.disabled = !rows.length;

    const actions = courseElement('div', 'part-actions');
    const statusKey = dailyMission ? 'study' : 'firstStudy';
    const label = dailyMission ? '데일리 학습' : '파트 학습';
    const completedLabel = label + ' 완료 ✓';
    const complete = courseButton(courseStepCompleted(mission, statusKey) ? completedLabel : label + ' 완료하기',
        'course-primary', async () => {
            complete.disabled = true;
            const first = !courseStepCompleted(mission, 'firstStudy');
            try {
                await finishPartStudy(mission, dailyMission);
                complete.textContent = completedLabel;
                showAutoPlayNotice(first ? '첫 학습 완료 · 진도 트래커 O' : '학습 완료');
            } catch {
                complete.disabled = false;
                alert('학습 완료를 저장하지 못했어요. 다시 시도해 주세요.');
            }
        });
    complete.disabled = !rows.length || !courseAccountReady || !!courseStepCompleted(mission, statusKey);
    actions.append(complete);
    if (mission.day <= getKSTCalendarParts().dayIndex) {
        if (!dailyMission) {
            const daily = courseButton('데일리 학습 미션', 'course-choice', () => openPartStudy(mission, true));
            daily.disabled = !courseAccountReady;
            actions.append(daily);
        }
        const cards = courseButton('문장카드 학습', 'course-choice', () => {
            closePartStudyPlayback();
            view.classList.remove('active');
            startCourseCards(mission);
        });
        cards.disabled = !courseAccountReady;
        actions.append(cards);
    }
    view.append(actions);
}

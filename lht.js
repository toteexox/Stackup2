'use strict';
function initStackUpWriting({host, accountId, catalog, workbook, markup}) {
    const root = host.attachShadow({mode:'open'});
    let account = '';
    let chapter = '01';
    function visit(next) {
        chapter = next;
        root.innerHTML = markup;
        renderChapter(root, account, chapter, catalog, workbook, visit);
    }
    function hide() {
        root.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
        host.hidden = true;
    }
    return {
        show() {
            const nextAccount = accountId();
            if (!nextAccount) return;
            host.hidden = false;
            if (nextAccount === account) return;
            account = nextAccount;
            visit('01');
        },
        hide,
        reset() {
            hide();
            account = '';
            root.replaceChildren();
        }
    };

    function renderChapter(root, account, chapter, catalog, workbook, visit) {
        const el = id => root.getElementById(id);
        const storageKey = 'stackup.writing.v1:' + account + ':' + chapter;
        const blank = () => ({ memo: '', input: '', templates: [] });
        const {monologueQuestions, questions, workbookReferences} = workbook[chapter];
        el('chapter-caption').replaceChildren(document.createTextNode('CHAPTER ' + chapter + ' '), element('span', workbook[chapter].title));
        const stages = [
            ...monologueQuestions.map((question, index) => ({ ...question, step: 1, name: 'Q' + (index + 1) })),
            ...questions.map((question, index) => ({ ...question, step: 2, name: 'LHT' + (index + 1) }))
        ];
        const defaults = {
            unlocked: false, step: 1, monologueQuestion: 'english',
            monologue: blank(), monologueAnswers: {}, question: questions[0].id,
            answers: {}, personalHints: []
        };
        let state = defaults;
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey));
            if (saved) {
                state = { ...defaults, ...saved };
                delete state.completed;
                delete state.finished;
                for (const item of [state.monologue, ...Object.values(state.monologueAnswers), ...Object.values(state.answers)]) {
                    if (Array.isArray(item.sentences)) item.input = [...item.sentences, item.input].filter(Boolean).join('\n');
                    if (!Array.isArray(item.templates)) {
                        const refs = (item.refs || []).filter(ref => typeof ref.english === 'string' && /[.!?…]/.test(ref.english));
                        item.templates = refs.length ? [refs] : [];
                    }
                    delete item.sentences;
                    delete item.refs;
                }
            }
        } catch {}
        if (!questions.some(question => question.id === state.question)) state.question = questions[0].id;

        const composer = el('english');
        const templateDialog = el('template-dialog');
        const searchDialog = el('search-dialog');
        const searchQuery = el('query');
        const confirmation = el('confirm-dialog');
        let selectedTemplate = -1;
        let visibleResults = 16;
        let deleteIndex = -1;

        function save() {
            try {
                localStorage.setItem(storageKey, JSON.stringify(state));
                el('save-status').textContent = '이 브라우저에 자동 저장됨';
            } catch {
                el('save-status').textContent = '저장할 수 없어 현재 화면에만 남아요.';
            }
        }

        function draftFor(id) {
            if (id === 'english') return state.monologue;
            return monologueQuestions.some(question => question.id === id) ? state.monologueAnswers[id] : state.answers[id];
        }

        function draft() {
            if (state.step === 2) return state.answers[state.question] ||= blank();
            return state.monologueQuestion === 'english' ? state.monologue : (state.monologueAnswers[state.monologueQuestion] ||= blank());
        }

        function element(tag, value) {
            const output = document.createElement(tag);
            if (value != null) output.textContent = value;
            return output;
        }

        function button(label, callback, accessibleName) {
            const output = element('button', label);
            output.type = 'button';
            if (accessibleName) output.setAttribute('aria-label', accessibleName);
            if (callback) output.addEventListener('click', callback);
            return output;
        }

        function confirmChange(message, label, callback, returnFocus) {
            el('confirm-message').textContent = message;
            el('confirm-action').textContent = label;
            confirmation.returnValue = '';
            confirmation.addEventListener('close', () => {
                if (confirmation.returnValue === 'confirm') callback();
                else returnFocus?.focus();
            }, { once: true });
            confirmation.showModal();
        }

        function answerVisible(visible) {
            composer.hidden = !visible;
            el('answer-toggle').setAttribute('aria-expanded', String(visible));
        }

        function hasAnswer(text) {
            return text.split('\n').some(line => /[A-Za-z]+\s+[A-Za-z]/.test(line) && !line.includes('___'));
        }

        const stopButtons = stages.map(stage => {
            const stop = button(stage.name, () => goTo(stage));
            el('progress-stops').append(stop);
            return stop;
        });

        function activeStage() {
            const id = state.step === 2 ? state.question : state.monologueQuestion;
            return stages.find(stage => stage.id === id) || stages[0];
        }

        function renderStageButtons() {
            const current = activeStage();
            const firstDone = hasAnswer(state.monologue.input);
            for (const [index, stage] of stages.entries()) {
                const stop = stopButtons[index];
                const complete = hasAnswer(draftFor(stage.id)?.input || '');
                stop.classList.toggle('is-complete', complete);
                if (stage === current) stop.setAttribute('aria-current', 'step');
                else stop.removeAttribute('aria-current');
                stop.setAttribute('aria-label', stage.name + (complete ? ' 완료' : ''));
                stop.disabled = (stage.step === 1 && index > 0 && !firstDone || stage.step === 2) && !state.unlocked;
            }
            const writing = monologueQuestions.length === 1 ? 'Q1에' : 'Q1과 Q2에';
            el('step-status').textContent = state.unlocked ? '' : writing + ' 영어 답변을 작성하면 LHT 질문이 열려요.';
            el('step-status').hidden = state.unlocked;
        }

        function render() {
            const current = activeStage();
            renderStageButtons();
            el('question-number').textContent = current.name;
            el('question-text').textContent = current.text;
            el('memo').value = draft().memo;
            composer.value = draft().input;
            answerVisible(true);
        }

        function goTo(stage) {
            state.step = stage.step;
            if (stage.step === 1) state.monologueQuestion = stage.id;
            else state.question = stage.id;
            save();
            render();
        }

        function storeAnswer() {
            draft().input = composer.value;
            if (monologueQuestions.every(question => hasAnswer(draftFor(question.id)?.input || ''))) {
                state.unlocked = true;
            }
            save();
            renderStageButtons();
        }

        el('answer-toggle').onclick = () => answerVisible(composer.hidden);
        el('memo').oninput = () => { draft().memo = el('memo').value; save(); };
        composer.oninput = storeAnswer;

        function workbookLines() {
            return (monologueQuestions.find(question => question.id === state.monologueQuestion) || monologueQuestions[0]).templates;
        }

        function activeTemplate() {
            return draft().templates[selectedTemplate];
        }

        // Both hold interactions use the pointer so a finger drag and a mouse drag behave the same.
        function onHold(target, callbacks) {
            let pointer = null, start, timer, held = false, suppress = false;
            target.addEventListener('pointerdown', event => {
                if (event.button !== 0 || pointer !== null) return;
                suppress = false;
                pointer = event.pointerId;
                start = { x: event.clientX, y: event.clientY };
                target.setPointerCapture(pointer);
                timer = setTimeout(() => {
                    held = suppress = true;
                    callbacks.start();
                }, 380);
            });
            target.addEventListener('pointermove', event => {
                if (event.pointerId !== pointer) return;
                if (held) callbacks.move?.(event);
                else if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) clearTimeout(timer);
            });
            const stop = event => {
                if (event.pointerId !== pointer) return;
                clearTimeout(timer);
                pointer = null;
                if (held) callbacks.end?.(event.type === 'pointerup');
                held = false;
            };
            for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) target.addEventListener(type, stop);
            target.addEventListener('contextmenu', event => event.preventDefault());
            target.addEventListener('click', event => {
                if (suppress && event.detail) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    suppress = false;
                }
            }, true);
        }

        function renderTemplates() {
            const tabs = el('template-tabs');
            tabs.replaceChildren();
            const base = button('기본 템플릿', () => selectTemplate(-1, true));
            base.setAttribute('aria-pressed', String(selectedTemplate === -1));
            tabs.append(base);
            draft().templates.forEach((_, index) => {
                const wrapper = element('div');
                wrapper.className = 'template-tab';
                const tab = button('템플릿 ' + (index + 1), () => selectTemplate(index, true));
                tab.setAttribute('aria-pressed', String(selectedTemplate === index));
                const remove = button('×', () => confirmChange('이 템플릿을 정말 삭제할까요?', '삭제', () => {
                    const templates = draft().templates;
                    templates.splice(index, 1);
                    if (selectedTemplate === index) selectedTemplate = -1;
                    else if (selectedTemplate > index) selectedTemplate -= 1;
                    deleteIndex = -1;
                    save();
                    selectTemplate(selectedTemplate, true);
                }, remove), '템플릿 ' + (index + 1) + ' 삭제');
                remove.className = 'remove-template';
                remove.hidden = deleteIndex !== index;
                const reveal = () => {
                    deleteIndex = index;
                    tabs.querySelectorAll('.remove-template').forEach(other => { other.hidden = other !== remove; });
                };
                onHold(tab, {start: reveal});
                tab.addEventListener('keydown', event => {
                    if (event.key !== 'Delete') return;
                    event.preventDefault();
                    reveal();
                    remove.focus();
                });
                wrapper.append(tab, remove);
                tabs.append(wrapper);
            });
            const list = el('template-list');
            list.hidden = selectedTemplate !== -1;
            list.replaceChildren(...workbookLines().map(([stem, hint]) => {
                const line = element('li', (stem.includes('___') ? stem : stem + ' ___'));
                line.append(element('small', hint));
                return line;
            }));
            el('personal-template').hidden = selectedTemplate === -1;
            renderPins();
        }

        function selectTemplate(index, focus = false) {
            selectedTemplate = index;
            deleteIndex = -1;
            renderTemplates();
            if (focus) el('template-tabs').querySelector('[aria-pressed="true"]').focus();
        }

        function addTemplate() {
            draft().templates.push([]);
            selectedTemplate = draft().templates.length - 1;
            save();
            renderTemplates();
        }

        function pinButton(eng, active, action) {
            const pin = button('📍', action, (active ? '핀 해제: ' : '핀 고정: ') + eng);
            pin.className = 'pin';
            pin.setAttribute('aria-pressed', String(active));
            return pin;
        }

        function togglePin(ref, focus) {
            const refs = activeTemplate();
            const index = refs?.findIndex(item => item.english === ref.english) ?? -1;
            if (index >= 0) {
                confirmChange('이 문장의 핀을 해제할까요?', '핀 해제', () => {
                    refs.splice(index, 1);
                    refreshPins(ref);
                }, focus);
                return;
            }
            if (!refs) addTemplate();
            activeTemplate().push(ref);
            refreshPins(ref);
        }

        function refreshPins(ref) {
            save();
            renderPins();
            if (searchDialog.open) {
                renderSearch();
                const pin = [...el('results').querySelectorAll('.pin')].find(button => button.dataset.english === ref.english);
                (pin || searchQuery).focus({preventScroll:true});
            } else {
                (el('saved-refs').querySelector('.pin') || el('search-open')).focus({preventScroll:true});
            }
        }

        function enableDrag(list, handle, row, index, move) {
            let pointer = null;
            let origin, preview, liftOffset, previewLeft;
            let destination = index;

            handle.addEventListener('pointerdown', event => {
                if (event.button !== 0 || pointer !== null || list.children.length < 2) return;
                pointer = event.pointerId;
                origin = {x: event.clientX, y: event.clientY};
                destination = index;
                handle.setPointerCapture(pointer);
            });

            function markPosition(y) {
                const rows = Array.from(list.children);
                const position = rows.findIndex(item => {
                    const box = item.getBoundingClientRect();
                    return y < box.top + box.height / 2;
                });
                const slot = position < 0 ? rows.length : position;
                destination = slot > index ? slot - 1 : slot;
                const marker = slot === rows.length ? rows[rows.length - 1] : rows[slot];
                rows.forEach(item => {
                    item.classList.toggle('drop-before', destination !== index && item === marker && slot !== rows.length);
                    item.classList.toggle('drop-after', destination !== index && item === marker && slot === rows.length);
                });
            }

            handle.addEventListener('pointermove', event => {
                if (event.pointerId !== pointer) return;
                const distance = Math.hypot(event.clientX - origin.x, event.clientY - origin.y);
                if (!preview) {
                    if (distance < 3) return;
                    const box = row.getBoundingClientRect();
                    liftOffset = origin.y - box.top;
                    previewLeft = box.left;
                    preview = element('div', row.querySelector('strong').textContent);
                    preview.className = 'drag-preview';
                    preview.setAttribute('aria-hidden', 'true');
                    preview.style.width = box.width + 'px';
                    templateDialog.append(preview);
                    row.classList.add('is-dragging');
                }
                preview.style.left = previewLeft + 'px';
                preview.style.top = (event.clientY - liftOffset) + 'px';
                const bounds = templateDialog.getBoundingClientRect();
                if (event.clientY > bounds.bottom - 25) templateDialog.scrollTop += 14;
                if (event.clientY < bounds.top + 25) templateDialog.scrollTop -= 14;
                markPosition(event.clientY);
            });

            function finish(event) {
                if (event.pointerId !== pointer) return;
                pointer = null;
                if (!preview) return;
                preview.remove();
                preview = null;
                row.classList.remove('is-dragging');
                list.querySelector('.drop-before,.drop-after')?.classList.remove('drop-before','drop-after');
                if (event.type === 'pointerup') move(destination);
            }
            for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, finish);
            handle.addEventListener('contextmenu', event => event.preventDefault());
        }

        function renderPins() {
            const refs = activeTemplate() || [];
            const list = el('saved-refs');
            el('insert-template').disabled = selectedTemplate !== -1 && !refs.length;
            list.replaceChildren(...refs.map((ref, index) => {
                const row = element('li');
                const handle = button('⠿', null, '문장 ' + (index + 1) + ' 이동. 끌거나 위아래 방향키를 사용하세요.');
                handle.className = 'drag-handle';
                function move(nextIndex) {
                    if (nextIndex < 0 || nextIndex >= refs.length || nextIndex === index) return;
                    refs.splice(nextIndex, 0, refs.splice(index, 1)[0]);
                    save();
                    renderPins();
                    list.children[nextIndex].querySelector('.drag-handle').focus({preventScroll:true});
                }
                handle.addEventListener('keydown', event => {
                    if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
                    event.preventDefault();
                    move(index + (event.key === 'ArrowUp' ? -1 : 1));
                });
                enableDrag(list, handle, row, index, move);
                const pin = pinButton(ref.english, true, () => togglePin(ref, pin));
                row.append(handle, pin, element('strong', ref.english));
                return row;
            }));
        }

        function normalize(value) {
            return value.trim().normalize('NFKC').toLowerCase();
        }
        // Expand Korean dictionary-form queries with common endings, at word boundaries.
        function findSentences(term) {
            if (!term) return [];
            const pattern = stackUpPredicatePattern(term);
            const exact = [];
            const inflected = [];
            for (const ref of catalog()) {
                const korean = normalize(ref.korean);
                if (normalize(ref.english).includes(term) || korean.includes(term)) exact.push(ref);
                else if (pattern?.test(korean)) inflected.push(ref);
            }
            return [...exact, ...inflected];
        }

        function renderSearch() {
            const term = normalize(searchQuery.value);
            const matches = findSentences(term);
            el('result-status').textContent = !term ? ''
                : matches.length ? '영어 문장 ' + matches.length + '개' : '일치하는 영어 문장이 없어요.';
            el('more').hidden = matches.length <= visibleResults;
            const refs = activeTemplate() || [];
            el('results').replaceChildren(...matches.slice(0, visibleResults).map(ref => {
                const row = element('li');
                const active = refs.some(item => item.english === ref.english);
                const pin = pinButton(ref.english, active, () => togglePin(ref, pin));
                pin.dataset.english = ref.english;
                const copy = element('div');
                copy.append(element('strong', ref.english), element('p', ref.korean + ' (CH' + ref.chapter + ' ' + ref.part + ')'));
                row.append(pin, copy);
                return row;
            }));
        }
        el('search-open').onclick = () => {
            visibleResults = 16;
            searchQuery.value = '';
            renderSearch();
            searchDialog.showModal();
        };
        searchQuery.oninput = () => { visibleResults = 16; renderSearch(); };
        el('more').onclick = () => {
            visibleResults += 16;
            renderSearch();
            el('results').children[visibleResults - 16]?.querySelector('.pin').focus();
        };
        el('template-open').onclick = () => {
            selectTemplate(-1);
            templateDialog.showModal();
        };
        el('add-template').onclick = () => {
            addTemplate();
            el('template-tabs').querySelector('[aria-pressed="true"]').focus();
        };
        el('insert-template').onclick = () => {
            const template = selectedTemplate === -1 ? workbookLines().map(([stem]) => (stem.includes('___') ? stem : stem + ' ___.'))
                : activeTemplate().map(ref => ref.english);
            const prior = composer.value.trimEnd();
            const lines = new Set(prior.split('\n').map(line => line.trim()));
            composer.value = [prior, template.filter(line => !lines.has(line)).join('\n')].filter(Boolean).join('\n\n');
            storeAnswer();
            templateDialog.close();
            answerVisible(true);
            composer.focus();
            const blankAt = composer.value.indexOf('___', prior.length);
            if (blankAt >= 0) composer.setSelectionRange(blankAt, blankAt + 3);
        };
        const hintDialog = el('hint-dialog');
        const hintForm = el('hint-form');
        const hintEnglish = el('hint-english');
        const hintKorean = el('hint-korean');
        const hintList = el('workbook-refs');
        const hintAdd = el('hint-add');
        const hintEntryDialog = el('hint-entry-dialog');

        function hintCard(ref, personal = false) {
            const row = element('li');
            if (personal) row.className = 'personal-hint';
            const term = element('strong', ref.english);
            term.lang = 'en';
            row.append(term);
            if (ref.korean) row.append(element('span', ref.korean));
            return row;
        }

        hintList.replaceChildren(
            ...[...state.personalHints].reverse().map(ref => hintCard(ref, true)),
            ...workbookReferences.map(ref => hintCard(ref))
        );

        el('hint-open').onclick = () => hintDialog.showModal();
        hintAdd.onclick = () => {
            hintForm.reset();
            hintEnglish.setCustomValidity('');
            hintEntryDialog.showModal();
        };
        el('hint-cancel').onclick = () => hintEntryDialog.close();
        hintEnglish.oninput = () => hintEnglish.setCustomValidity('');
        hintKorean.oninput = () => hintEnglish.setCustomValidity('');
        hintForm.onsubmit = event => {
            event.preventDefault();
            const ref = {english: hintEnglish.value.trim(), korean: hintKorean.value.trim()};
            if (!ref.english) {
                hintEnglish.setCustomValidity('영어 단어나 표현을 입력해 주세요.');
                hintEnglish.reportValidity();
                return;
            }
            const duplicate = [...workbookReferences, ...state.personalHints].some(item =>
                normalize(item.english) === normalize(ref.english) && normalize(item.korean) === normalize(ref.korean));
            if (duplicate) {
                hintEnglish.setCustomValidity('이미 추가된 참고단어예요.');
                hintEnglish.reportValidity();
                return;
            }
            state.personalHints.push(ref);
            hintList.prepend(hintCard(ref, true));
            save();
            hintEntryDialog.close();
            hintDialog.scrollTop = 0;
        };

        const colors = ['#e5effc','#afc9fb','#798de2','#c7e293','#a4d39f','#b2e4dd'];
        for (const [index, id] of Object.keys(workbook).sort().entries()) {
            const tab = button('', () => visit(id), 'Chapter ' + id);
            tab.append(element('span', 'CH ' + id));
            tab.style.setProperty('--cover', colors[index % colors.length]);
            if (id === chapter) tab.setAttribute('aria-current', 'page');
            el('chapter-index').append(tab);
        }
        render();
    }
}

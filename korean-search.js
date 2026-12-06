'use strict';
const stackUpPredicatePattern = (() => {
const bareEndings = /(?:고(?:는|도|서|있(?:어(?:요)?|는|었다|었어(?:요)?|다))?|거나|든지|지만|지(?:만|는|도|요)?|네요|네|는(?:지|데|군요|다고|대요|다며|답니다|게|건|걸|거(?:야|예요)?|(?:시간|날)(?:에|이|도|은|을|이야)?)?|자(?:고|는)?|자마자|게|기에|기로|기(?:가|는|도|를|만)?|다가|도록|잖아(?:요)?|더라(?:고(?:요)?|도)?|더니|던|던데|니(?:까)?|냐(?:고)?|니라|으?면(?:서|서도)?|으?니(?:까)?|으?려고(?:요)?|으?려면|으?며|으?세요|으?시(?:고|면|니까|죠|나요|더라)?|습니다|습니까|으?십시오)/u.source;
const connectedEndings = /(?:요|서(?:는|도)?|도|야(?:지|죠|만|요)?|라(?:고|도)?|서야|주(?:다|고|는|면|세요|요)|보(?:다|고|는|면|세요|자|니))?/u.source;
const pastEndings = /(?:다(?:가|고|면|는|며|니까|는지)?|어(?:요|서(?:는|도)?|도|야(?:지|죠|만)?)?|고(?:는|도)?|지만|지(?:요|만|도)?|죠|네(?:요)?|나(?:요)?|는데|으?니(?:까)?|으?면(?:서)?|을(?:까(?:요)?|지|걸|텐데|지라도)?|던(?:데|가)?|습니다|습니까|겠(?:다|어(?:요)?|네(?:요)?)|더라(?:고(?:요)?|도)?)/u.source;
const nounEndings = /(?:은|는|이|가|을|를|도|만|까지|부터)?/u.source;
const futureEndings = /(?:까(?:요)?|래(?:요)?|게(?:요)?|지|수|걸(?:요)?|텐데|뿐|거(?:야|예요|고|라서))?/u.source;
const likelyNominals = new Set(['가나다', '바다', '마다', '사이다', '소다', '캐나다', '우간다', '판다', '파파야다']);
const irregularStem = new Map([
    ['듣','들'], ['걷','걸'], ['묻','물'], ['싣','실'], ['깨닫','깨달'],
    ['짓','지'], ['낫','나'], ['붓','부'], ['잇','이'],
    ['돕','도우'], ['곱','고우'], ['덥','더우'], ['춥','추우'], ['어렵','어려우'],
    ['쉽','쉬우'], ['아름답','아름다우'], ['귀엽','귀여우'], ['고맙','고마우'],
    ['무섭','무서우'], ['눕','누우'], ['줍','주우'], ['가깝','가까우'], ['즐겁','즐거우']
]);
const specialConnections = new Map([
    ['돕',['도와']], ['곱',['고와']], ['짓',['지어']], ['낫',['나아']], ['붓',['부어']], ['잇',['이어']],
    ['그렇',['그래']], ['이렇',['이래']], ['저렇',['저래']], ['어떻',['어때']], ['빨갛',['빨개']],
    ['푸르',['푸르러']], ['이르',['이르러','일러']], ['모르',['몰라']], ['부르',['불러']],
    ['다르',['달라']], ['고르',['골라']], ['빠르',['빨라']], ['오르',['올라']], ['흐르',['흘러']]
]);

function lastSyllable(word) {
    const code = word.charCodeAt(word.length - 1) - 0xac00;
    return {head: word.slice(0, -1), onset: Math.floor(code / 588), vowel: Math.floor(code / 28) % 21, coda: code % 28};
}
function syllable({head, onset, vowel, coda}) {
    return head + String.fromCharCode(0xac00 + onset * 588 + vowel * 28 + coda);
}
function withCoda(word, coda) {
    const last = lastSyllable(word);
    return syllable({...last, coda});
}

function connectedForms(stem) {
    const {head, onset, vowel, coda} = lastSyllable(stem);
    if (specialConnections.has(stem)) return specialConnections.get(stem);
    if (stem.endsWith('하')) return [head + '해', head + '하여'];
    const vowelEnding = vowel === 0 || vowel === 8 ? '아' : '어';
    if (coda) return [stem + vowelEnding];
    if ([0, 1, 4, 5, 6].includes(vowel)) return [stem];
    if (vowel === 18) {
        const previous = head && lastSyllable(head).vowel;
        return [syllable({head, onset, vowel: previous === 0 || previous === 8 ? 0 : 4, coda: 0})];
    }
    const contracted = {8: 9, 11: 10, 13: 14, 20: 6}[vowel];
    return contracted === undefined ? [stem + vowelEnding] :
        [syllable({head, onset, vowel: contracted, coda: 0}), stem + vowelEnding];
}

function predicatePattern(term) {
    const match = /^(?:(.*\S)\s+)?([가-힣]+)다$/u.exec(term);
    if (!match || likelyNominals.has(match[2] + '다')) return null;
    const [, prefix, stem] = match;
    const changedStem = irregularStem.get(stem) || stem;
    const last = lastSyllable(changedStem);
    const honorific = last.coda === 8 && changedStem === stem ? withCoda(changedStem, 0) + '시'
        : changedStem + (last.coda ? '으시' : '시');
    const stems = [...new Set([stem, changedStem, honorific])];
    const connected = [...new Set(stems.flatMap(connectedForms))];
    const patterns = [
        ...stems.flatMap(form => {
            const coda = lastSyllable(form).coda;
            const open = coda === 8 ? withCoda(form, 0) : form;
            const nForm = coda && coda !== 8 ? form + '은' : withCoda(form, 4);
            const lForm = coda === 8 ? form : coda ? form + '을' : withCoda(form, 8);
            const mForm = coda ? form + '음' : withCoda(form, 16);
            return [
                form + bareEndings, form + '겠' + pastEndings,
                nForm + '(?:다|데|지|다고|다며|답니다|줄)?',
                lForm + futureEndings, mForm + nounEndings,
                ...(coda === 0 || coda === 8 ? [withCoda(open, 17) + '(?:니다|니까)', open + '는(?:데|지)?'] : [])
            ];
        }),
        ...connected.flatMap(form => [form + connectedEndings, withCoda(form, 20) + pastEndings])
    ];
    const escapedPrefix = prefix?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    return new RegExp('(?<![가-힣])' + (escapedPrefix ? escapedPrefix + '\\s+' : '')
        + '(?:' + patterns.map(pattern => '(?:' + pattern + ')').join('|') + ')(?![가-힣])', 'u');
}


return predicatePattern;
})();

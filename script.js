const inputValue = document.getElementById('inputValue');
const body = document.querySelector('body');
const generateBtn = document.getElementById('generateBtn');
const formulaText = document.getElementById('formulaText');
const resultText = document.getElementById('resultText');
const difficultySelect = document.getElementById('difficultySelect');
const styleSelect = document.getElementById('styleSelect');
const useAdd = document.getElementById('useAdd');
const useSub = document.getElementById('useSub');
const useMul = document.getElementById('useMul');
const useDiv = document.getElementById('useDiv');
const usePow = document.getElementById('usePow');
const useAbs = document.getElementById('useAbs');
const useSqrt = document.getElementById('useSqrt');
const useMax = document.getElementById('useMax');
const useMin = document.getElementById('useMin');
const useRound = document.getElementById('useRound');
const useFloor = document.getElementById('useFloor');
const useLog = document.getElementById('useLog');
const useExp = document.getElementById('useExp');
const useSin = document.getElementById('useSin');
const useCos = document.getElementById('useCos');
const useTan = document.getElementById('useTan');
const useNPr = document.getElementById('useNPr');
const useNCr = document.getElementById('useNCr');
const useMean = document.getElementById('useMean');
const useStdev = document.getElementById('useStdev');
const useStdevp = document.getElementById('useStdevp');
const useFunctionsMaster = document.getElementById('useFunctionsMaster');
const regenerateBtn = document.getElementById('regenerateBtn');
const numberListInput = document.getElementById('numberListInput');
const randomNumberBtn = document.getElementById('randomNumberBtn');
const applyNumberBtn = document.getElementById('applyNumberBtn');

function randBool(prob = 0.7) {
    return Math.random() < prob;
}

function parseNumberList(text) {
    return text
        .split(',')
        .map((v) => Number(v.trim()))
        .filter((v) => Number.isFinite(v));
}

function randomFromList(list) {
    if (list.length === 0) return 0;
    return list[Math.floor(Math.random() * list.length)];
}

function randomFunctionValue(n, allowed = ['abs', 'sqrt', 'max', 'min', 'round', 'floor', 'log', 'exp', 'sin', 'cos', 'tan', 'nPr', 'nCr', 'mean', 'stdev', 'stdevp']) {
    const funcPool = [
        allowed.includes('abs') ? `Math.abs(${n})` : null,
        allowed.includes('sqrt') ? `Math.sqrt(${n} * ${n})` : null,
        allowed.includes('max') ? `Math.max(${n}, 1)` : null,
        allowed.includes('min') ? `Math.min(${n}, 0)` : null,
        allowed.includes('round') ? `Math.round(${n} / 2)` : null,
        allowed.includes('floor') ? `Math.floor(${n} / 2)` : null,
        allowed.includes('log') ? `Math.log(${n} + 2)` : null,
        allowed.includes('exp') ? `Math.exp(${n} / 10)` : null,
        allowed.includes('sin') ? `Math.sin(${n})` : null,
        allowed.includes('cos') ? `Math.cos(${n})` : null,
        allowed.includes('tan') ? `Math.tan(${n})` : null,
        allowed.includes('nPr') ? `nPr(${n}, 1)` : null,
        allowed.includes('nCr') ? `nCr(${n}, 1)` : null,
        allowed.includes('mean') ? `mean(${n}, ${n}, ${n})` : null,
        allowed.includes('stdev') ? `stdev(${n}, ${n}+1, ${n}+2)` : null,
        allowed.includes('stdevp') ? `stdevp(${n}, ${n}+1, ${n}+2)` : null,
    ].filter(Boolean);

    const basic = [`(${n} + 1)`, `(${n} - 1)`, `(${n} / 2)`, `(${n} * 2)`].filter(Boolean);
    const seed = funcPool.length > 0 ? funcPool : basic;

    return seed[Math.floor(Math.random() * seed.length)];
}

function buildCombinedFunction(n, allowed, operators = []) {
    const pool = [
        allowed.includes('abs') ? `Math.abs(${n})` : null,
        allowed.includes('sqrt') ? `Math.sqrt(${n} * ${n})` : null,
        allowed.includes('max') ? `Math.max(${n}, 1)` : null,
        allowed.includes('min') ? `Math.min(${n}, 0)` : null,
        allowed.includes('round') ? `Math.round(${n} / 2)` : null,
        allowed.includes('floor') ? `Math.floor(${n} / 2)` : null,
        allowed.includes('log') ? `Math.log(${n} + 2)` : null,
        allowed.includes('exp') ? `Math.exp(${n} / 10)` : null,
        allowed.includes('sin') ? `Math.sin(${n})` : null,
        allowed.includes('cos') ? `Math.cos(${n})` : null,
        allowed.includes('tan') ? `Math.tan(${n})` : null,
        allowed.includes('nPr') ? `nPr(${n}, 1)` : null,
        allowed.includes('nCr') ? `nCr(${n}, 1)` : null,
        allowed.includes('mean') ? `mean(${n}, ${n}, ${n})` : null,
        allowed.includes('stdev') ? `stdev(${n}, ${n}+1, ${n}+2)` : null,
        allowed.includes('stdevp') ? `stdevp(${n}, ${n}+1, ${n}+2)` : null,
    ].filter(Boolean);

    if (pool.length === 0) return '0';

    const parts = [];
    const first = pool[Math.floor(Math.random() * pool.length)];
    const second = pool[Math.floor(Math.random() * pool.length)] || first;
    const third = pool[Math.floor(Math.random() * pool.length)] || first;
    const fourth = pool[Math.floor(Math.random() * pool.length)] || second;
    const enabledOperators = operators.filter(Boolean);
    const joinOperator = enabledOperators.length > 0
        ? enabledOperators[Math.floor(Math.random() * enabledOperators.length)]
        : '+';

    const neutralTerm = (term) => {
        if (enabledOperators.includes('+')) return `(${term} + 1) - ${term}`;
        if (enabledOperators.includes('*')) return `((${term} * 2) / 2)`;
        if (enabledOperators.includes('/')) return `((${term} + 1) - 1)`;
        if (enabledOperators.includes('^')) return `((${term})^1)`;
        if (enabledOperators.includes('-')) return `(${term} + 1) - 1`;
        return `((${term} + 1) - 1)`;
    };

    parts.push(neutralTerm(first));
    parts.push(neutralTerm(second));
    parts.push(neutralTerm(third));
    parts.push(neutralTerm(fourth));

    return parts.join(` ${joinOperator} `);
}

function toJsExpression(text) {
    return text
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/\^/g, '**');
}

// Math helpers
const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));
const nPr = (n, r) => (n < r || r < 0 ? 0 : factorial(Math.floor(n)) / factorial(Math.floor(n - r)));
const nCr = (n, r) => (n < r || r < 0 ? 0 : factorial(Math.floor(n)) / (factorial(Math.floor(r)) * factorial(Math.floor(n - r))));
const mean = (...args) => args.reduce((a, b) => a + b, 0) / args.length;
const stdevp = (...args) => {
    const m = mean(...args);
    return Math.sqrt(args.reduce((a, b) => a + Math.pow(b - m, 2), 0) / args.length);
};
const stdev = (...args) => {
    if (args.length <= 1) return 0;
    const m = mean(...args);
    return Math.sqrt(args.reduce((a, b) => a + Math.pow(b - m, 2), 0) / (args.length - 1));
};

function evaluateFormula(expr, n) {
    const fn = new Function('n', 'nPr', 'nCr', 'mean', 'stdev', 'stdevp', `return ${expr};`);
    return fn(n, nPr, nCr, mean, stdev, stdevp);
}

function getOperatorList() {
    return [
        useAdd.checked ? '+' : null,
        useSub.checked ? '-' : null,
        useMul.checked ? '*' : null,
        useDiv.checked ? '/' : null,
        usePow.checked ? '^' : null,
    ].filter(Boolean);
}

function getFunctionList() {
    if (!useFunctionsMaster.checked) return [];

    return [
        useAbs.checked ? 'abs' : null,
        useSqrt.checked ? 'sqrt' : null,
        useMax.checked ? 'max' : null,
        useMin.checked ? 'min' : null,
        useRound.checked ? 'round' : null,
        useFloor.checked ? 'floor' : null,
        useLog.checked ? 'log' : null,
        useExp.checked ? 'exp' : null,
        useSin.checked ? 'sin' : null,
        useCos.checked ? 'cos' : null,
        useTan.checked ? 'tan' : null,
        useNPr.checked ? 'nPr' : null,
        useNCr.checked ? 'nCr' : null,
        useMean.checked ? 'mean' : null,
        useStdev.checked ? 'stdev' : null,
        useStdevp.checked ? 'stdevp' : null,
    ].filter(Boolean);
}

function generateFormula(n) {
    const safeN = Number(n);

    if (!Number.isFinite(safeN)) {
        return {
            formula: '数字を正しく入力してください。',
            result: '計算できません',
        };
    }

    const operators = getOperatorList();
    const functions = getFunctionList();
    const difficulty = difficultySelect.value;
    const style = styleSelect.value;
    const candidateNumbers = parseNumberList(numberListInput.value || `${safeN}`);
    const visualSeed = candidateNumbers.length > 0 ? randomFromList(candidateNumbers) : safeN;

    document.body.classList.toggle('theme-glow', style === 'glow');

    const useComplex = difficulty === 'hard' ? 0.55 : difficulty === 'easy' ? 0.35 : 0.45;

    const exprParts = [randomFunctionValue(safeN, functions)];
    const joinOperator = operators.length > 0 ? operators[Math.floor(Math.random() * operators.length)] : '';

    if (functions.length > 0) {
        const combo = buildCombinedFunction(safeN, functions, operators);
        exprParts.push(`(${combo})`);
    }

    if (operators.includes('+') && randBool(useComplex)) {
        exprParts.push(`((${visualSeed} + 1) - (${visualSeed} + 1))`);
    }
    if (operators.includes('-') && randBool(useComplex)) {
        exprParts.push(`((${visualSeed} - 1) - (${visualSeed} - 1))`);
    }
    if (operators.includes('*') && randBool(useComplex)) {
        exprParts.push(`((${visualSeed} * 2) - (${visualSeed} * 2))`);
    }
    if (operators.includes('/') && randBool(useComplex)) {
        exprParts.push(`(((${visualSeed} / 2) - (${visualSeed} / 2)) + 1)`);
    }
    if (operators.includes('^') && randBool(useComplex)) {
        exprParts.push(`((${visualSeed}^2) - (${visualSeed}^2))`);
    }

    const expr = exprParts.length > 1 && joinOperator
        ? exprParts.join(` ${joinOperator} `)
        : exprParts[0];

    const jsExpr = toJsExpression(expr);

    let result;

    try {
        result = evaluateFormula(jsExpr, safeN);
    } catch (e) {
        return {
            formula: expr.replace(/\s+/g, ' ').trim(),
            result: '計算エラー',
            retry: true,
        };
    }
    // Infinity, -Infinity, NaN を検出
    if (!Number.isFinite(result) || Number.isNaN(result)) {
        showToast(
            '計算ができないかミスです。もう1度生成します。\nresult: ' + result,
            'error'
        );

        return {
            formula: expr.replace(/\s+/g, ' ').trim(),
            result: '計算エラー',
            retry: true,
        };
    }

    // 入力値と違う結果になった場合はリトライ
    if (Number(result.toFixed(6)) !== Number(safeN.toFixed(6))) {
        return {
            formula: expr.replace(/\s+/g, ' ').trim(),
            result: '入力値と違う結果\nresult: ' + result,
            retry: true,
        };
    };

    return {
        formula: expr.replace(/\s+/g, ' ').trim(),
        result: Number(result.toFixed(6)),
        retry: false,
    };
};
function applyTheme() {
    const isGlow = styleSelect.value === 'glow';
    document.body.classList.toggle('theme-glow', isGlow);
    formulaText.classList.toggle('formula-glow', isGlow);
    resultText.classList.toggle('result-glow', isGlow);
}

function showToast(message, type = 'info') {
    if (typeof toastr !== 'undefined') {
        toastr.options = { closeButton: true, progressBar: true, timeOut: 2200, positionClass: 'toast-top-right' };
        if (type === 'success') toastr.success(message);
        else if (type === 'error') toastr.error(message);
        else toastr.info(message);
        return;
    }

    if (typeof Swal !== 'undefined') {
        Swal.fire({ icon: type, title: message, timer: 1800, showConfirmButton: false });
        return;
    }

    console.log(message);
}

function updateFormula() {
    applyTheme();
    const { formula, result, retry } = generateFormula(inputValue.value);
    if (retry) {
        updateFormula();
        return;
    }
    /*if (retry) {
        Swal.fire({
            icon: 'error',
            title: '計算エラー',
            text: 'もう1度行いますか？',
            showCancelButton: true,
            confirmButtonText: 'はい',
            cancelButtonText: 'いいえ',
        }).then((res) => {
            if (res.isConfirmed) {
                updateFormula();
            }
        });
        return;
    }*/
    formulaText.textContent = formula.replace(/Math\./g, ' ').trim();
    resultText.textContent = `結果: ${result}`;

    if (Number.isFinite(result)) {
        showToast('数式を生成しました', 'success');
    } else {
        showToast('数字を確認してください', 'error');
    }
}

useFunctionsMaster.addEventListener('change', () => {
    const enabled = useFunctionsMaster.checked;
    [
        useAbs, useSqrt, useMax, useMin, useRound, useFloor, useLog, useExp,
        useSin, useCos, useTan, useNPr, useNCr, useMean, useStdev, useStdevp
    ].forEach((box) => {
        box.disabled = !enabled;
    });
});

function applyNumberList() {
    const values = parseNumberList(numberListInput.value);
    if (values.length === 0) {
        inputValue.value = '';
        showToast('数字候補を入力してください', 'error');
        return;
    }
    inputValue.value = String(values[0]);
    showToast('候補の先頭を反映しました', 'success');
    updateFormula();
}

function randomizeNumberList() {
    if (typeof Swal === 'undefined') {
        showToast('ランダム生成には SweetAlert2 が必要です', 'error');
        return;
    }

    Swal.fire({
        title: 'ランダム数字を作る',
        html: '<input id="swal-min" class="swal2-input" placeholder="最小値 既定値: 1" /> <input id="swal-max" class="swal2-input" placeholder="最大値 既定値: 9" /> <input id="swal-count" class="swal2-input" placeholder="個数 既定値: 5" />',
        focusConfirm: false,
        preConfirm: () => {
            const min = Number(document.getElementById('swal-min').value) || 1;
            const max = Number(document.getElementById('swal-max').value) || 9;
            const count = Number(document.getElementById('swal-count').value) || 5;
            return { min, max, count };
        }
    }).then((result) => {
        if (!result.isConfirmed) return;
        const min = Number.isFinite(result.value.min) ? result.value.min : 1;
        const max = Number.isFinite(result.value.max) ? result.value.max : 9;
        const count = Number.isFinite(result.value.count) ? result.value.count : 5;
        const start = Math.min(min, max);
        const end = Math.max(min, max);

        const values = Array.from(
            { length: Math.max(1, count) },
            () => Math.floor(Math.random() * (end - start + 1)) + start
        );
        numberListInput.value = values.join(', ');
        showToast('ランダム数字を生成しました', 'success');
        updateFormula();
    });
}

randomNumberBtn.addEventListener('click', randomizeNumberList);
applyNumberBtn.addEventListener('click', applyNumberList);

styleSelect.addEventListener('change', () => {
    applyTheme();
    updateFormula();
});
generateBtn.addEventListener('click', updateFormula);
regenerateBtn.addEventListener('click', updateFormula);
inputValue.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        updateFormula();
    }
});

numberListInput.addEventListener('input', (e) => {
    numberListInput.value = numberListInput.value.replace(/ /g, ',');
});

window.addEventListener('load', () => {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            icon: 'info',
            title: '注意事項',
            html:
                '<div class="warning"><strong>' +
                '重要なお知らせ<br>' +
                'エラーが起きやすいです<br>' +
                '何も出なくなったらページを開き直してください<br>' +
                '</strong></div><br>' +
                '生成される数式は入力値と一致するように調整されます。<br><br>' +
                '例: 入力値が 5 の場合、結果も 5 になります。<br><br>' +
                '使用しているモジュールは SweetAlert2 / Toastr / jQuery です。<br><br>' +
                'Source: https://cdn.jsdelivr.net/npm/sweetalert2<br><br>' +
                'Source: https://cdn.jsdelivr.net/npm/jquery<br><br>' +
                'Source: https://cdn.jsdelivr.net/gh/CodeSeven/toastr@master/build/toastr.min.js',
            confirmButtonText: '了解',
            allowOutsideClick: false,
        }).then((result) => {
            body.style.overflowY = 'auto';
            updateFormula();
            window.scroll({
                top: 0
            });
        });
    } else {
        showToast('注意事項: 生成される数式は入力値と一致するように調整されます。', 'info').then(() => {
            body.style.overflowY = 'auto';
            updateFormula();
            window.scroll({
                top: 0
            });
        });
    }
});

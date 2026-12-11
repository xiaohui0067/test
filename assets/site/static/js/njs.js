// 挑码助手、返回官网。改地址只改这里。先隐藏时把 HISTORY_SHOW_JUMP_LINKS 改为 false。
var HISTORY_SHOW_JUMP_LINKS = false;
var HISTORY_LINK_ASSISTANT = '/Assistant/0149kj.app';
var HISTORY_LINK_HOME = 'https://0149-wang-1.app:2026/0149.app#0149';

function toggleCgiFootMore() {
    var menuDialog = document.querySelector(".menuDialog");
    if (menuDialog) {
        menuDialog.style.display = menuDialog.style.display === 'none' ? '' : 'none';
    }
}

function historyBack() {
    var ref = document.referrer;
    if (ref.length > 0) {
        window.history.back(-1);
    } else {
        window.location.href = "/"
    }
}

var HISTORY_ZODIAC_OPTIONS = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
var HISTORY_POULTRY = { '牛': 1, '马': 1, '羊': 1, '鸡': 1, '狗': 1, '猪': 1 };
var HISTORY_WAVE_NUMBERS = {
    red: [1, 2, 7, 8, 12, 13, 18, 19, 23, 24, 29, 30, 34, 35, 40, 45, 46],
    blue: [3, 4, 9, 10, 14, 15, 20, 25, 26, 31, 36, 37, 41, 42, 47, 48],
    green: [5, 6, 11, 16, 17, 21, 22, 27, 28, 32, 33, 38, 39, 43, 44, 49]
};

function historyChip(kind, value, label) {
    return '<li><div data-kind="' + kind + '" data-value="' + value + '" class="position_superior choose_filter">' + label + '</div></li>';
}

function historyGrid(cols, itemsHtml) {
    return '<ul class="choice-input filter-grid filter-grid--' + cols + ' clearfix">' + itemsHtml + '</ul>';
}

function historyLine(title, cols, itemsHtml) {
    return '<dl class="filter-line clearfix"><h3>' + title + '</h3>' + historyGrid(cols, itemsHtml) + '</dl>';
}

function codeFilterRow() {
    return '<dl class="code-row clearfix"><h3>码数</h3><ul class="choice-input clearfix">'
        + '<li class="code-input"><input type="text" id="codeInput" placeholder="如 31,46,04" autocomplete="off"></li>'
        + '</ul></dl>';
}

function buildModernFilterHtml() {
    var i;
    var pos = '';
    var labels = ['平一', '平二', '平三', '平四', '平五', '平六', '特码'];
    for (i = 0; i < labels.length; i++) pos += historyChip('position', String(i), labels[i]);

    var zodiacTop = '';
    for (i = 0; i < 6; i++) zodiacTop += historyChip('zodiac', HISTORY_ZODIAC_OPTIONS[i], HISTORY_ZODIAC_OPTIONS[i]);
    zodiacTop += historyChip('animal', 'poultry', '家禽');

    var zodiacBottom = '';
    for (i = 6; i < 12; i++) zodiacBottom += historyChip('zodiac', HISTORY_ZODIAC_OPTIONS[i], HISTORY_ZODIAC_OPTIONS[i]);
    zodiacBottom += historyChip('animal', 'beast', '野兽');

    var attrs = historyChip('wave', 'red', '红波')
        + historyChip('wave', 'blue', '蓝波')
        + historyChip('wave', 'green', '绿波')
        + historyChip('oddEven', 'odd', '单数')
        + historyChip('oddEven', 'even', '双数')
        + historyChip('bigSmall', 'big', '大数')
        + historyChip('bigSmall', 'small', '小数');

    var tails = '';
    for (i = 0; i < 10; i++) tails += historyChip('tail', String(i), i + '尾');
    var heads = '';
    for (i = 0; i < 5; i++) heads += historyChip('head', String(i), i + '头');

    return ''
        + historyLine('位置', 7, pos)
        + '<dl class="filter-line sx clearfix"><h3>生肖</h3>' + historyGrid(7, zodiacTop) + historyGrid(7, zodiacBottom) + '</dl>'
        + historyLine('属性', 7, attrs)
        + historyLine('尾数', 7, tails)
        + historyLine('头数', 7, heads);
}

function ensureJumpLinks() {
    if (!HISTORY_SHOW_JUMP_LINKS) return;
    var list = document.querySelector('.choice dl.sort ul');
    if (!list || list.querySelector('.history-jump')) return;
    list.insertAdjacentHTML('beforeend',
        '<li class="history-jump-break"></li>'
        + '<li class="history-jump-item"><a class="history-jump" target="_blank" rel="noopener noreferrer" href="' + HISTORY_LINK_ASSISTANT + '">挑码助手</a></li>'
        + '<li class="history-jump-item"><a class="history-jump" target="_blank" rel="noopener noreferrer" href="' + HISTORY_LINK_HOME + '">返回官网</a></li>'
    );
}

function relaxNarrowLayout() {
    var links = document.querySelectorAll('.choice dl.sort a');
    for (var i = 0; i < links.length; i++) {
        links[i].style.width = '';
    }
}

function ensureModernFilters() {
    var choice = document.querySelector('.choice');
    if (!choice || choice.querySelector('.filter-grid')) return;

    var dls = choice.querySelectorAll('dl');
    for (var i = 0; i < dls.length; i++) {
        var dl = dls[i];
        if (dl.classList.contains('sort') || dl.classList.contains('code-row')) continue;
        if (dl.classList.contains('sx') || dl.querySelector('.choose_superior, .choose_tail, .choose_head, .reduction')) {
            dl.parentNode.removeChild(dl);
        }
    }

    var sort = choice.querySelector('dl.sort');
    if (sort && !sort.querySelector('.reset-all-filters')) {
        sort.insertAdjacentHTML('beforeend', '<button type="button" class="reset-all-filters" id="resetAllFilters">还原筛选</button>');
    }

    var years = choice.querySelector('ul.kjnf');
    var html = buildModernFilterHtml();
    if (years) years.insertAdjacentHTML('beforebegin', html);
    else choice.insertAdjacentHTML('beforeend', html);

    if (!document.getElementById('codeInput')) {
        var codeHtml = codeFilterRow();
        years = choice.querySelector('ul.kjnf');
        if (years) years.insertAdjacentHTML('beforebegin', codeHtml);
        else choice.insertAdjacentHTML('beforeend', codeHtml);
    }
}

var theBall = function () {
    ensureJumpLinks();
    ensureModernFilters();
    relaxNarrowLayout();
    window.addEventListener('resize', relaxNarrowLayout);

    function ballNumber(ball) {
        var span = ball.querySelector('span');
        return span ? (span.textContent || '').trim() : '';
    }

    function listed(list, value) {
        for (var i = 0; i < list.length; i++) {
            if (list[i] === value) return true;
        }
        return false;
    }

    function readCodes() {
        var input = document.getElementById('codeInput');
        var codes = [];
        if (!input) return codes;
        String(input.value || '').split(/[,，\s]+/).forEach(function(part) {
            var num = parseInt(part, 10);
            if (!isNaN(num)) codes.push(num);
        });
        return codes;
    }

    function waveOf(num, span) {
        if (span) {
            if (span.classList.contains('red')) return 'red';
            if (span.classList.contains('blue')) return 'blue';
            if (span.classList.contains('green')) return 'green';
        }
        var value = parseInt(num, 10);
        if (listed(HISTORY_WAVE_NUMBERS.red, value)) return 'red';
        if (listed(HISTORY_WAVE_NUMBERS.blue, value)) return 'blue';
        if (listed(HISTORY_WAVE_NUMBERS.green, value)) return 'green';
        return '';
    }

    function emptyFilters(filters) {
        return !filters.positions.length
            && !filters.zodiacs.length
            && !filters.waves.length
            && !filters.oddEven.length
            && !filters.bigSmall.length
            && !filters.animals.length
            && !filters.tails.length
            && !filters.heads.length
            && !filters.codes.length;
    }

    function theBallOp(filters) {
        var balls = document.querySelectorAll('.ball');
        var none = emptyFilters(filters);
        balls.forEach(function(ball) {
            ball.classList.remove('opacityOne');
            if (none) return;

            var matched = true;
            var numText = ballNumber(ball);
            var value = parseInt(numText, 10);
            var zodiac = ball.getAttribute('data-name') || '';
            var span = ball.querySelector('span');

            if (filters.positions.length && !listed(filters.positions, ball.getAttribute('data-index'))) matched = false;
            if (matched && filters.zodiacs.length && !listed(filters.zodiacs, zodiac)) matched = false;
            if (matched && filters.waves.length && !listed(filters.waves, waveOf(numText, span))) matched = false;
            if (matched && filters.oddEven.length) {
                var oddEven = (value % 2 === 1) ? 'odd' : 'even';
                if (!listed(filters.oddEven, oddEven)) matched = false;
            }
            if (matched && filters.bigSmall.length) {
                var bigSmall = value >= 25 ? 'big' : 'small';
                if (!listed(filters.bigSmall, bigSmall)) matched = false;
            }
            if (matched && filters.animals.length) {
                var animal = HISTORY_POULTRY[zodiac] ? 'poultry' : 'beast';
                if (!listed(filters.animals, animal)) matched = false;
            }
            if (matched && filters.tails.length) {
                var tail = numText ? numText.charAt(numText.length - 1) : '';
                if (!listed(filters.tails, tail)) matched = false;
            }
            if (matched && filters.heads.length) {
                var head = '';
                if (numText.length >= 2) head = numText.charAt(0);
                else if (numText.length === 1) head = '0';
                if (!listed(filters.heads, head)) matched = false;
            }
            if (matched && filters.codes.length && !listed(filters.codes, value)) matched = false;

            if (!matched) ball.classList.add('opacityOne');
        });
    }

    function collectByKind(kind) {
        var values = [];
        document.querySelectorAll('.choose_filter.active[data-kind="' + kind + '"]').forEach(function(el) {
            values.push(el.getAttribute('data-value'));
        });
        return values;
    }

    function syncResetButton(filters) {
        var btn = document.getElementById('resetAllFilters');
        if (!btn) return;
        if (emptyFilters(filters)) btn.classList.remove('active');
        else btn.classList.add('active');
    }

    function updateSelectedOptions() {
        var filters = {
            positions: collectByKind('position'),
            zodiacs: collectByKind('zodiac'),
            waves: collectByKind('wave'),
            oddEven: collectByKind('oddEven'),
            bigSmall: collectByKind('bigSmall'),
            animals: collectByKind('animal'),
            tails: collectByKind('tail'),
            heads: collectByKind('head'),
            codes: readCodes()
        };
        syncResetButton(filters);
        theBallOp(filters);
    }

    document.addEventListener('click', function(e) {
        if (e.target && e.target.classList && e.target.classList.contains('choose_filter')) {
            e.target.classList.toggle('active');
            updateSelectedOptions();
        }
    });

    var resetBtn = document.getElementById('resetAllFilters');
    if (resetBtn) {
        resetBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            document.querySelectorAll('.choose_filter.active').forEach(function(el) {
                el.classList.remove('active');
            });
            var input = document.getElementById('codeInput');
            if (input) input.value = '';
            updateSelectedOptions();
        });
    }

    var codeInput = document.getElementById('codeInput');
    if (codeInput) {
        codeInput.addEventListener('input', function() {
            updateSelectedOptions();
        });
    }

    updateSelectedOptions();
}

// 动态加载脚本
document.addEventListener('DOMContentLoaded', function() {
    var scripts = document.querySelectorAll('script[data-url]');
    scripts.forEach(function(script) {
        var url = script.getAttribute('data-url');
        script.src = url;
    });
});

// 设置全局变量
window.getType = "am";

// 初始化theBall
document.addEventListener('DOMContentLoaded', function() {
    theBall();
});


// 判断当前页面是否在 iframe 内
const inIframe = window.self !== window.top;

// 首次 DOM 加载后上报高度
document.addEventListener("DOMContentLoaded", function () {
    if (inIframe) {
        reportHeight();
    }
});

// 窗口尺寸变化时上报（如字体变化、布局变化等）
window.addEventListener("resize", function () {
    if (inIframe) {
        reportHeight();
    }
});

// 主动向父页面报告高度
function reportHeight() {
    let height = document.body.scrollHeight;
    if(!height){
        height = document.documentElement.scrollHeight;
    }
    window.parent.postMessage(
        { type: "setHeight", height },
        "*" // 如需安全限制可替换为父页面域名
    );
}



//========more
// 在页面底部添加以下代码
(function() {
    // 使用一个标记来跟踪对话框状态
    var dialogVisible = false;
    
    // 初始化：确保对话框隐藏
    function init() {
        var dialog = document.querySelector('.yearDialog');
        if (dialog) {
            dialog.style.display = 'none';
            dialogVisible = false;
        }
    }
    
    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // 点击事件处理
    document.addEventListener('click', function(e) {
        // 如果点击了更多按钮
        var moreBtn = e.target.closest ? e.target.closest('.yearMore') : null;
        if (moreBtn) {
            var dialog = document.querySelector('.yearDialog');
            if (dialog) {
                e.preventDefault();
                
                // 切换显示状态
                if (!dialogVisible) {
                    dialog.style.display = 'block';
                    dialogVisible = true;
                } else {
                    dialog.style.display = 'none';
                    dialogVisible = false;
                }
                
                // 阻止事件冒泡，避免影响其他地方
                e.stopPropagation();
                return false;
            }
        }
        
        // 如果点击了其他地方且对话框是显示的
        if (dialogVisible) {
            var dialog = document.querySelector('.yearDialog');
            var moreBtn = document.querySelector('.yearMore');
            
            // 检查点击是否在对话框或更多按钮之外
            if (dialog &&
                !dialog.contains(e.target) &&
                moreBtn && !moreBtn.contains(e.target) &&
                e.target !== moreBtn) {
                dialog.style.display = 'none';
                dialogVisible = false;
            }
        }
    });
})();
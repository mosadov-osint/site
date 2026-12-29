/* site.js — данные, навигация, чек-листы, смета, матрица кубов,
   ЕДИНЫЕ ФОНЫ РАЗДЕЛОВ и ОБЪЁМНАЯ БИРКА СКИДОК (одна модель на все страницы,
   вся геометрия считается из констант, поэтому детали не съезжают).
   Срок скидок: 10.01.2027. Фоны: webp → jpg → png. */
(function(){
  'use strict';
  var MOS = window.MOS = {};
  MOS.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  MOS.SALE_END = new Date(2027, 0, 10, 23, 59, 59);
  MOS.SALE_LABEL = '10.01.2027';

  MOS.esc = function(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  };
  MOS.money = function(n){ return '$' + n; };

  MOS.copy = function(text){
    if (navigator.clipboard && window.isSecureContext){
      return navigator.clipboard.writeText(text).then(function(){ return true; }, function(){ return legacy(text); });
    }
    return Promise.resolve(legacy(text));
    function legacy(t){
      var ta = document.createElement('textarea');
      ta.value = t; ta.setAttribute('readonly','');
      ta.style.position = 'fixed'; ta.style.top = '-9999px';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, 99999);
      var ok = false; try { ok = document.execCommand('copy'); } catch(e){}
      document.body.removeChild(ta); return ok;
    }
  };

  /* ===== Данные ===== */
  MOS.DEPTS = [
    {key:'all', code:'00', title:'Все отделы'},
    {key:'inv', code:'01', title:'Расследования'},
    {key:'ver', code:'02', title:'Верификация'},
    {key:'aud', code:'03', title:'Аудит и защита'},
    {key:'tg',  code:'04', title:'Telegram'},
    {key:'med', code:'05', title:'СМИ и юристам'},
    {key:'men', code:'06', title:'Наставничество'}
  ];
  MOS.SERVICES = [
    {id:0, d:'inv', n:'Досье на человека', s:'Аккаунты, связи, места, факты с доказательствами', t:'3–7 дней', p:59, o:79, inc:['Граф аккаунтов и связей','Хронология упоминаний','PDF с источниками и уверенностью']},
    {id:1, d:'inv', n:'Due Diligence контрагента', s:'Владельцы, суды, долги, репутация перед сделкой', t:'3–7 дней', p:75, o:99, inc:['Бенефициары и номиналы','Суды и исполнительные производства','Вердикт по сделке с рисками']},
    {id:2, d:'inv', n:'Проверка компании', s:'Связи, суды, признаки скама', t:'3–7 дней', p:52, o:69, inc:['Реестры и учредители','Связанные юрлица','Флаги и вердикт']},
    {id:3, d:'inv', n:'Проверка продавца или магазина', s:'Вердикт «можно ли платить» до оплаты', t:'1–2 дня', p:15, o:19, inc:['Возраст домена и отзывы','Скам-базы и жалобы','Короткий вердикт с источниками']},
    {id:4, d:'inv', n:'Сбор данных о мошеннике', s:'Связанные профили и материал для заявления', t:'3–7 дней', p:45, o:59, inc:['Связанные аккаунты и номера','Хронология обмана','Пакет для заявления']},
    {id:5, d:'inv', n:'Поиск удалённого контента', s:'Архивы, кэши, скриншоты удалённых постов', t:'1–2 дня', p:22, o:29, inc:['Архивы и кэши','Даты фиксации','Ссылки на копии']},
    {id:6, d:'inv', n:'Блокчейн-разведка', s:'Цепочки транзакций, точки вывода, владелец', t:'3–7 дней', p:75, o:99, inc:['Граф транзакций','Миксеры и обменники','Точки вывода с KYC']},
    {id:7, d:'inv', n:'Экспресс-проверка кошелька', s:'Флаги: миксеры, санкции, скам-базы', t:'1–2 дня', p:15, o:19, inc:['Скам и санкционные списки','Возраст и активность','Короткий вердикт']},
    {id:8, d:'inv', n:'Проверка Telegram-канала', s:'Накрутки, боты, история владельца', t:'1–2 дня', p:25, o:33, inc:['Динамика аудитории','Признаки ботов','История переименований']},
    {id:9, d:'inv', n:'Профиль по Telegram-данным', s:'Связанные аккаунты и возраст профиля', t:'1–2 дня', p:22, o:29, inc:['Связанные аккаунты','Возраст и имена','Пересланные сообщения']},
    {id:10, d:'ver', n:'Фото и видео', s:'Оригинал, монтаж, место и время съёмки', t:'1–2 дня', p:19, o:24, inc:['Метаданные и ошибки сжатия','Обратный поиск','Вердикт с уверенностью']},
    {id:11, d:'ver', n:'Документы', s:'Реквизиты, печати, соответствие реестрам', t:'1–2 дня', p:19, o:24, inc:['Сверка с реестрами','Признаки правок','Заключение']},
    {id:12, d:'ver', n:'Геолокация кадра', s:'Привязка к дому, кварталу или городу', t:'1–2 дня', p:22, o:29, inc:['Сопоставление ориентиров','Тени и погода','Координаты с точностью']},
    {id:13, d:'ver', n:'Проверка на deepfake', s:'Признаки синтетики в видео и аудио', t:'1–2 дня', p:27, o:35, inc:['Артефакты мимики и звука','Покадровый разбор','Заключение']},
    {id:14, d:'aud', n:'Аудит цифрового следа', s:'Что о вас найдут посторонние, план зачистки', t:'1–2 дня', p:25, o:33, inc:['Карта упоминаний','Список аккаунтов','План зачистки по шагам']},
    {id:15, d:'aud', n:'Проверка утечек', s:'Базы дампов по почте и номеру', t:'1–2 дня', p:15, o:19, inc:['Список дампов с датами','Что именно утекло','План защиты']},
    {id:16, d:'aud', n:'Защита после инцидента', s:'Взлом, шантаж, сталкеринг: план закрытия дыр', t:'2 недели', p:89, o:119, inc:['Аудит доступов и сессий','План закрытия дыр','Контроль исполнения']},
    {id:17, d:'aud', n:'Аудит аккаунтов', s:'Приватность, восстановление, 2FA, приложения', t:'1–2 дня', p:22, o:29, inc:['Настройки приватности','Способы восстановления','Список рисков']},
    {id:18, d:'tg', n:'Физические аккаунты', s:'Подбор аккаунта под задачу и бюджет', t:'по запросу', p:5, o:6, inc:['Подбор под задачу','Проверка возраста и истории','Передача с инструкцией']},
    {id:19, d:'med', n:'Фактчекинг к дедлайну', s:'Фото, видео, заявления, хронология', t:'дедлайн', p:39, o:51, inc:['Проверка каждого тезиса','Хронология события','Справка к публикации']},
    {id:20, d:'med', n:'Экспертиза для дела', s:'Таймлайн, происхождение источников, справка', t:'по запросу', p:75, o:99, inc:['Происхождение источников','Граф связей','Справка специалиста']},
    {id:21, d:'men', n:'Консультация 1-на-1', s:'60–90 минут по вашей задаче', t:'1–2 дня', p:15, o:19, inc:['Разбор вводных','План действий','Запись встречи']},
    {id:22, d:'men', n:'Разбор учебного отчёта', s:'Письменный разбор методологии и доказательств', t:'1–2 дня', p:22, o:29, inc:['Правки по методологии','Оценка доказательств','Рекомендации']},
    {id:23, d:'men', n:'Сопровождение кейса', s:'Две недели работы рядом со мной', t:'2 недели', p:89, o:119, inc:['Ежедневные созвоны','Проверка каждого шага','Финальный отчёт вместе']},
    {id:24, d:'aud', ny:true, n:'Новогодний аудит «Под ёлку»', s:'След + утечки + аккаунты + план защиты + консультация одним пакетом до 10.01.2027', t:'2 недели', p:125, o:166, inc:['Аудит цифрового следа и карта зачистки','Проверка утечек и паролей-повторов','Аудит аккаунтов: 2FA, восстановления, доступы','План защиты после инцидента','Консультация 1-на-1 по итогам']}
  ];
  MOS.dept = function(key){
    for (var i = 0; i < MOS.DEPTS.length; i++) if (MOS.DEPTS[i].key === key) return MOS.DEPTS[i];
    return MOS.DEPTS[0];
  };
  MOS.nyBundle = function(){
    for (var i = 0; i < MOS.SERVICES.length; i++) if (MOS.SERVICES[i].ny) return MOS.SERVICES[i];
    return null;
  };
  MOS.discount = function(s){ return Math.round((1 - s.p / s.o) * 100); };

  var EST_KEY = 'mos_est_v1';
  MOS.est = {
    get: function(){
      try { var a = JSON.parse(localStorage.getItem(EST_KEY) || '[]'); return Array.isArray(a) ? a.filter(function(i){ return MOS.SERVICES[i]; }) : []; }
      catch(e){ return []; }
    },
    set: function(a){ try { localStorage.setItem(EST_KEY, JSON.stringify(a)); } catch(e){} },
    add: function(id){ var a = MOS.est.get(); if (a.indexOf(id) === -1){ a.push(id); MOS.est.set(a); } return a; },
    remove: function(id){ var a = MOS.est.get().filter(function(i){ return i !== id; }); MOS.est.set(a); return a; },
    clear: function(){ MOS.est.set([]); return []; },
    total: function(a){ return (a || MOS.est.get()).reduce(function(s, i){ return s + MOS.SERVICES[i].p; }, 0); },
    text: function(a){
      a = a || MOS.est.get();
      var lines = a.map(function(i){ var s = MOS.SERVICES[i]; return s.n + ' — ' + MOS.money(s.p) + ' (было ' + MOS.money(s.o) + ', ' + s.t + ')'; });
      lines.push('Итого по новогоднему прайсу: ' + MOS.money(MOS.est.total(a)));
      lines.push('Цены базовые, финальная после вводных. Скидка действует до ' + MOS.SALE_LABEL + '.');
      return lines.join('\n');
    }
  };

  /* ===== Движок ветвящихся чек-листов ===== */
  MOS.walker = function(opts){
    var root = opts.root, trees = opts.trees;
    var q = root.querySelector('[data-w="q"]'), path = root.querySelector('[data-w="path"]'),
        step = root.querySelector('[data-w="step"]'), yes = root.querySelector('[data-w="yes"]'),
        no = root.querySelector('[data-w="no"]'), back = root.querySelector('[data-w="back"]'),
        leaf = root.querySelector('[data-w="leaf"]'), ltag = root.querySelector('[data-w="leaftag"]'),
        ltext = root.querySelector('[data-w="leaftext"]'), reset = root.querySelector('[data-w="reset"]'),
        btns = root.querySelector('[data-w="btns"]'), copy = root.querySelector('[data-w="copy"]'),
        sel = opts.select || null;
    var state = { tree: opts.initial || Object.keys(trees)[0], answers: [] };
    function node(){
      var t = trees[state.tree], n = t.nodes[t.start];
      for (var i = 0; i < state.answers.length; i++) n = n[state.answers[i] ? 'yes' : 'no'];
      return n;
    }
    function render(){
      var n = node();
      path.innerHTML = state.answers.map(function(a, i){
        return '<span class="' + (a ? 'yes' : 'no') + '">' + (i + 1) + ' ' + (a ? 'ДА' : 'НЕТ') + '</span>';
      }).join('');
      back.disabled = state.answers.length === 0;
      if (n.leaf){
        q.hidden = true; btns.hidden = true; leaf.hidden = false;
        step.textContent = 'Итог';
        ltag.className = 'leaf-tag ' + n.tone;
        ltag.textContent = n.tone === 'ok' ? 'Зелёная ветка' : n.tone === 'warn' ? 'Жёлтая ветка' : 'Красная ветка';
        ltext.textContent = n.text;
        if (opts.onLeaf) opts.onLeaf(n, state.tree);
      } else {
        q.hidden = false; btns.hidden = false; leaf.hidden = true;
        step.textContent = 'Шаг ' + (state.answers.length + 1);
        q.textContent = n.q;
        if (opts.onLeaf) opts.onLeaf(null, state.tree);
      }
      if (opts.onChange) opts.onChange(state.tree, state);
    }
    yes.addEventListener('click', function(){ state.answers.push(true); render(); });
    no.addEventListener('click', function(){ state.answers.push(false); render(); });
    back.addEventListener('click', function(){ state.answers.pop(); render(); });
    reset.addEventListener('click', function(){ state.answers = []; render(); });
    if (copy){
      copy.addEventListener('click', function(){
        var t = trees[state.tree], n = node();
        var txt = 'Чек-лист: ' + t.title + '\n' +
          state.answers.map(function(a, i){ return (i + 1) + '. ' + (a ? 'ДА' : 'НЕТ'); }).join('\n') +
          (n.leaf ? '\nИтог (' + n.tone + '): ' + n.text : '\nПройдено шагов: ' + state.answers.length);
        MOS.copy(txt).then(function(ok){
          copy.textContent = ok ? 'Скопировано' : 'Не вышло';
          setTimeout(function(){ copy.textContent = 'Скопировать результат'; }, 1600);
        });
      });
    }
    var api = {
      setTree: function(key){ if (trees[key]){ state.tree = key; state.answers = []; render(); } },
      getTree: function(){ return state.tree; },
      render: render
    };
    if (sel){ sel.addEventListener('change', function(){ api.setTree(sel.value); }); }
    render();
    return api;
  };

  /* ==========================================================
     ОБЪЁМНАЯ БИРКА-БРЕЛОК
     Одна модель на все страницы. Геометрия из констант: корпус,
     толщина, фаска, люверс, витой шнур, тиснение, красная лента.
     Всё содержимое центрируется по CX и живёт внутри INNER-поля,
     поэтому ни одна деталь не выезжает за края бирки.
     ========================================================== */
  var TAG_N = 0;
  MOS.saleTagSVG = function(){
    var uid = 'tg' + (++TAG_N);
    var W = 200, H = 262, CX = 100;
    var APEX = 52, SH = 88, L = 32, R = 168, BOT = 238, CR = 12;
    var HOLE = 76, HR = 9;
    var IN_L = 44, IN_R = 156, IN_W = IN_R - IN_L;   /* полезное поле: 112 */
    var DX = 7, DY = 8;                              /* толщина корпуса */

    var body = 'M' + CX + ' ' + APEX + ' L' + R + ' ' + SH + ' L' + R + ' ' + (BOT - CR) +
               ' Q' + R + ' ' + BOT + ' ' + (R - CR) + ' ' + BOT +
               ' L' + (L + CR) + ' ' + BOT + ' Q' + L + ' ' + BOT + ' ' + L + ' ' + (BOT - CR) +
               ' L' + L + ' ' + SH + ' Z';
    var inner = 'M' + CX + ' ' + (APEX + 12) + ' L' + (R - 10) + ' ' + (SH + 6) +
                ' L' + (R - 10) + ' ' + (BOT - 14) + ' Q' + (R - 10) + ' ' + (BOT - 10) + ' ' + (R - 14) + ' ' + (BOT - 10) +
                ' L' + (L + 14) + ' ' + (BOT - 10) + ' Q' + (L + 10) + ' ' + (BOT - 10) + ' ' + (L + 10) + ' ' + (BOT - 14) +
                ' L' + (L + 10) + ' ' + (SH + 6) + ' Z';

    /* штрихкод: детерминированный, строго внутри поля */
    var seq = [2,1,3,1,2,4,1,2,1,3,2,1,4,1,2,2,1,3,1,2,2,1];
    var total = seq.reduce(function(a,b){ return a+b; }, 0);
    var bcX = IN_L + 8, bcW = IN_W - 16, unit = bcW / total, cur = bcX, bars = '';
    for (var i = 0; i < seq.length; i++){
      var w = seq[i] * unit;
      if (i % 2 === 0) bars += '<rect x="' + cur.toFixed(2) + '" y="206" width="' + Math.max(0.8, w).toFixed(2) + '" height="14" fill="#FFFFFF" opacity=".82"/>';
      cur += w;
    }

    function txt(y, size, fill, weight, ls, content, extra){
      return '<text x="' + CX + '" y="' + y + '" text-anchor="middle" font-family="' +
        (weight === 'display' ? "Unbounded,sans-serif" : "'IBM Plex Mono',monospace") + '"' +
        ' font-size="' + size + '"' +
        (weight === 'display' || weight === 700 ? ' font-weight="700"' : '') +
        (ls ? ' letter-spacing="' + ls + '"' : '') +
        ' fill="' + fill + '"' + (extra || '') + '>' + content + '</text>';
    }

    return '' +
'<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" focusable="false">' +
  '<defs>' +
    '<linearGradient id="' + uid + '-face" x1="0.12" y1="0" x2="0.88" y2="1">' +
      '<stop offset="0" stop-color="#2BC475"/><stop offset="0.42" stop-color="#149055"/>' +
      '<stop offset="0.76" stop-color="#0B6234"/><stop offset="1" stop-color="#074524"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + uid + '-side" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#0A5C2E"/><stop offset="1" stop-color="#04301A"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + uid + '-band" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#EE4B54"/><stop offset="0.55" stop-color="#D0212B"/><stop offset="1" stop-color="#A8121A"/>' +
    '</linearGradient>' +
    '<radialGradient id="' + uid + '-metal" cx="0.34" cy="0.28" r="0.8">' +
      '<stop offset="0" stop-color="#FFFFFF"/><stop offset="0.45" stop-color="#D2D7DD"/><stop offset="1" stop-color="#7C838C"/>' +
    '</radialGradient>' +
    '<radialGradient id="' + uid + '-sheen" cx="0.3" cy="0.16" r="0.72">' +
      '<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.42"/>' +
      '<stop offset="0.55" stop-color="#FFFFFF" stop-opacity="0.08"/>' +
      '<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<linearGradient id="' + uid + '-cord" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#8E1218"/><stop offset="0.4" stop-color="#E23B44"/><stop offset="1" stop-color="#9C161D"/>' +
    '</linearGradient>' +
    '<clipPath id="' + uid + '-clip"><path d="' + body + '"/></clipPath>' +
  '</defs>' +

  /* толщина корпуса */
  '<path d="' + body + '" transform="translate(' + DX + ',' + DY + ')" fill="url(#' + uid + '-side)"/>' +
  '<path d="M' + R + ' ' + SH + ' L' + (R + DX) + ' ' + (SH + DY) + ' L' + (R + DX) + ' ' + (BOT - CR + DY) +
    ' Q' + (R + DX) + ' ' + (BOT + DY) + ' ' + (R - CR + DX) + ' ' + (BOT + DY) +
    ' L' + (R - CR) + ' ' + BOT + ' Q' + R + ' ' + BOT + ' ' + R + ' ' + (BOT - CR) + ' Z" fill="#063A1E"/>' +

  /* лицевая грань */
  '<path d="' + body + '" fill="url(#' + uid + '-face)"/>' +
  '<g clip-path="url(#' + uid + '-clip)">' +
    '<rect class="tag-sheen" x="-40" y="0" width="' + (W + 80) + '" height="' + H + '" fill="url(#' + uid + '-sheen)"/>' +
    '<path d="M' + L + ' ' + (BOT - 40) + ' L' + R + ' ' + (BOT - 74) + ' L' + R + ' ' + BOT + ' L' + L + ' ' + BOT + ' Z" fill="#03210F" opacity=".22"/>' +
  '</g>' +

  /* фаска: свет слева-сверху, тень справа-снизу */
  '<path d="M' + CX + ' ' + APEX + ' L' + L + ' ' + SH + ' L' + L + ' ' + (BOT - CR) + '" fill="none" stroke="#9BF3C2" stroke-width="1.6" opacity=".5" stroke-linejoin="round"/>' +
  '<path d="M' + CX + ' ' + APEX + ' L' + R + ' ' + SH + ' L' + R + ' ' + (BOT - CR) +
    ' Q' + R + ' ' + BOT + ' ' + (R - CR) + ' ' + BOT + ' L' + (L + CR) + ' ' + BOT + '" fill="none" stroke="#032713" stroke-width="1.8" opacity=".55" stroke-linejoin="round"/>' +
  '<path d="' + inner + '" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-dasharray="5 4" opacity=".5"/>' +

  /* содержимое — всё по центру поля */
  txt(112, 11, '#E9FBF0', 400, 1.6, '❄ СКИДКИ ДО ❄') +
  txt(141.4, 18, '#04301A', 700, 0, MOS.SALE_LABEL, ' opacity=".55"') +
  txt(140, 18, '#FFFFFF', 700, 0, MOS.SALE_LABEL) +

  /* красная лента строго внутри корпуса */
  '<rect x="' + IN_L + '" y="152" width="' + IN_W + '" height="28" rx="3" fill="url(#' + uid + '-band)"/>' +
  '<rect x="' + IN_L + '" y="152" width="' + IN_W + '" height="28" rx="3" fill="none" stroke="#7E0F14" stroke-width="1" opacity=".7"/>' +
  '<line x1="' + (IN_L + 3) + '" y1="153.6" x2="' + (IN_R - 3) + '" y2="153.6" stroke="#FF9AA0" stroke-width="1.2" opacity=".55"/>' +
  '<line x1="' + (IN_L + 3) + '" y1="178.4" x2="' + (IN_R - 3) + '" y2="178.4" stroke="#6E0C11" stroke-width="1.2" opacity=".6"/>' +
  txt(170.6, 12.5, '#FFFFFF', 700, 0.6, '−25% НА ВСЁ') +

  '<text x="' + CX + '" y="197" text-anchor="middle" font-family="\'IBM Plex Mono\',monospace" font-size="10.5" fill="#D3EFDE" data-days-left>осталось …</text>' +
  bars +
  txt(232, 7.5, '#A9DCBF', 400, 1, 'MOSADOV · CASE FILE') +

  /* люверс и витой шнур */
  '<circle cx="' + CX + '" cy="' + HOLE + '" r="13" fill="url(#' + uid + '-metal)"/>' +
  '<circle cx="' + CX + '" cy="' + HOLE + '" r="13" fill="none" stroke="#5C636B" stroke-width="1" opacity=".8"/>' +
  '<circle cx="' + CX + '" cy="' + HOLE + '" r="' + HR + '" fill="#06180D"/>' +
  '<path d="M' + (CX - HR) + ' ' + HOLE + ' a' + HR + ' ' + HR + ' 0 0 1 ' + (HR * 2) + ' 0" fill="none" stroke="#000000" stroke-width="2" opacity=".45"/>' +
  '<path d="M' + CX + ' 0 C' + (CX - 5) + ' 14 ' + (CX + 5) + ' 26 ' + CX + ' 40 C' + (CX - 4) + ' 52 ' + CX + ' 60 ' + CX + ' 68" fill="none" stroke="url(#' + uid + '-cord)" stroke-width="5" stroke-linecap="round"/>' +
  '<path d="M' + CX + ' 0 C' + (CX - 5) + ' 14 ' + (CX + 5) + ' 26 ' + CX + ' 40 C' + (CX - 4) + ' 52 ' + CX + ' 60 ' + CX + ' 68" fill="none" stroke="#FF8A90" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="5 6" opacity=".65"/>' +
  '<path d="M' + CX + ' 68 C' + (CX - 13) + ' 72 ' + (CX - 13) + ' 85 ' + CX + ' 87 C' + (CX + 13) + ' 85 ' + (CX + 13) + ' 72 ' + CX + ' 68" fill="none" stroke="url(#' + uid + '-cord)" stroke-width="4.6" stroke-linecap="round"/>' +
  '<ellipse cx="' + CX + '" cy="67" rx="6.5" ry="4.4" fill="#B3161C"/>' +
  '<ellipse cx="' + (CX - 1.6) + '" cy="65.8" rx="2.6" ry="1.5" fill="#FF8A90" opacity=".7"/>' +
'</svg>';
  };

  function initSaleTags(){
    var hosts = document.querySelectorAll('[data-sale-tag]');
    if (!hosts.length) return;
    if (!document.getElementById('tag-style')){
      var st = document.createElement('style');
      st.id = 'tag-style';
      st.textContent =
        '.h2 .hang-word{position:relative;color:inherit;white-space:nowrap}' +
        '.hang{position:absolute;left:50%;top:calc(100% - 10px);width:120px;transform-origin:50% 0;' +
          'transform:translateX(-50%);animation:tagSwing 5.2s ease-in-out infinite;pointer-events:none;z-index:4;' +
          'filter:drop-shadow(0 14px 18px rgba(0,0,0,.55))}' +
        '.hang svg{display:block;width:100%;height:auto;overflow:visible}' +
        '.tag-sheen{animation:tagSheen 7.5s ease-in-out infinite}' +
        '@keyframes tagSwing{0%,100%{transform:translateX(-50%) rotate(-3deg)}50%{transform:translateX(-50%) rotate(3deg)}}' +
        '@keyframes tagSheen{0%,100%{transform:translateX(-26px);opacity:.75}50%{transform:translateX(26px);opacity:1}}' +
        /* запас под бирку, чтобы она не наезжала на контент */
        '.svc-head{margin-bottom:clamp(178px,16vw,214px)}' +
        '.s-head .h2{margin-bottom:clamp(178px,16vw,214px)}' +
        '@media (max-width:640px){.hang{width:100px;top:calc(100% - 8px)}' +
          '.svc-head{margin-bottom:152px}.s-head .h2{margin-bottom:152px}}' +
        '@media (prefers-reduced-motion:reduce){.hang{animation:none;transform:translateX(-50%)}.tag-sheen{animation:none}}';
      document.head.appendChild(st);
    }
    hosts.forEach(function(h){ h.innerHTML = MOS.saleTagSVG(); });
  }

  /* ===== Навигация, появление, год, счётчик дней скидки ===== */
  function pluralDays(n){
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return 'день';
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'дня';
    return 'дней';
  }
  function initChrome(){
    var y = new Date().getFullYear();
    document.querySelectorAll('[data-year]').forEach(function(el){ el.textContent = y; });

    var days = Math.ceil((MOS.SALE_END.getTime() - Date.now()) / 86400000);
    var label = days > 0 ? 'осталось ' + days + ' ' + pluralDays(days) : 'скидки завершены';
    document.querySelectorAll('[data-days-left]').forEach(function(el){
      el.textContent = label;
      if (el.tagName.toLowerCase() === 'text' && label.length > 17) el.setAttribute('font-size', '9.5');
    });

    var burger = document.getElementById('burger'), menu = document.getElementById('mobileMenu');
    if (burger && menu){
      burger.addEventListener('click', function(){
        var open = menu.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
      });
      menu.addEventListener('click', function(e){
        if (e.target.tagName === 'A'){ menu.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
      });
      document.addEventListener('keydown', function(e){
        if (e.key === 'Escape'){ menu.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
      });
      document.addEventListener('click', function(e){
        if (!menu.classList.contains('open')) return;
        if (menu.contains(e.target) || burger.contains(e.target)) return;
        menu.classList.remove('open'); burger.setAttribute('aria-expanded','false');
      });
    }

    var rvs = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window && !MOS.reduced){
      var io = new IntersectionObserver(function(es){
        es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
      }, {threshold:.1, rootMargin:'0px 0px -6% 0px'});
      rvs.forEach(function(el){ io.observe(el); });
    } else { rvs.forEach(function(el){ el.classList.add('in'); }); }

    var links = document.querySelectorAll('.nav-links a[data-sec]');
    if (links.length && 'IntersectionObserver' in window){
      var secs = Array.prototype.map.call(links, function(a){ return document.getElementById(a.dataset.sec); }).filter(Boolean);
      var nio = new IntersectionObserver(function(es){
        es.forEach(function(en){
          if (en.isIntersecting) links.forEach(function(a){ a.classList.toggle('on', a.dataset.sec === en.target.id); });
        });
      }, {rootMargin:'-40% 0px -55% 0px'});
      secs.forEach(function(s){ nio.observe(s); });
    }
  }

  /* ===== Единые фоны разделов ===== */
  function bgLayers(light, a, b){
    var scrim = light
      ? 'linear-gradient(100deg, rgba(255,255,255,' + a + ') 0%, rgba(255,255,255,' + ((a + b) / 2).toFixed(2) + ') 52%, rgba(255,255,255,' + b + ') 100%)'
      : 'linear-gradient(100deg, rgba(5,5,5,' + a + ') 0%, rgba(5,5,5,' + ((a + b) / 2).toFixed(2) + ') 52%, rgba(5,5,5,' + b + ') 100%)';
    var glow = light
      ? 'radial-gradient(42% 60% at 80% 42%, rgba(124,58,237,.08), transparent 70%)'
      : 'radial-gradient(42% 60% at 80% 42%, rgba(168,85,247,.16), transparent 70%)';
    return scrim + ', var(--sec-img, none), ' + glow;
  }
  function bgBase(light){ return light ? 'linear-gradient(180deg,#FFFFFF,#F4F4F6)' : 'linear-gradient(180deg,#0A0A0C,#050505)'; }
  var BAND_MASK = 'linear-gradient(180deg,#000 0%,#000 66%,transparent 100%)';

  function pickBg(el, base){
    var exts = ['webp','jpg','png'], i = 0;
    (function next(){
      if (i >= exts.length) return;
      var im = new Image();
      im.onload = function(){ el.style.setProperty('--sec-img', 'url("' + base + '.' + exts[i] + '")'); };
      im.onerror = function(){ i++; next(); };
      im.src = base + '.' + exts[i];
    })();
  }
  function pickImg(img, list){
    var i = 0;
    function tryNext(){
      if (i >= list.length){ img.style.display = 'none'; return; }
      img.onload = function(){};
      img.onerror = function(){ i++; tryNext(); };
      img.src = list[i];
    }
    img.removeAttribute('src');
    tryNext();
  }

  function initBackgrounds(){
    if (document.getElementById('bg-style')) return;
    var page = (location.pathname.split('/').pop() || 'index.html');

    var SECTIONS = [
      ['.about',    true,  .93, .80, 'bg-about'],
      ['.chk-block',true,  .95, .86, 'bg-checklists'],
      ['.depts',    true,  .95, .86, 'bg-departments'],
      ['.chk-hero', false, .90, .66, 'bg-checks-hero']
    ];
    if (page === 'services.html')  SECTIONS.push(['.page', false, .93, .68, 'bg-services']);
    if (page === 'request.html')   SECTIONS.push(['.page', false, .93, .70, 'bg-requests']);
    if (page === 'check.html')     SECTIONS.push(['.page', false, .92, .62, 'bg-manifest']);
    if (page === 'glossary.html')  SECTIONS.push(['.page', false, .93, .64, 'bg-glossary']);
    if (page === 'reviews.html')   SECTIONS.push(['.page', false, .93, .72, 'bg-about']);

    var rules = [], seen = {};
    SECTIONS.forEach(function(s){
      var sel = s[0], els = document.querySelectorAll(sel);
      if (!els.length || seen[sel]) return;
      seen[sel] = 1;
      els.forEach(function(el){
        el.setAttribute('data-secbg', s[1] ? 'light' : 'dark');
        pickBg(el, s[4]);
      });
      rules.push(sel + '{position:relative;isolation:isolate;background:' + bgBase(s[1]) + '}');
      rules.push(sel + '::before{content:"";position:absolute;left:0;right:0;top:0;' +
        'height:min(100%, 100vh, 960px);z-index:0;' +
        'background-image:' + bgLayers(s[1], s[2], s[3]) + ';' +
        'background-position:75% center;background-size:cover;background-repeat:no-repeat;' +
        '-webkit-mask-image:' + BAND_MASK + ';mask-image:' + BAND_MASK + ';}');
      rules.push(sel + '::after{content:"";position:absolute;inset:14px;z-index:1;pointer-events:none;opacity:.22;' +
        'background:linear-gradient(currentColor,currentColor) left top/14px 2px,' +
        'linear-gradient(currentColor,currentColor) left top/2px 14px,' +
        'linear-gradient(currentColor,currentColor) right top/14px 2px,' +
        'linear-gradient(currentColor,currentColor) right top/2px 14px,' +
        'linear-gradient(currentColor,currentColor) left bottom/14px 2px,' +
        'linear-gradient(currentColor,currentColor) left bottom/2px 14px,' +
        'linear-gradient(currentColor,currentColor) right bottom/14px 2px,' +
        'linear-gradient(currentColor,currentColor) right bottom/2px 14px;background-repeat:no-repeat}');
      rules.push(sel + '[data-secbg="light"]::after{color:#0B0B0D;opacity:.12}');
      rules.push(sel + '[data-secbg="dark"]::after{color:#FFFFFF}');
      rules.push(sel + ' > .wrap{position:relative;z-index:2}');
    });

    rules.push('.hero-media{background-image:radial-gradient(60% 55% at 66% 44%,rgba(168,85,247,.30),transparent 70%),radial-gradient(45% 40% at 28% 18%,rgba(196,181,253,.10),transparent 70%),linear-gradient(180deg,#0A0A0C,#050505)}');

    var st = document.createElement('style');
    st.id = 'bg-style';
    st.textContent = rules.join('\n');
    document.head.appendChild(st);

    var himg = document.querySelector('#top .hero-media img');
    if (himg) pickImg(himg, ['bg-hero.webp','bg-hero.jpg','bg-hero.png','gl.webp','gl.png']);
  }

  /* ===== Матрица кубов в подвале ===== */
  function initCubes(){
    var cv = document.getElementById('cubes');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var COLS = 14, ROWS = 6, CELL = 10, GAP = 6, STEP = CELL + GAP;
    var W = COLS * STEP - GAP, H = ROWS * STEP - GAP + 26;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.scale(dpr, dpr);
    var cubes = [];
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++){
      cubes.push({ x:c*STEP, y:r*STEP, hue:(c+r)%3, phase:0, t:0, dur:0, dist:0, rot:0,
        next: performance.now() + 1200 + Math.random()*12000 });
    }
    var COLORS = ['168,85,247','196,181,253','124,58,237'];
    var running = false, rafId = 0, last = 0;
    function ease(p){ return 1 - Math.pow(1-p, 3); }
    function draw(now){
      ctx.clearRect(0,0,W,H);
      for (var i=0;i<cubes.length;i++){
        var q=cubes[i], dy=0, rot=0, alpha=.8;
        if (q.phase===0){
          if (now>=q.next){ q.phase=1; q.t=0; q.dur=650+Math.random()*450; q.dist=16+Math.random()*12;
            q.rot=(Math.random()<.5?-1:1)*(Math.PI/2)*(0.6+Math.random()*0.6); }
        } else {
          q.t+=33; var p=Math.min(q.t/q.dur,1);
          if (q.phase===1){ dy=q.dist*p*p; rot=q.rot*p; alpha=.8*(1-p);
            if (p>=1){ q.phase=2; q.t=0; q.dur=1100+Math.random()*500; } }
          else { var e=ease(p); dy=q.dist*(1-e); rot=q.rot*(1-e); alpha=.8*e;
            if (p>=1){ q.phase=0; q.next=now+5000+Math.random()*14000; } }
        }
        if (alpha<=.02) continue;
        ctx.save(); ctx.translate(q.x+CELL/2, q.y+CELL/2+dy); ctx.rotate(rot);
        ctx.fillStyle='rgba('+COLORS[q.hue]+','+alpha.toFixed(3)+')';
        ctx.fillRect(-CELL/2,-CELL/2,CELL,CELL); ctx.restore();
      }
    }
    function loop(now){ if(!running) return; rafId=requestAnimationFrame(loop); if(now-last<33) return; last=now; draw(now); }
    function start(){ if(running||MOS.reduced) return; running=true; last=0; rafId=requestAnimationFrame(loop); }
    function stop(){ running=false; cancelAnimationFrame(rafId); }
    if (MOS.reduced){ draw(performance.now()); return; }
    if ('IntersectionObserver' in window){
      new IntersectionObserver(function(es){ es.forEach(function(en){ en.isIntersecting ? start() : stop(); }); }, {threshold:.05}).observe(cv);
    } else start();
    document.addEventListener('visibilitychange', function(){
      if (document.hidden) stop();
      else if (cv.getBoundingClientRect().top < window.innerHeight) start();
    });
  }

  document.addEventListener('DOMContentLoaded', function(){
    initBackgrounds();
    initSaleTags();
    initChrome();
    initCubes();
  });
})();
/*
 * figure-use.js — 教材の図の下に「この図を使う」ボタンを付ける，サイト共通のスクリプト．
 *
 * 目的：図を使いたい人に，引用文（図の出どころに応じた 3 段：book / crystod / paper）と
 *       届け出フォームへの入口を見せる．対象は AD 01〜AD 10 の日英の章ページだけ．
 *       公開 5 冊（AD 01〜05）は各冊の assets/mathwrap.js の末尾から，
 *       パスワード付きの 5 冊（AD 06〜10）は assets/access-guard.js の末尾から読み込まれる．
 *       パスワード付きの冊は図に id が無いので，図番号から id（fig13-9，figC-1 など）を作って付ける．
 *
 * 設定の直し方：下の FU_CONFIG だけを書き換える．
 *   formUrl     … Google フォームの回答用 URL（…/viewform）．空のあいだは「準備中」と出る．
 *   formEntries … 事前入力の entry 番号（'entry.123456789'）．空ならその項目は入れない．
 *   doi         … 教材ごとの DOI．空なら URL だけで引用する．
 *   review      … 総説（2027 年出版予定）の引用文．空なら出さない．
 *   tiers       … 段の対応表．キーは「書名の key:ファイル名#図の id」（日英の両方に効く）．書かれていない図は book．
 *                 段は book / crystod / paper（cite: {ja, en}）/ excluded（ボタンなし）．
 *                 どの段にも dataNote: true を付けると，測定データの出典も引用するよう促す 1 行が出る．
 *   excludeSrc  … 図の中の img の src がこのどれかを含めば，excluded と同じ扱い（ボタンなし）．
 */
(function () {
  'use strict';

  var FU_CONFIG = {
    // Google フォームの回答用 URL（…/viewform）．空のあいだは「準備中」と表示する．
    // 2026-12-14 作成（先生の個人の Google アカウント）．回答は「無題のフォーム（回答）」のスプレッドシートにたまる．
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeRPgfYqffQRKoNBLBSevR48v3Pa4xl9r_LDoig4a3lI3G6oQ/viewform',
    // 事前入力に使う entry 番号（例：'entry.123456789'）．空ならその項目は事前入力しない．
    // figure＝質問 3「Figure(s) you will use」，page＝質問 4「Page URL」．
    formEntries: { figure: 'entry.901135318', page: 'entry.558744107' },
    // 教材ごとの DOI（Zenodo など）．空なら URL だけで引用する．
    doi: { HSMath: '', UnivMath: '', UnivPhys: '', ML: '', QM: '', CompMatSci: '', SSP: '', DFT: '', LRT: '', EPP: '' },
    // 総説（2027 年出版予定）の引用文．空なら出さない．
    review: { ja: '', en: '' },
    // 段の対応表．キーは「書名の key:ファイル名#図の id」（日英の両方のページに効く）．既定（書かれていない図）は book．
    // 例：'SSP:appC_bloch.html#figC-1': { tier: 'crystod' }
    //     '…#fig…': { tier: 'paper', cite: { ja: '…', en: '…' } }
    //     '…#fig…': { tier: 'excluded' }（ボタンなし），'…#fig…': { tier: 'book', dataNote: true }
    tiers: {
      // CrystOD で描いた図・CrystOD の計算そのものの図 → PRB 110, 064104 (2024) を引用
      'CompMatSci:supp_crystod_diagram.html#figC-1': { tier: 'crystod' },
      'CompMatSci:supp_crystod_diagram.html#figC-4': { tier: 'crystod' },
      'CompMatSci:supp_crystod_diagram.html#figC-5': { tier: 'crystod' },
      'SSP:appC_bloch.html#figC-1': { tier: 'crystod' },
      'SSP:appC_bloch.html#figC-9': { tier: 'crystod' },
      'SSP:appC_bloch.html#figC-10': { tier: 'crystod' },
      // 研究室の論文の結果をもとにした模式図 → その論文を引用
      'CompMatSci:ch13_vdw_madelung.html#fig13-9': { tier: 'paper', cite: {
        ja: 'Y. Mochizuki, H.-J. Sung, A. Takahashi, Y. Kumagai, and F. Oba, Phys. Rev. Materials 4, 044601 (2020).',
        en: 'Y. Mochizuki, H.-J. Sung, A. Takahashi, Y. Kumagai, and F. Oba, Phys. Rev. Materials 4, 044601 (2020).' } },
      'CompMatSci:ch13_vdw_madelung.html#fig13-10': { tier: 'paper', cite: {
        ja: 'Y. Mochizuki et al., Phys. Rev. Materials 2, 124603 (2018).',
        en: 'Y. Mochizuki et al., Phys. Rev. Materials 2, 124603 (2018).' } },
      // 他者の図の内容をもとに描いた図 → 対象外（ボタンなし）
      'CompMatSci:ch14_ionic_crystal_bands.html#fig14-6': { tier: 'excluded' },
      // 他者の測定データをもとにした図 → 教材を引用＋データの出典も引用
      'CompMatSci:ch10_molecular_calc.html#fig10-5': { tier: 'book', dataNote: true },
      'SSP:ch15_free_electron.html#fig15-3': { tier: 'book', dataNote: true },
      'SSP:ch30_phonon_phonon.html#fig30-16': { tier: 'book', dataNote: true }
    },
    // 図の中の img の src がこのどれかを含めば，対象外（ボタンなし）．
    excludeSrc: ['Fetter_Walecka']
  };

  var BASE = 'https://mochizuki-tus.github.io/';
  var CRYSTOD_REF = 'H. Koiso, S. Yoshida, T. Nagai, T. Isobe, A. Nakajima, and Y. Mochizuki, Phys. Rev. B 110, 064104 (2024).';

  var BOOKS = {
    HSMath_Textbook:      { key: 'HSMath',   en: false, title: '高校数学',       year: 2026 },
    HSMath_Textbook_EN:   { key: 'HSMath',   en: true,  title: 'High School Mathematics', year: 2026 },
    UnivMath_Textbook:    { key: 'UnivMath', en: false, title: '大学数学',       year: 2026 },
    UnivMath_Textbook_EN: { key: 'UnivMath', en: true,  title: 'University Mathematics', year: 2026 },
    UnivPhys_Textbook:    { key: 'UnivPhys', en: false, title: '大学基礎物理学', year: 2026 },
    UnivPhys_Textbook_EN: { key: 'UnivPhys', en: true,  title: 'Introductory University Physics', year: 2026 },
    ML_Textbook:          { key: 'ML',       en: false, title: '機械学習',       year: 2026 },
    ML_Textbook_EN:       { key: 'ML',       en: true,  title: 'Machine Learning', year: 2026 },
    QM_Textbook:          { key: 'QM',       en: false, title: '量子力学',       year: 2026 },
    QM_Textbook_EN:       { key: 'QM',       en: true,  title: 'Quantum Mechanics', year: 2026 },
    CompMatSci_Textbook:    { key: 'CompMatSci', en: false, title: 'マテリアル計算科学入門', year: 2026 },
    CompMatSci_Textbook_EN: { key: 'CompMatSci', en: true,  title: 'Introduction to Computational Materials Science', year: 2026 },
    SSP_Textbook:           { key: 'SSP',        en: false, title: '固体物理学入門', year: 2026 },
    SSP_Textbook_EN:        { key: 'SSP',        en: true,  title: 'Introduction to Solid-State Physics', year: 2026 },
    DFT_Textbook:           { key: 'DFT',        en: false, title: '密度汎関数理論入門', year: 2026 },
    DFT_Textbook_EN:        { key: 'DFT',        en: true,  title: 'Introduction to Density Functional Theory', year: 2026 },
    LRT_Textbook:           { key: 'LRT',        en: false, title: '線形応答理論入門', year: 2026 },
    LRT_Textbook_EN:        { key: 'LRT',        en: true,  title: 'Introduction to Linear Response Theory', year: 2026 },
    EPP_Textbook:           { key: 'EPP',        en: false, title: '素粒子物理学入門', year: 2026 },
    EPP_Textbook_EN:        { key: 'EPP',        en: true,  title: 'Introduction to Elementary Particle Physics', year: 2026 }
  };

  /* ---------- 純粋な関数（検査台本からも使う） ---------- */

  // パス名から {folder, file, book} を返す．対象外なら null．
  function parseLocation(pathname) {
    var parts = String(pathname).split('/').filter(function (x) { return x; });
    if (!parts.length) return null;
    var file, folder;
    if (/\/$/.test(pathname)) { file = 'index.html'; folder = parts[parts.length - 1]; }
    else {
      file = parts[parts.length - 1];
      folder = parts.length > 1 ? parts[parts.length - 2] : '';
    }
    if (!/\.html$/.test(file)) return null;
    if (!Object.prototype.hasOwnProperty.call(BOOKS, folder)) return null;
    return { folder: folder, file: file, book: BOOKS[folder] };
  }

  function figureNumber(captionText, en) {
    var re = en ? /^Figure[\s\u3000]+([A-Z]?\.?\d+(?:\.\d+)*(?:\([a-z]\))?)/ : /^図[\s\u3000]*([A-Z]?\.?\d+(?:\.\d+)*(?:\([a-z]\))?)/;
    var m = re.exec((captionText || '').replace(/^\s+/, ''));
    return m ? m[1] : null;
  }

  function figureLabel(num, id, en) {
    if (!num) return id;
    return en ? 'Figure ' + num : '図' + num;
  }

  function chapterOf(title, en) {
    var re = en ? /^(Chapter \d+|Appendix [A-Z])/ : /^(第\d+章|付録[A-Z])/;
    var m = re.exec(title || '');
    return m ? m[1] : '';
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function today(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }

  function figureUrl(folder, file, id) { return BASE + folder + '/' + file + '#' + id; }

  function bookCitation(o) {
    // o: {en, title, year, chapter, label, url, doi, date}
    var doi = o.doi ? (o.en ? ', https://doi.org/' + o.doi : '，https://doi.org/' + o.doi) : '';
    if (o.en) {
      return 'Y. Mochizuki, ' + o.title + ' (online textbook), ' + (o.chapter ? o.chapter + ', ' : '') + o.label +
        ', Mochizuki Research Group, Tokyo University of Science (' + o.year + ')' + doi + '. ' +
        o.url + ' (accessed ' + o.date + ').';
    }
    return '望月泰英『' + o.title + '』（オンライン教材）' + (o.chapter ? o.chapter + '，' : '') + o.label +
      '，東京理科大学 望月研究室（' + o.year + '）' + doi + '．' + o.url + '（' + o.date + ' 閲覧）．';
  }

  // 図番号から id を作る：13.9 → fig13-9，C.1 → figC-1，C.7(a) → figC-7a
  function idFromNumber(num) {
    if (!num) return null;
    return 'fig' + num.replace(/\./g, '-').replace(/[()]/g, '');
  }

  // 段の指定（書かれていなければ null）
  function tierSpec(o, cfg) {
    var k = o.key + ':' + o.file + '#' + o.id;
    return Object.prototype.hasOwnProperty.call(cfg.tiers, k) ? cfg.tiers[k] : null;
  }

  function srcExcluded(srcs, cfg) {
    var list = cfg.excludeSrc || [];
    for (var i = 0; i < srcs.length; i++) {
      for (var j = 0; j < list.length; j++) if (srcs[i] && String(srcs[i]).indexOf(list[j]) >= 0) return true;
    }
    return false;
  }

  // 段に応じた引用文の配列を返す．
  function citations(o, cfg) {
    var book = bookCitation(o);
    var t = tierSpec(o, cfg);
    var tier = t && t.tier ? t.tier : 'book';
    if (tier === 'crystod') return [CRYSTOD_REF, book];
    if (tier === 'paper') {
      var c = t.cite && (o.en ? t.cite.en : t.cite.ja);
      return c ? [c, book] : [book];
    }
    return [book];
  }

  function citationText(list) {
    if (list.length === 1) return list[0];
    return list.map(function (c, i) { return '[' + (i + 1) + '] ' + c; }).join('\n');
  }

  function formLink(cfg, o) {
    if (!cfg.formUrl) return '';
    var u = cfg.formUrl + (cfg.formUrl.indexOf('?') < 0 ? '?' : '&') + 'usp=pp_url';
    if (cfg.formEntries.figure) {
      u += '&' + cfg.formEntries.figure + '=' + encodeURIComponent(o.title + ', ' + o.label + (o.en ? ' [EN]' : ' [JA]'));
    }
    if (cfg.formEntries.page) {
      u += '&' + cfg.formEntries.page + '=' + encodeURIComponent(o.url);
    }
    return u;
  }

  var TEXT = {
    ja: {
      btn: 'この図を使う',
      head: function (l) { return l + 'を使うには'; },
      body: 'この図は，届け出れば，学位論文・論文・書籍・講義資料などに使えます．メールで許可を求める必要はありません．改変してもかまいません（その場合は，引用に「〜より改変」と書き添えてください）．',
      sub: '引用する文献',
      copy: 'コピー', copied: 'コピーしました',
      dataNote: 'キャプションに挙げた測定データの出典も，あわせて引用してください．',
      review: 'あわせて引用をお勧めします：',
      reg: '届け出る（フォームが開きます）', pending: '届け出フォームは準備中です',
      linkText: '条件の全文：図の利用について', linkHref: '../figure-use.html',
      close: '閉じる',
      copyright: '© 2026 望月泰英（東京理科大学 望月研究室）．<a href="../figure-use.html">教材の図の利用について</a>'
    },
    en: {
      btn: 'Reuse this figure',
      head: function (l) { return 'Reusing ' + l; },
      body: 'You may reuse this figure in theses, papers, books and teaching materials after registering your use. You do not need to ask us by email. You may modify the figure; if you do, write “Adapted from” before the citation.',
      sub: 'Cite as',
      copy: 'Copy', copied: 'Copied',
      dataNote: 'Please also cite the source of the measured data named in the caption.',
      review: 'We also recommend citing: ',
      reg: 'Register your use (opens a form)', pending: 'The registration form is being prepared',
      linkText: 'Full conditions: Reusing figures from our textbooks', linkHref: '../figure-use-en.html',
      close: 'Close',
      copyright: '© 2026 Yasuhide Mochizuki (Mochizuki Research Group, Tokyo University of Science). <a href="../figure-use-en.html">Reusing figures</a>'
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      FU_CONFIG: FU_CONFIG, BOOKS: BOOKS, TEXT: TEXT, parseLocation: parseLocation, figureNumber: figureNumber,
      figureLabel: figureLabel, chapterOf: chapterOf, today: today, figureUrl: figureUrl,
      bookCitation: bookCitation, citations: citations, idFromNumber: idFromNumber, tierSpec: tierSpec, srcExcluded: srcExcluded, citationText: citationText, formLink: formLink
    };
  }
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  /* ---------- ブラウザー側 ---------- */

  var loc = parseLocation(location.pathname);
  if (!loc) return;
  var EN = loc.book.en;
  var T = EN ? TEXT.en : TEXT.ja;

  function injectStyle() {
    if (document.getElementById('fu-style')) return;
    var st = document.createElement('style');
    st.id = 'fu-style';
    st.textContent =
      'figure[id]{scroll-margin-top:4rem;}' +
      '.fu-btn{font:inherit;font-size:.78em;padding:.05em .7em;margin-left:.5em;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;opacity:.7;cursor:pointer;vertical-align:baseline;}' +
      '.fu-btn:hover,.fu-btn:focus-visible{opacity:1;}' +
      '.fu-dialog{width:min(36rem,92vw);max-width:92vw;padding:0;border:1px solid #ccd;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.15);color:#222;background:#fff;box-sizing:border-box;}' +
      '.fu-dialog::backdrop{background:rgba(0,0,0,.35);}' +
      '.fu-inner{padding:1.2rem 1.4rem;box-sizing:border-box;max-height:88vh;overflow:auto;}' +
      '.fu-dialog h2{font-size:1.15rem;margin:0 0 .6rem;}' +
      '.fu-dialog h3{font-size:.95rem;margin:1rem 0 .4rem;}' +
      '.fu-dialog p{margin:.4rem 0;line-height:1.7;font-size:.95rem;}' +
      '.fu-cite{white-space:pre-wrap;overflow-wrap:anywhere;background:#f5f6f8;padding:.7rem .8rem;border-radius:8px;font-size:.9em;line-height:1.6;user-select:all;}' +
      '.fu-actions{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin-top:1rem;}' +
      '.fu-act{font:inherit;font-size:.9rem;padding:.4em 1em;border:1px solid #889;border-radius:8px;background:#fff;color:#223;cursor:pointer;text-decoration:none;display:inline-block;}' +
      '.fu-act:hover{background:#eef0f5;}' +
      '.fu-act[disabled],.fu-act[aria-disabled="true"]{opacity:.55;cursor:not-allowed;}' +
      '.fu-copy{margin-top:.5rem;}' +
      '.fu-link{display:block;margin-top:.9rem;font-size:.9rem;}' +
      '.fu-copyright{font-size:.8em;opacity:.75;margin:2rem 0 1rem;text-align:center;}' +
      '@media print{.fu-btn,.fu-dialog{display:none !important;}}';
    document.head.appendChild(st);
  }

  var dialog = null;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function copyText(text) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* 何もしない */ }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) {
      return navigator.clipboard.writeText(text).catch(function () { fallback(); });
    }
    fallback();
    return Promise.resolve();
  }

  function getInfo(fig) {
    var cap = fig.querySelector('figcaption');
    var num = figureNumber(cap ? cap.textContent : '', EN);
    var id = fig.id;
    return {
      en: EN, key: loc.book.key, folder: loc.folder, file: loc.file, id: id,
      title: loc.book.title, year: loc.book.year,
      chapter: chapterOf(document.title, EN),
      label: figureLabel(num, id, EN),
      url: figureUrl(loc.folder, loc.file, id),
      doi: FU_CONFIG.doi[loc.book.key] || '',
      date: today()
    };
  }

  function openDialog(fig) {
    var o = getInfo(fig);
    if (!dialog) {
      dialog = el('dialog', 'fu-dialog');
      dialog.addEventListener('click', function (ev) { if (ev.target === dialog) dialog.close(); });
      document.body.appendChild(dialog);
    }
    while (dialog.firstChild) dialog.removeChild(dialog.firstChild);
    var inner = el('div', 'fu-inner');
    inner.appendChild(el('h2', '', T.head(o.label)));
    inner.appendChild(el('p', '', T.body));
    inner.appendChild(el('h3', '', T.sub));
    var text = citationText(citations(o, FU_CONFIG));
    inner.appendChild(el('div', 'fu-cite', text));
    var spec = tierSpec(o, FU_CONFIG);
    if (spec && spec.dataNote) inner.appendChild(el('p', 'fu-datanote', T.dataNote));
    var copy = el('button', 'fu-act fu-copy', T.copy);
    copy.type = 'button';
    var timer = null;
    copy.addEventListener('click', function () {
      copyText(text).then(function () {
        copy.textContent = T.copied;
        clearTimeout(timer);
        timer = setTimeout(function () { copy.textContent = T.copy; }, 2000);
      });
    });
    inner.appendChild(copy);
    var rv = EN ? FU_CONFIG.review.en : FU_CONFIG.review.ja;
    if (rv) inner.appendChild(el('p', 'fu-review', T.review + rv));

    var actions = el('div', 'fu-actions');
    var href = formLink(FU_CONFIG, o);
    if (href) {
      var reg = el('button', 'fu-act', T.reg);
      reg.type = 'button';
      reg.addEventListener('click', function () { window.open(href, '_blank', 'noopener'); });
      actions.appendChild(reg);
    } else {
      var pend = el('button', 'fu-act', T.pending);
      pend.type = 'button';
      pend.disabled = true;
      actions.appendChild(pend);
    }
    var close = el('button', 'fu-act', T.close);
    close.type = 'button';
    close.addEventListener('click', function () { dialog.close(); });
    actions.appendChild(close);
    inner.appendChild(actions);
    var a = el('a', 'fu-link', T.linkText);
    a.href = T.linkHref;
    inner.appendChild(a);
    dialog.appendChild(inner);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  }

  var assigned = {};   // 付けた id → true
  var skipped = typeof WeakSet !== "undefined" ? new WeakSet() : null;

  // id の無い図に，図番号から id を付ける．付けられない図は何もしない．
  function assignIds() {
    var figs = document.querySelectorAll('figure');
    for (var i = 0; i < figs.length; i++) {
      var fig = figs[i];
      if (fig.id || (skipped && skipped.has(fig))) continue;
      var cap = fig.querySelector('figcaption');
      if (!cap) continue;
      var id = idFromNumber(figureNumber(cap.textContent, EN));
      if (!id) continue;
      if (document.getElementById(id)) {
        if (skipped) skipped.add(fig);
        if (window.console && console.warn) console.warn('figure-use: id "' + id + '" は 1 ページに重なるので，この図には付けません．');
        continue;
      }
      fig.id = id;
      assigned[id] = true;
    }
  }

  // 読者が自分でスクロールしたら，それ以後は図へ戻さない．
  var userScrolled = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
    window.addEventListener(ev, function () { userScrolled = true; }, { passive: true, once: true });
  });

  function scrollToHash() {
    if (userScrolled) return;
    var h = (location.hash || '').replace(/^#/, '');
    try { h = decodeURIComponent(h); } catch (e) { /* そのまま */ }
    if (!h || !assigned[h]) return;
    var t = document.getElementById(h);
    if (!t || !t.scrollIntoView) return;
    // なめらかなスクロール（CSS の scroll-behavior: smooth）が 2 回重なると図を通り過ぎるので，瞬時に移る．
    try { t.scrollIntoView({ behavior: 'instant', block: 'start' }); }
    catch (e) { t.scrollIntoView(); }
  }

  function figureExcluded(fig, o) {
    var spec = tierSpec(o, FU_CONFIG);
    if (spec && spec.tier === 'excluded') return true;
    var imgs = fig.querySelectorAll('img'), srcs = [];
    for (var i = 0; i < imgs.length; i++) srcs.push(imgs[i].getAttribute('src'));
    return srcExcluded(srcs, FU_CONFIG);
  }

  function addButtons() {
    injectStyle();
    assignIds();
    var figs = document.querySelectorAll('figure[id]');
    for (var i = 0; i < figs.length; i++) {
      (function (fig) {
        var cap = fig.querySelector('figcaption');
        if (!cap || cap.querySelector('.fu-btn')) return;
        if (figureExcluded(fig, getInfo(fig))) return;
        var b = el('button', 'fu-btn', T.btn);
        b.type = 'button';
        b.setAttribute('aria-haspopup', 'dialog');
        b.addEventListener('click', function () { openDialog(fig); });
        cap.appendChild(b);
      })(figs[i]);
    }
  }

  function addCopyright() {
    if (loc.file !== 'index.html' || document.getElementById('fu-copyright')) return;
    var host = document.querySelector('main') || document.body;
    var p = el('p', 'fu-copyright');
    p.id = 'fu-copyright';
    p.innerHTML = T.copyright;
    host.appendChild(p);
  }

  function afterMathJax() {
    try {
      if (window.MathJax && window.MathJax.startup && window.MathJax.startup.promise) {
        window.MathJax.startup.promise.then(function () { addButtons(); scrollToHash(); }, function () {});
      }
    } catch (e) { /* 何もしない */ }
  }

  function start() {
    addButtons();
    scrollToHash();
    addCopyright();
    afterMathJax();
    window.addEventListener('load', function () { addButtons(); afterMathJax(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

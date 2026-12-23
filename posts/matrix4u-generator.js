/* Matrix4U Post Generator — add-on. Βάλε πριν το </body>:  <script src="matrix4u-generator.js"></script> */
(function () {
  const css = `
  .gen-panel{width:100%;max-width:980px;background:var(--bg-card);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:20px;margin-bottom:30px;box-sizing:border-box}
  .gen-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px}
  .gen-field{display:flex;flex-direction:column;gap:6px;font-size:.74rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.4px}
  .gen-field.wide{grid-column:1/-1}
  .gen-field select,.gen-field input,.gen-field textarea{background:#050810;color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:6px;padding:10px 12px;font-family:'Montserrat',sans-serif;font-size:.85rem;font-weight:600;text-transform:none;letter-spacing:0;outline:none}
  .gen-field select:focus,.gen-field input:focus,.gen-field textarea:focus{border-color:var(--primary)}
  .gen-field textarea{resize:vertical;min-height:60px}
  .gen-actions{display:flex;gap:12px;justify-content:center;margin-top:18px;flex-wrap:wrap}
  .gen-caption{width:100%;max-width:360px;display:flex;flex-direction:column;gap:6px}
  .gen-caption textarea{background:#050810;color:#cbd5e1;border:1px solid rgba(255,255,255,.12);border-radius:6px;padding:8px 10px;font-family:'Montserrat',sans-serif;font-size:.74rem;min-height:84px;resize:vertical;box-sizing:border-box}
  .gen-caption .tool-btn{justify-content:center}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const SV = {
    site: { icon: 'fa-laptop-code', hl: 'ΙΣΤΟΣΕΛΙΔΑ', tag: '#ιστοσελίδα #webdesign #κατασκευήιστοσελίδων',
      desc: ['Σύγχρονη, γρήγορη και mobile-friendly ιστοσελίδα στα μέτρα της επιχείρησής σου.', 'Φτιάχνουμε το site που θα σε κάνει να ξεχωρίσεις από τον ανταγωνισμό.'],
      feats: [['fa-mobile-alt', '100% Mobile Friendly'], ['fa-bolt', 'Υψηλή ταχύτητα φόρτωσης'], ['fa-search', 'SEO για να σε βρίσκουν στη Google'], ['fa-paint-brush', 'Custom σχεδιασμός']] },
    qr: { icon: 'fa-qrcode', hl: 'QR MENU', tag: '#QRmenu #εστίαση #καφέ #restaurant',
      desc: ['Ψηφιακός κατάλογος που ανοίγει με ένα σκανάρισμα και αλλάζει σε δευτερόλεπτα.', 'Άλλαξε τιμές και πιάτα όποτε θέλεις, χωρίς νέες εκτυπώσεις.'],
      feats: [['fa-sync-alt', 'Άμεση αλλαγή τιμών & προϊόντων'], ['fa-language', 'Υποστήριξη πολλών γλωσσών'], ['fa-print', 'Χωρίς έξοδα εκτύπωσης'], ['fa-sliders-h', 'Εύκολο Admin Panel']] },
    tools: { icon: 'fa-cogs', hl: 'CUSTOM ΕΡΓΑΛΕΙΑ', tag: '#αυτοματοποίηση #κρατήσεις #επιχείρηση',
      desc: ['Αυτοματοποίησε τη δουλειά σου με εργαλεία φτιαγμένα ειδικά για την επιχείρησή σου.', 'Ραντεβού, κρατήσεις και emails, όλα σε ένα σύστημα.'],
      feats: [['fa-calendar-check', 'Online ραντεβού & κρατήσεις'], ['fa-star', 'Εμφάνιση Google κριτικών'], ['fa-envelope-open-text', 'Αυτόματα emails'], ['fa-sliders-h', 'Admin Editor']] },
    all: { icon: 'fa-rocket', hl: 'MATRIX4U', tag: '#Matrix4U #ιστοσελίδα #QRmenu',
      desc: ['Ιστοσελίδες, QR menus και custom εργαλεία για κάθε επιχείρηση.', 'Ό,τι χρειάζεται η επιχείρησή σου για να βγει online.'],
      feats: [['fa-laptop-code', 'Ιστοσελίδες & e-shops'], ['fa-qrcode', 'Ψηφιακά QR menus'], ['fa-cogs', 'Custom εργαλεία'], ['fa-headset', 'Συνεχής υποστήριξη']] }
  };
  const HOOKS = {
    pro: ['ΑΝΑΒΑΘΜΙΣΕ ΤΗΝ ΕΠΙΧΕΙΡΗΣΗ ΣΟΥ ΜΕ', 'Η ΕΠΑΓΓΕΛΜΑΤΙΚΗ ΛΥΣΗ:', 'ΨΗΦΙΑΚΗ ΠΑΡΟΥΣΙΑ ΜΕ'],
    friendly: ['ΕΛΑ ΝΑ ΦΤΙΑΞΟΥΜΕ ΜΑΖΙ', 'ΗΡΘΕ Η ΩΡΑ ΓΙΑ', 'ΣΟΥ ΤΟ ΚΑΝΟΥΜΕ ΕΥΚΟΛΟ:'],
    bold: ['ΟΙ ΠΕΛΑΤΕΣ ΣΕ ΨΑΧΝΟΥΝ ONLINE.', 'ΜΗΝ ΧΑΝΕΙΣ ΑΛΛΟ ΧΡΟΝΟ.', 'ΔΕΝ ΥΠΑΡΧΕΙΣ; ΔΕΝ ΥΠΑΡΧΕΙ ΠΕΛΑΤΗΣ.']
  };
  const AUD = { all: '', food: 'Για καφετέριες, εστιατόρια & bars', shops: 'Για καταστήματα & e-shops', pros: 'Για επαγγελματίες & ελεύθερους επαγγελματίες' };
  const GOAL = {
    awareness: { foot: 'matrix4uwebsolution.com', icon: 'fa-globe', cta: 'Δες περισσότερα στο site μας.' },
    offer: { foot: 'Ζήτησε προσφορά • link in bio', icon: 'fa-tag', cta: 'Ζήτησε δωρεάν προσφορά.' },
    contact: { foot: 'Στείλε μας DM τώρα', icon: 'fa-paper-plane', cta: 'Στείλε μας μήνυμα.' },
    trust: { foot: 'Πληρώνεις μόνο στην παράδοση', icon: 'fa-shield-alt', cta: 'Πληρώνεις μόνο στην παράδοση.' }
  };
  const TRUST = [['fa-check-double', 'Πρώτα ελέγχεις, μετά πληρώνεις'], ['fa-ban', 'Καμία κρυφή χρέωση']];
  const CLS = { tiktok: 'tiktok-slide', instagram: 'insta-slide', facebook: 'fb-slide' };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const $ = id => document.getElementById(id);

  // ---- UI injection ----
  const tabs = document.querySelector('.platform-tabs');
  const btn = document.createElement('button');
  btn.className = 'tab-btn custom-tab-btn';
  btn.innerHTML = '<i class="fas fa-dice"></i> Generator <small>(4 ιδέες)</small>';
  btn.onclick = function () { switchPlatform('generator', this); };
  tabs.appendChild(btn);

  const sec = document.createElement('div');
  sec.className = 'platform-section'; sec.id = 'section-generator';
  const opts = (o) => Object.entries(o).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
  sec.innerHTML = `
    <div class="section-info"><i class="fas fa-dice"></i> <strong>Post Generator</strong> — διάλεξε φίλτρα, πάτα Δημιουργία και πάρε 4 διαφορετικά posts</div>
    <div class="gen-panel"><div class="gen-grid">
      <label class="gen-field">Υπηρεσία<select id="g-service">${opts({ site: 'Ιστοσελίδα', qr: 'QR Menu', tools: 'Custom εργαλεία', all: 'Όλες οι υπηρεσίες' })}</select></label>
      <label class="gen-field">Στόχος<select id="g-goal">${opts({ awareness: 'Αναγνωρισιμότητα', offer: 'Προσφορά / Πωλήσεις', contact: 'Επικοινωνία (DM)', trust: 'Εμπιστοσύνη' })}</select></label>
      <label class="gen-field">Κοινό<select id="g-aud">${opts({ all: 'Όλες οι επιχειρήσεις', food: 'Εστίαση', shops: 'Καταστήματα', pros: 'Επαγγελματίες' })}</select></label>
      <label class="gen-field">Ύφος<select id="g-tone">${opts({ pro: 'Επαγγελματικό', friendly: 'Φιλικό', bold: 'Δυναμικό / Urgent' })}</select></label>
      <label class="gen-field">Πλατφόρμα<select id="g-fmt">${opts({ tiktok: 'TikTok / Story (9:16)', instagram: 'Instagram (4:5)', facebook: 'Facebook (1:1)' })}</select></label>
      <label class="gen-field">Προσφορά (προαιρετικό)<input id="g-offer" placeholder="π.χ. -20% ή Από 60€"></label>
      <label class="gen-field wide">Δικός σου τίτλος (προαιρετικό) — χώρισε με | το χρωματιστό κομμάτι<input id="g-title" placeholder="π.χ. ΤΟ ΜΑΓΑΖΙ ΣΟΥ ΣΤΟ GOOGLE | ΣΕ 7 ΗΜΕΡΕΣ"></label>
      <label class="gen-field wide">Δικό σου μήνυμα (προαιρετικό)<textarea id="g-desc" placeholder="Γράψε τι θέλεις να λέει το post..."></textarea></label>
    </div>
    <div class="gen-actions">
      <button class="download-btn" onclick="genPosts()"><i class="fas fa-wand-magic-sparkles"></i> Δημιουργία 4 Posts</button>
      <button class="tool-btn" onclick="genPosts()"><i class="fas fa-rotate"></i> Άλλες 4 ιδέες</button>
    </div></div>
    <div class="cards-wrapper" id="wrapper-generator"></div>`;
  $('section-custom').after(sec);

  // ---- Generator ----
  function wrap(inner, cls, n, caption) {
    const id = 'gen-' + Date.now() + '-' + n, d = document.createElement('div');
    d.className = 'card-container';
    d.innerHTML = `<div class="social-slide ${cls}" id="${id}" contenteditable="true">${inner}</div>
      <div class="card-actions-bar">
        <button class="download-btn" onclick="downloadSlide('${id}','Matrix4U-Generator-${n}.png')"><i class="fas fa-download"></i> Λήψη Post ${n} (HD)</button>
        <button class="delete-btn" onclick="removeSlide(this)" title="Διαγραφή κάρτας"><i class="fas fa-trash"></i></button>
      </div>` + (caption ? `<div class="gen-caption"><textarea>${esc(caption)}</textarea>
        <button class="tool-btn" onclick="const t=this.previousElementSibling;t.select();navigator.clipboard.writeText(t.value);this.innerHTML='<i class=\\'fas fa-check\\'></i> Αντιγράφηκε'"><i class="fas fa-copy"></i> Αντιγραφή caption</button></div>` : '');
    return d;
  }
  const top = n => `<div class="slide-top"><div class="brand-logo">Matrix<span>4U</span></div><div class="slide-badge">${n}</div></div>`;
  const foot = (g, extra) => `<div class="slide-footer"><i class="fas ${g.icon}"></i><span>${esc(extra || g.foot)}</span></div>`;
  const title = (a, b) => `<h2 class="slide-title">${esc(a)}<br><span class="highlight">${esc(b)}</span></h2>`;
  const items = f => `<div class="feature-list">${f.map(x => `<div class="feature-item"><i class="fas ${x[0]}"></i><span>${esc(x[1])}</span></div>`).join('')}</div>`;

  window.genPosts = function () {
    const sv = SV[$('g-service').value], g = GOAL[$('g-goal').value], aud = AUD[$('g-aud').value];
    const tone = $('g-tone').value, fmt = $('g-fmt').value, cls = CLS[fmt];
    const offer = $('g-offer').value.trim(), ct = $('g-title').value.trim(), cd = $('g-desc').value.trim();
    const [t1, t2] = ct ? ct.split('|').map(s => s.trim()) : [pick(HOOKS[tone]), sv.hl];
    const desc = cd || pick(sv.desc);
    const feats = shuf(sv.feats.concat($('g-goal').value === 'trust' ? TRUST : [])).slice(0, 3);
    const hero = `${top('1 / 4')}<div class="slide-body"><i class="fas ${sv.icon} glow-icon"></i>${title(t1, t2 || sv.hl)}<p class="slide-desc">${esc(desc)}</p>${aud ? `<p class="slide-desc" style="margin-top:8px;color:var(--primary);font-weight:700">${esc(aud)}</p>` : ''}</div>${foot(g)}`;
    const list = `${top('2 / 4')}<div class="slide-body">${title('ΓΙΑΤΙ ΝΑ ΕΠΙΛΕΞΕΙΣ', 'MATRIX4U;')}${items(feats)}</div>${foot(g)}`;
    const off = `${top('3 / 4')}<div class="slide-body"><i class="fas fa-tag glow-icon"></i>${title(offer ? 'ΕΙΔΙΚΗ ΠΡΟΣΦΟΡΑ' : 'ΖΗΤΗΣΕ ΔΩΡΕΑΝ', offer || 'ΠΡΟΣΦΟΡΑ')}<p class="slide-desc">${esc(g.cta)} Χωρίς καμία δέσμευση, με <strong>${esc(sv.hl)}</strong> στα μέτρα σου.</p></div>${foot(g)}`;
    const steps = ['Επιλέγεις ' + (sv.hl === 'MATRIX4U' ? 'την υπηρεσία' : sv.hl), 'Σχεδιάζουμε στα μέτρα σου', 'Βγαίνεις online!'];
    const how = `${top('4 / 4')}<div class="slide-body">${title('ΠΩΣ ΞΕΚΙΝΑΣ;', '3 ΑΠΛΑ ΒΗΜΑΤΑ')}<div class="feature-list">${steps.map((s, i) => `<div class="feature-item"><div class="step-num">${i + 1}</div><span>${esc(s)}</span></div>`).join('')}</div></div>${foot(g)}`;
    const cap = (h) => `${h}\n\n${desc}\n${g.cta}\n\n${sv.tag} #Matrix4U`;
    const w = $('wrapper-generator'); w.innerHTML = '';
    [[hero, cap(`${t1} ${t2 || ''}`.trim())], [list, cap('Γιατί να επιλέξεις Matrix4U;')], [off, cap(offer ? 'Ειδική προσφορά: ' + offer : 'Ζήτησε δωρεάν προσφορά')], [how, cap('Πώς ξεκινάς σε 3 απλά βήματα')]]
      .forEach((p, i) => w.appendChild(wrap(p[0], cls, i + 1, p[1])));
    updateBadges('generator');
  };

  // "Νέα Κάρτα" να δουλεύει και στο Generator
  const origAdd = window.addNewSlide;
  window.addNewSlide = function () {
    if (currentPlatform !== 'generator') return origAdd();
    const g = GOAL.awareness;
    $('wrapper-generator').appendChild(wrap(`${top('NEW')}<div class="slide-body"><i class="fas fa-star glow-icon"></i>${title('ΤΙΤΛΟΣ', 'ΝΕΟΥ POST')}<p class="slide-desc">Κάνε κλικ εδώ για να γράψεις το κείμενο του νέου σου post!</p></div>${foot(g)}`, CLS[$('g-fmt').value], Date.now() % 1000));
    updateBadges('generator');
  };
})();
/* ══════════════════════════════════════════
   script.js – UKM Musik UMY Member Card
   DOM Generator
   ══════════════════════════════════════════ */

/* ── Helpers ────────────────────────────── */
const $ = id => document.getElementById(id);
const val = id => $(id).value.trim();

function initials(name) {
  return name.split(' ').slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('');
}

/* ── ID Generator ───────────────────────── */
function genID(nim, angkatan) {
  const base = (nim || '000').slice(-5);
  const yr   = angkatan || new Date().getFullYear();
  return `UKM-MUS-${yr}-${base}`;
}

/* ── XSS Escape ─────────────────────────── */
function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ── Toast Notification ─────────────────── */
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.style.cssText = `
      position:fixed;bottom:28px;left:50%;transform:translateX(-50%) translateY(80px);
      background:#EF4444;color:#fff;padding:9px 20px;border-radius:8px;
      font-size:13px;font-family:'DM Sans',sans-serif;z-index:999;
      transition:transform .3s cubic-bezier(.22,1,.36,1),opacity .3s;
      opacity:0;pointer-events:none;
    `;
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.transform = 'translateX(-50%) translateY(0)';
  t.style.opacity = '1';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.transform = 'translateX(-50%) translateY(80px)';
    t.style.opacity = '0';
  }, 2400);
}

/* ── Shake + Highlight Input Error ─────── */
function shake(id, msg) {
  const el = $(id);
  el.style.borderColor = '#EF4444';
  el.focus();
  el.animate([
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(4px)' },
    { transform: 'translateX(-3px)' },
    { transform: 'translateX(3px)' },
    { transform: 'translateX(0)' }
  ], { duration: 320 });
  setTimeout(() => el.style.borderColor = '', 1200);
  showToast(msg);
}

/* ── Build Card HTML String ─────────────── */
function buildCardHTML({ nama, nim, prodi, angkatan, instrumen, jabatan, masa, fotoURL, id, ini }) {
  const barcode = [2,1,3,1,2,1,2,3,1,2,1,3,2,1]
    .map(w => `<div style="width:${w}px;height:24px;background:var(--gold-dark);border-radius:1px;"></div>`)
    .join('');

  const staffLines = [0,8,16,24,32]
    .map(y => `<line x1="0" y1="${y}" x2="90" y2="${y}" stroke="#C9A84C" stroke-width="1"/>`)
    .join('');

  const avatarContent = fotoURL
    ? `<img src="${escHtml(fotoURL)}" alt="${escHtml(nama)}" onerror="this.parentNode.innerHTML='${ini}'" />`
    : ini;

  return `
    <!-- Gold header bar -->
    <div class="card-header">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" class="flex-shrink-0">
        <circle cx="14" cy="14" r="13" stroke="#1A1208" stroke-width="1"/>
        <text x="14" y="19" text-anchor="middle" font-family="Playfair Display"
              font-size="8" font-weight="900" fill="#1A1208">UMY</text>
      </svg>
      <div class="flex flex-col leading-tight">
        <span style="font-family:'Playfair Display',serif;font-weight:900;font-size:13px;
                     color:#1A1208;letter-spacing:.04em;">UKM MUSIK UMY</span>
        <span style="font-size:9px;color:#5A3E0A;letter-spacing:.12em;text-transform:uppercase;">
          Universitas Muhammadiyah Yogyakarta
        </span>
      </div>
      <span style="margin-left:auto;font-size:9px;font-family:'DM Mono',monospace;
                   color:#5A3E0A;letter-spacing:.08em;">KARTU ANGGOTA</span>
    </div>

    <!-- Body -->
    <div class="px-5 pt-4 pb-5 relative">

      <!-- Avatar + info -->
      <div class="flex items-start gap-4 mb-3">
        <div class="avatar-wrap flex-shrink-0">
          <div class="avatar-inner">${avatarContent}</div>
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <span class="status-dot"></span>
            <span style="font-size:9px;color:#4ADE80;font-family:'DM Mono',monospace;letter-spacing:.1em;">AKTIF</span>
          </div>
          <h3 style="font-family:'Playfair Display',serif;font-weight:700;font-size:16px;
                     color:#F5EDD6;line-height:1.2;" class="mb-1">${escHtml(nama)}</h3>
          <span class="instrument-badge">${escHtml(instrumen)}</span>
        </div>
      </div>

      <div class="gold-divider"></div>

      <!-- Detail grid -->
      <div class="grid grid-cols-2 gap-x-4 gap-y-2 text-xs mb-3">
        <div>
          <span style="color:var(--muted);font-size:10px;text-transform:uppercase;letter-spacing:.07em;">NIM</span>
          <p class="mono font-medium" style="color:var(--cream)">${escHtml(nim)}</p>
        </div>
        <div>
          <span style="color:var(--muted);font-size:10px;text-transform:uppercase;letter-spacing:.07em;">Angkatan</span>
          <p class="mono font-medium" style="color:var(--cream)">${escHtml(angkatan) || '—'}</p>
        </div>
        <div class="col-span-2">
          <span style="color:var(--muted);font-size:10px;text-transform:uppercase;letter-spacing:.07em;">Program Studi</span>
          <p style="color:var(--cream)">${escHtml(prodi)}</p>
        </div>
        <div>
          <span style="color:var(--muted);font-size:10px;text-transform:uppercase;letter-spacing:.07em;">Jabatan</span>
          <p style="color:var(--gold-light);font-weight:500;">${escHtml(jabatan)}</p>
        </div>
        <div>
          <span style="color:var(--muted);font-size:10px;text-transform:uppercase;letter-spacing:.07em;">Berlaku s/d</span>
          <p style="color:var(--cream)">31 Des ${escHtml(String(masa))}</p>
        </div>
      </div>

      <div class="gold-divider"></div>

      <!-- ID + Barcode -->
      <div class="flex items-center justify-between mt-2">
        <div>
          <span style="color:var(--muted);font-size:9px;letter-spacing:.1em;text-transform:uppercase;">ID Keanggotaan</span>
          <p class="id-stamp mt-0.5">${escHtml(id)}</p>
        </div>
        <div class="flex gap-0.5 opacity-30" aria-hidden="true">${barcode}</div>
      </div>

      <!-- Musical staff deco -->
      <svg class="staff-deco" viewBox="0 0 90 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${staffLines}
        <text x="10" y="36" font-size="40" fill="#C9A84C" font-family="serif">𝄞</text>
      </svg>

    </div>
  `;
}

/* ── Main Generator ─────────────────────── */
function generateCard() {
  const nama      = val('f-nama');
  const nim       = val('f-nim');
  const prodi     = val('f-prodi');
  const angkatan  = val('f-angkatan');
  const instrumen = val('f-instrumen');
  const jabatan   = val('f-jabatan');
  const masa      = val('f-masa') || new Date().getFullYear() + 1;
  const fotoURL   = val('f-foto');

  /* Validasi */
  if (!nama)      return shake('f-nama',     'Nama wajib diisi!');
  if (!nim)       return shake('f-nim',       'NIM wajib diisi!');
  if (!prodi)     return shake('f-prodi',     'Prodi wajib diisi!');
  if (!instrumen) return shake('f-instrumen', 'Instrumen wajib dipilih!');
  if (!jabatan)   return shake('f-jabatan',   'Jabatan wajib dipilih!');

  const id  = genID(nim, angkatan);
  const ini = initials(nama);

  /* Buat elemen kartu */
  const card = document.createElement('div');
  card.className = 'member-card card-animate';
  card.innerHTML = buildCardHTML({ nama, nim, prodi, angkatan, instrumen, jabatan, masa, fotoURL, id, ini });

  /* Inject ke output */
  const out   = $('card-output');
  const empty = $('empty-state');
  if (empty) empty.remove();

  const prev = out.querySelector('.member-card');
  if (prev) prev.remove();

  out.prepend(card);

  /* Tombol cetak */
  let printBtn = $('btn-print-ext');
  if (!printBtn) {
    printBtn = document.createElement('button');
    printBtn.id        = 'btn-print-ext';
    printBtn.className = 'btn-print no-print';
    printBtn.textContent = '🖨 Cetak Kartu';
    printBtn.onclick   = () => window.print();
    out.appendChild(printBtn);
  }

  /* Re-trigger animasi */
  card.classList.remove('card-animate');
  void card.offsetWidth;
  card.classList.add('card-animate');
}

/* ── Keyboard Shortcut (Ctrl/Cmd + Enter) ─ */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) generateCard();
});

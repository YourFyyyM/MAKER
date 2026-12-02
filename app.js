(() => {
  const D = window.MAKER_DATA;

  const state = {
    screen: 'A01',
    role: 'guest', // 'guest' | 'buyer' | 'provider'
    selectedServiceId: 'svc-logo',
    searchQuery: '',
    selectedCategory: 'Semua',
    sortBy: 'relevan',
    paymentMethod: 'QRIS',
    orderBrief: '',
    activeChatId: 'chat-rina',
    providerOrderTab: 'Semua',
    withdrawAmount: 1000000,
    withdrawDest: 'BCA',
    billingCycle: 'monthly', // 'monthly' | 'annual'
    selectedPlan: 'Pro',
    boostServiceId: 'svc-logo',
    boostDays: 7,
    reviewRating: 5,
    reviewTags: ['Tepat waktu', 'Hasil rapi'],
    notifPrefs: { pesanan: true, pesan: true, promo: false },
    mobileMenuOpen: false,
  };

  // --- Helpers ---
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  const getService = (id = state.selectedServiceId) => D.services.find((s) => s.id === id) || D.services[0];

  function iconSvg(name, size = 20) {
    const p = {
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
      bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
      menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
      image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
      video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3z"/>',
      cam: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
      slide: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
      web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
      code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/>',
      pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
      mega: '<path d="m3 11 18-5v12L3 14v-3Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
      check: '<path d="m5 12 5 5L20 7"/>',
      alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
      clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
      upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[name] || p.image}</svg>`;
  }

  function thumbIllustration(svc) {
    return `
      <div class="service-thumb" style="background: linear-gradient(135deg, ${svc.accent}18, ${svc.accent}36);">
        ${svc.pro ? '<span class="chip chip-pro service-thumb-badge">Pro</span>' : ''}
        <svg width="120" height="76" viewBox="0 0 120 76" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="112" height="64" rx="10" fill="#FFFFFF" stroke="${svc.accent}" stroke-opacity="0.25"/>
          <rect x="14" y="16" width="38" height="24" rx="6" fill="${svc.accent}" fill-opacity="0.18"/>
          <rect x="60" y="18" width="44" height="8" rx="4" fill="${svc.accent}" fill-opacity="0.85"/>
          <rect x="60" y="32" width="32" height="6" rx="3" fill="#4A5878" fill-opacity="0.3"/>
          <rect x="14" y="48" width="90" height="10" rx="5" fill="${svc.accent}" fill-opacity="0.12"/>
        </svg>
      </div>`;
  }

  function renderServiceCard(svc) {
    return `
      <article class="service-card card-link" data-go="B02" data-svc="${svc.id}" tabindex="0" role="button" aria-label="${esc(svc.title)}">
        ${thumbIllustration(svc)}
        <div class="service-body">
          <div class="service-seller">
            <span class="avatar-circle" style="width:26px;height:26px;font-size:11px;background:${svc.accent}">${esc(svc.initials)}</span>
            <span>${esc(svc.seller)}</span>
            <span style="margin-left:auto;color:var(--ink)">★ ${svc.rating.toFixed(1).replace('.', ',')} <span class="t-muted">(${svc.reviews})</span></span>
          </div>
          <h3 class="t-card">${esc(svc.title)}</h3>
          <div class="t-xs t-muted">${esc(svc.category)} · ${svc.days} hari · ${esc(svc.revisions)}</div>
          <div class="service-foot">
            <div>
              <div class="t-xs t-muted">Mulai dari</div>
              <div class="price">${rp(svc.price)}</div>
            </div>
            <span class="btn btn-secondary btn-sm">Lihat</span>
          </div>
        </div>
      </article>`;
  }

  function renderStepper(steps, activeIndex) {
    return `<div class="stepper">${steps.map((label, i) => {
      const cls = i < activeIndex ? 'is-done' : i === activeIndex ? 'is-active' : '';
      return `<div class="stepper-item ${cls}"><span class="stepper-dot">${i < activeIndex ? '✓' : i + 1}</span><span>${esc(label)}</span></div>`;
    }).join('<span class="t-muted" aria-hidden="true">›</span>')}</div>`;
  }

  // --- Navigation & Layout Chrome ---
  function detectMode(id) {
    if (id.startsWith('D') || id.startsWith('G')) return 'provider';
    if (id === 'A01' || id.startsWith('A0') || id === 'B01' || id === 'F01') {
      return state.role === 'provider' ? 'provider' : state.role === 'buyer' ? 'buyer' : 'guest';
    }
    return 'buyer';
  }

  function renderHeader() {
    const mode = detectMode(state.screen);
    const links = mode === 'provider'
      ? [
          { label: 'Dashboard', go: 'D01' },
          { label: 'Jasa Saya', go: 'D02' },
          { label: 'Pesanan', go: 'D03' },
          { label: 'Pendapatan', go: 'D05' },
          { label: 'Premium', go: 'G01' },
        ]
      : mode === 'buyer'
      ? [
          { label: 'Beranda', go: 'A01' },
          { label: 'Jelajahi Jasa', go: 'B01' },
          { label: 'Pesanan Saya', go: 'B08' },
          { label: 'Pesan', go: 'B10' },
          { label: 'Premium', go: 'G01' },
        ]
      : [
          { label: 'Beranda', go: 'A01' },
          { label: 'Jelajahi Jasa', go: 'B01' },
          { label: 'Cara Kerja', go: 'A01#cara-kerja' },
          { label: 'Jadi Penyedia', go: 'A03' },
          { label: 'Premium', go: 'G01' },
        ];

    const navHtml = links.map((l) => {
      const active = l.go === state.screen ? 'is-active' : '';
      return `<a href="#${l.go}" class="nav-link ${active}" data-nav="${l.go}">${esc(l.label)}</a>`;
    }).join('');

    const rightHtml = mode === 'guest'
      ? `<div class="nav-actions">
           <button type="button" class="btn btn-secondary btn-sm desktop-only" data-go="A02">Masuk</button>
           <button type="button" class="btn btn-primary btn-sm desktop-only" data-go="A03">Daftar</button>
           <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-label="Menu">${iconSvg('menu')}</button>
         </div>`
      : `<div class="nav-actions">
           <button type="button" class="icon-btn" id="open-notif-btn" aria-label="Notifikasi">
             ${iconSvg('bell')}
             <span class="notif-dot"></span>
           </button>
           <button type="button" class="avatar-btn" id="open-account-btn" aria-label="Menu Akun">
             <span class="avatar-circle">${mode === 'provider' ? 'RA' : 'DK'}</span>
             <span class="desktop-only">${mode === 'provider' ? 'Rina Ayu' : 'Dimas K.'}</span>
           </button>
           <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-label="Menu">${iconSvg('menu')}</button>
         </div>`;

    document.getElementById('site-header').innerHTML = `
      <div class="wrap nav-bar">
        <a href="#A01" class="logo" data-go="A01">
          <span class="logo-mark">M</span>
          <span>MaKer</span>
        </a>
        <nav class="nav-links" aria-label="Navigasi utama">${navHtml}</nav>
        ${rightHtml}
      </div>
      ${state.mobileMenuOpen ? `
        <div class="mobile-drawer">
          ${links.map((l) => `<a href="#${l.go}" class="nav-link ${l.go === state.screen ? 'is-active' : ''}" data-nav="${l.go}">${esc(l.label)}</a>`).join('')}
          ${mode === 'guest' ? `<div class="row mt-16"><button class="btn btn-secondary btn-block" data-go="A02">Masuk</button><button class="btn btn-primary btn-block" data-go="A03">Daftar</button></div>` : ''}
        </div>` : ''}`;
  }

  function renderFooter() {
    const full = state.screen === 'A01' || state.screen === 'B01';
    document.getElementById('site-footer').innerHTML = full
      ? `<div class="wrap">
           <div class="footer-grid">
             <div>
               <a href="#A01" class="logo" data-go="A01"><span class="logo-mark">M</span><span>MaKer</span></a>
               <p class="t-sm" style="color:var(--line);margin-top:12px;">Platform jasa berbasis keterampilan yang mempertemukan mahasiswa dan freelancer dengan siapa pun yang butuh jasa digital.</p>
             </div>
             <div>
               <strong>Platform</strong>
               <div class="footer-links">
                 <a href="#B01" data-go="B01">Jelajahi Jasa</a>
                 <a href="#A01" data-go="A01">Cara Kerja</a>
                 <a href="#A03" data-go="A03">Jadi Penyedia</a>
                 <a href="#F01" data-go="F01">Design System</a>
               </div>
             </div>
             <div>
               <strong>Kategori</strong>
               <div class="footer-links">
                 <a href="#B01" data-cat="Desain Grafis">Desain Grafis</a>
                 <a href="#B01" data-cat="Edit Video">Edit Video</a>
                 <a href="#B01" data-cat="Website">Website</a>
               </div>
             </div>
             <div>
               <strong>Bantuan</strong>
               <div class="footer-links">
                 <a href="#E04" data-go="E04">Status Layanan</a>
                 <a href="#C03" data-go="C03">Komplain &amp; Refund</a>
                 <a href="#G01" data-go="G01">MaKer Premium</a>
               </div>
             </div>
           </div>
           <div class="footer-bottom">
             <span>© 2026 MaKer. Dibuat untuk mahasiswa Indonesia.</span>
             <span>Prototipe interaktif dari Figma APP FIX</span>
           </div>
         </div>`
      : `<div class="wrap footer-bottom" style="padding-top:0;">
           <a href="#A01" class="logo" data-go="A01"><span class="logo-mark">M</span><span>MaKer</span></a>
           <span>© 2026 MaKer. Dibuat untuk mahasiswa Indonesia.</span>
         </div>`;
  }

  // --- Screen Renderers ---
  const screens = {
    A01() {
      const featured = D.services[0];
      const picks = D.services.slice(0, 3);
      return `
        <section class="hero">
          <div class="wrap hero-grid">
            <div class="hero-copy">
              <span class="badge-pill">Platform jasa mahasiswa &amp; freelancer</span>
              <h1 class="t-display">Cari jasa digital dari mahasiswa Indonesia</h1>
              <p class="hero-sub">Desain, edit video, website, sampai presentasi. Bayar aman lewat MaKer, uang baru diteruskan setelah hasilnya kamu setujui.</p>
              <form class="search-bar" id="hero-search-form">
                <span class="t-muted">${iconSvg('search')}</span>
                <input type="search" id="hero-search-input" placeholder="Contoh: desain logo, edit video" aria-label="Cari jasa" />
                <button type="submit" class="btn btn-primary">Cari jasa</button>
              </form>
              <div class="popular-row">
                <span class="t-sm t-muted">Populer:</span>
                ${['Desain Logo', 'Edit Video', 'Website', 'Desain PPT'].map((q) =>
                  `<button type="button" class="filter-pill" data-quick-search="${esc(q)}">${esc(q)}</button>`
                ).join('')}
              </div>
            </div>
            <div class="hero-showcase">
              ${renderServiceCard(featured)}
              <div class="escrow-banner">
                <div class="escrow-icon">${iconSvg('shield')}</div>
                <div>
                  <div style="font-weight:700;">Pembayaran ditahan</div>
                  <div class="t-sm t-muted">Dilepas setelah kamu setuju</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="wrap">
          <div class="stats-card">
            <div><div class="stat-num">2.500+</div><div class="stat-label">Penyedia jasa aktif</div></div>
            <div><div class="stat-num">12.000+</div><div class="stat-label">Pesanan selesai</div></div>
            <div><div class="stat-num">4,8 / 5</div><div class="stat-label">Rating rata-rata</div></div>
            <div><div class="stat-num">100%</div><div class="stat-label">Dibayar lewat MaKer</div></div>
          </div>
        </section>

        <section class="section wrap">
          <div class="page-head">
            <div>
              <h2 class="t-h1">Pilih kategori</h2>
              <p class="t-muted" style="margin:6px 0 0;">Mulai dari kebutuhanmu, bukan dari daftar panjang.</p>
            </div>
          </div>
          <div class="grid-4">
            ${D.categories.map((c) => `
              <button type="button" class="cat-card card-link" data-cat="${esc(c.id)}" style="text-align:left;">
                <span class="cat-icon">${iconSvg(c.icon, 22)}</span>
                <div>
                  <div style="font-weight:700;">${esc(c.id)}</div>
                  <div class="t-sm t-muted">${esc(c.count)}</div>
                </div>
              </button>`).join('')}
          </div>
        </section>

        <section class="section wrap">
          <div class="page-head">
            <div>
              <h2 class="t-h1">Jasa pilihan minggu ini</h2>
              <p class="t-muted" style="margin:6px 0 0;">Rating tinggi, harga ramah kantong mahasiswa.</p>
            </div>
            <button type="button" class="btn btn-secondary" data-go="B01">Lihat semua jasa</button>
          </div>
          <div class="grid-3">${picks.map(renderServiceCard).join('')}</div>
        </section>

        <section id="cara-kerja" class="section section-white">
          <div class="wrap">
            <h2 class="t-h1">Cara kerjanya</h2>
            <p class="t-muted" style="margin:6px 0 28px;">Empat langkah, uangmu aman di setiap langkah.</p>
            <div class="grid-4">
              ${[
                ['1', 'Pilih jasa', 'Bandingkan harga, rating, dan portofolio.'],
                ['2', 'Bayar ke MaKer', 'Dana ditahan, belum sampai ke penyedia.'],
                ['3', 'Penyedia mengerjakan', 'Pantau dan ngobrol lewat pesan.'],
                ['4', 'Periksa & setujui', 'Puas? Dana diteruskan. Belum? Minta revisi.'],
              ].map(([n, t, d]) => `
                <div class="step-card">
                  <span class="step-num">${n}</span>
                  <h3 class="t-card">${t}</h3>
                  <p class="t-sm t-muted" style="margin:0;">${d}</p>
                </div>`).join('')}
            </div>
          </div>
        </section>

        <section class="section wrap">
          <div class="cta-banner">
            <div>
              <h2 class="t-h1" style="color:#fff;">Punya keahlian? Jadikan penghasilan.</h2>
              <p style="margin:8px 0 0;opacity:0.92;">Buat profil, pasang jasa, dan dapatkan klien pertamamu.</p>
            </div>
            <button type="button" class="btn btn-secondary" data-go="A03">Daftar jadi penyedia</button>
          </div>
        </section>`;
    },

    A02() {
      return `
        <div class="wrap auth-wrap">
          <div class="card stack">
            <div>
              <h1 class="t-h1">Masuk ke MaKer</h1>
              <p class="t-muted" style="margin:6px 0 0;">Pakai email kampus atau email pribadimu.</p>
            </div>
            <form class="stack" id="login-form">
              <div class="field">
                <label for="login-email">Email</label>
                <input id="login-email" class="input" type="email" value="dimas@kampus.ac.id" required />
              </div>
              <div class="field">
                <div class="row-between">
                  <label for="login-pass">Kata sandi</label>
                  <a href="#A05" class="t-sm" style="color:var(--brand);font-weight:700;" data-go="A05">Lupa kata sandi?</a>
                </div>
                <input id="login-pass" class="input" type="password" value="••••••••" required />
              </div>
              <button type="submit" class="btn btn-primary btn-block">Masuk</button>
            </form>
            <div class="row" style="justify-content:center;color:var(--muted);font-size:14px;">atau</div>
            <div class="grid-2">
              <button type="button" class="btn btn-secondary" data-login-role="buyer">Masuk sbg Pembeli</button>
              <button type="button" class="btn btn-secondary" data-login-role="provider">Masuk sbg Penyedia</button>
            </div>
            <p class="t-sm t-muted" style="text-align:center;margin:0;">Belum punya akun? <a href="#A03" style="color:var(--brand);font-weight:700;" data-go="A03">Daftar</a></p>
          </div>
        </div>`;
    },

    A03() {
      return `
        <div class="wrap auth-wrap">
          <div class="card stack">
            <div>
              <h1 class="t-h1">Buat akun MaKer</h1>
              <p class="t-muted" style="margin:6px 0 0;">Gratis. Pilih dulu kamu mau mencari atau menawarkan jasa.</p>
            </div>
            <div class="grid-2" id="reg-role-group">
              <div class="option-card is-selected" data-reg-role="buyer">
                <span class="radio-dot"></span>
                <div><div style="font-weight:700;">Cari jasa</div><div class="t-xs t-muted">Saya butuh jasa</div></div>
              </div>
              <div class="option-card" data-reg-role="provider">
                <span class="radio-dot"></span>
                <div><div style="font-weight:700;">Tawarkan jasa</div><div class="t-xs t-muted">Saya mahasiswa freelancer</div></div>
              </div>
            </div>
            <form class="stack" id="register-form">
              <div class="field"><label for="reg-name">Nama lengkap</label><input id="reg-name" class="input" value="Dimas Kusuma" required /></div>
              <div class="field"><label for="reg-email">Email kampus / pribadi</label><input id="reg-email" class="input" type="email" value="nama@kampus.ac.id" required /></div>
              <div class="field"><label for="reg-pass">Kata sandi</label><input id="reg-pass" class="input" type="password" value="MaKer2026!" required /></div>
              <p class="t-xs t-muted" style="margin:0;">Dengan mendaftar, kamu setuju dengan Syarat &amp; Ketentuan dan Kebijakan Privasi MaKer.</p>
              <button type="submit" class="btn btn-primary btn-block">Daftar sekarang</button>
            </form>
            <p class="t-sm t-muted" style="text-align:center;margin:0;">Sudah punya akun? <a href="#A02" style="color:var(--brand);font-weight:700;" data-go="A02">Masuk</a></p>
          </div>
        </div>`;
    },

    A04() {
      return `
        <div class="wrap auth-wrap">
          <div class="card stack" style="text-align:center;">
            <h1 class="t-h1">Cek emailmu</h1>
            <p class="t-muted" style="margin:0;">Kami mengirim kode 6 angka ke <strong>nama@kampus.ac.id</strong>. Masukkan kodenya di bawah.</p>
            <div class="otp-row">
              ${['4', '8', '2', '9', '1', '6'].map((d) => `<input class="otp-box" maxlength="1" value="${d}" aria-label="Digit OTP" />`).join('')}
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B08">Verifikasi akun</button>
            <p class="t-sm t-muted" style="margin:0;">Belum menerima kode? <span style="color:var(--brand);font-weight:700;">Kirim ulang dalam 00:45</span></p>
          </div>
        </div>`;
    },

    A05() {
      return `
        <div class="wrap auth-wrap">
          <div class="card stack">
            <h1 class="t-h1">Lupa kata sandi?</h1>
            <p class="t-muted" style="margin:0;">Masukkan email akunmu. Kami kirim tautan untuk membuat kata sandi baru.</p>
            <div class="field"><label for="forgot-email">Email</label><input id="forgot-email" class="input" type="email" value="dimas@kampus.ac.id" /></div>
            <button type="button" class="btn btn-primary btn-block" data-go="A06">Kirim tautan reset</button>
            <p class="t-sm t-muted" style="text-align:center;margin:0;">Kembali ke <a href="#A02" style="color:var(--brand);font-weight:700;" data-go="A02">halaman masuk</a></p>
          </div>
        </div>`;
    },

    A06() {
      return `
        <div class="wrap auth-wrap">
          <div class="card stack">
            <h1 class="t-h1">Buat kata sandi baru</h1>
            <p class="t-muted" style="margin:0;">Pilih kata sandi yang belum pernah kamu pakai di tempat lain.</p>
            <div class="field">
              <label for="new-pass">Kata sandi baru</label>
              <input id="new-pass" class="input" type="password" value="MaKerBaru#26" />
              <span class="field-hint" style="color:var(--success);font-weight:600;">Kuat. Sudah ada huruf besar, angka, dan simbol.</span>
            </div>
            <div class="field"><label for="new-pass2">Ulangi kata sandi</label><input id="new-pass2" class="input" type="password" value="MaKerBaru#26" /></div>
            <button type="button" class="btn btn-primary btn-block" data-go="A02">Simpan kata sandi</button>
          </div>
        </div>`;
    },

    B01() {
      const cats = ['Semua', 'Desain Grafis', 'Edit Video', 'Edit Foto', 'Desain PPT', 'Website', 'Programming', 'Penulisan'];
      let list = D.services.filter((s) => {
        const matchCat = state.selectedCategory === 'Semua' || s.category === state.selectedCategory;
        const q = state.searchQuery.trim().toLowerCase();
        const matchQ = !q || s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.seller.toLowerCase().includes(q);
        return matchCat && matchQ;
      });
      if (state.sortBy === 'termurah') list = [...list].sort((a, b) => a.price - b.price);
      if (state.sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#A01" data-go="A01">Beranda</a><span>/</span><span>Jelajahi Jasa</span></nav>
          <div class="page-head">
            <div>
              <h1 class="t-h1">Jelajahi jasa</h1>
              <p class="t-muted" style="margin:6px 0 0;">Kebutuhan kuliah dan kampus, harga ramah mahasiswa.</p>
            </div>
            <button type="button" class="btn btn-secondary" data-go="B16">Posting kebutuhan</button>
          </div>

          <div class="stack">
            <div class="search-bar">
              <span class="t-muted">${iconSvg('search')}</span>
              <input type="search" id="explore-search" value="${esc(state.searchQuery)}" placeholder="Cari PPT, poster, tutor, atau jasa lainnya" aria-label="Cari jasa" />
              <select class="select" id="explore-sort" style="width:auto;min-height:40px;border:none;background:var(--bg);">
                <option value="relevan" ${state.sortBy === 'relevan' ? 'selected' : ''}>Urutkan: Paling relevan</option>
                <option value="termurah" ${state.sortBy === 'termurah' ? 'selected' : ''}>Harga: Termurah</option>
                <option value="rating" ${state.sortBy === 'rating' ? 'selected' : ''}>Rating tertinggi</option>
              </select>
            </div>

            <div class="row" role="tablist" aria-label="Filter kategori">
              ${cats.map((c) => `<button type="button" class="filter-pill ${state.selectedCategory === c ? 'is-active' : ''}" data-filter-cat="${esc(c)}">${esc(c)}</button>`).join('')}
            </div>

            <div class="t-sm t-muted">Menampilkan ${list.length} jasa${state.searchQuery ? ` untuk "${esc(state.searchQuery)}"` : ''}</div>

            ${list.length
              ? `<div class="grid-3">${list.map(renderServiceCard).join('')}</div>`
              : `<div class="card status-wrap" style="margin:16px auto;">
                   <h2 class="t-h2">Jasa tidak ditemukan</h2>
                   <p class="t-muted">Coba kata kunci lain atau jelajahi kategori populer.</p>
                   <button type="button" class="btn btn-primary" id="reset-filter-btn">Reset filter</button>
                 </div>`}
          </div>
        </div>`;
    },

    B02() {
      const s = getService();
      return `
        <div class="section wrap">
          <nav class="breadcrumb">
            <a href="#A01" data-go="A01">Beranda</a><span>/</span>
            <a href="#B01" data-go="B01">Jelajahi Jasa</a><span>/</span>
            <span>${esc(s.category)}</span>
          </nav>
          <div class="split-main">
            <div class="stack">
              <div class="card" style="padding:0;overflow:hidden;">
                ${thumbIllustration(s).replace('height: 156px', '').replace('class="service-thumb"', 'class="service-thumb" style="height:280px;background:linear-gradient(135deg,' + s.accent + '18,' + s.accent + '36);"')}
              </div>
              <div class="card stack">
                <h1 class="t-h1">${esc(s.title)}</h1>
                <div class="row">
                  <button type="button" class="avatar-btn" data-go="B03">
                    <span class="avatar-circle" style="background:${s.accent}">${esc(s.initials)}</span>
                    <span>${esc(s.seller)}</span>
                  </button>
                  <span class="t-sm t-muted">${esc(s.campus)}</span>
                  <span class="t-sm" style="font-weight:700;">★ ${s.rating.toFixed(1).replace('.', ',')} (${s.reviews} ulasan)</span>
                </div>
                <hr class="divider" />
                <h2 class="t-h2">Tentang jasa</h2>
                <p style="margin:0;">${esc(s.desc)}</p>
                <div class="grid-2">
                  ${s.includes.map((inc) => `<div class="row" style="gap:8px;"><span style="color:var(--success);">${iconSvg('check', 18)}</span><span>${esc(inc)}</span></div>`).join('')}
                </div>
              </div>
              <div class="card stack">
                <h2 class="t-h2">Ulasan terbaru</h2>
                <div class="stack-sm">
                  <div style="padding:14px;background:var(--bg);border-radius:14px;">
                    <div class="row"><strong>Dimas P.</strong><span class="t-xs t-muted">★★★★★</span></div>
                    <p class="t-sm" style="margin:6px 0 0;">Hasilnya rapi dan cepat. Revisi dilayani dengan sabar.</p>
                  </div>
                  <div style="padding:14px;background:var(--bg);border-radius:14px;">
                    <div class="row"><strong>Salsa N.</strong><span class="t-xs t-muted">★★★★★</span></div>
                    <p class="t-sm" style="margin:6px 0 0;">Logo UKM kami jadi lebih profesional. Recommended!</p>
                  </div>
                </div>
              </div>
            </div>

            <aside class="card sticky-side stack">
              <div>
                <div class="t-sm t-muted">Mulai dari</div>
                <div class="t-h1" style="color:var(--brand);">${rp(s.price)}</div>
              </div>
              <div class="row" style="gap:16px;">
                <span class="chip chip-brand">${s.days} hari</span>
                <span class="chip chip-neutral">${esc(s.revisions)}</span>
              </div>
              <button type="button" class="btn btn-primary btn-block" data-go="B04">Pesan sekarang</button>
              <button type="button" class="btn btn-secondary btn-block" data-go="B10">Tanya penyedia</button>
              <hr class="divider" />
              <div class="stack-sm t-sm t-muted">
                <div class="row">${iconSvg('shield', 18)} <span>Pembayaran ditahan MaKer</span></div>
                <div class="row">${iconSvg('check', 18)} <span>Revisi sesuai paket</span></div>
              </div>
            </aside>
          </div>
        </div>`;
    },

    B03() {
      const rinaSvcs = D.services.filter((x) => x.seller.includes('Rina'));
      return `
        <div class="section wrap stack">
          <div class="card row-between">
            <div class="row" style="gap:18px;">
              <span class="avatar-circle lg">RA</span>
              <div>
                <div class="row"><h1 class="t-h1">Rina Ayu Lestari</h1><span class="chip chip-pro">Pro</span></div>
                <p class="t-muted" style="margin:4px 0 10px;">DKV • Universitas Airlangga</p>
                <div class="row">${['Logo', 'Branding', 'Ilustrasi'].map((t) => `<span class="chip chip-brand">${t}</span>`).join('')}</div>
              </div>
            </div>
            <button type="button" class="btn btn-primary" data-go="B10">Kirim pesan</button>
          </div>
          <div class="stats-card">
            <div><div class="stat-num">4,9 ★</div><div class="stat-label">Rating</div></div>
            <div><div class="stat-num">84</div><div class="stat-label">Pesanan selesai</div></div>
            <div><div class="stat-num">&lt; 1 jam</div><div class="stat-label">Respons rata-rata</div></div>
            <div><div class="stat-num">Jan 2025</div><div class="stat-label">Bergabung</div></div>
          </div>
          <h2 class="t-h2">Jasa dari Rina</h2>
          <div class="grid-3">${rinaSvcs.map(renderServiceCard).join('')}</div>
        </div>`;
    },

    B04() {
      const s = getService();
      const fee = 5000;
      return `
        <div class="section wrap">
          <h1 class="t-h1">Checkout</h1>
          <p class="t-muted" style="margin:4px 0 20px;">Periksa pesananmu sebelum lanjut membayar.</p>
          ${renderStepper(['Detail pesanan', 'Pembayaran', 'Selesai'], 0)}
          <div class="split-main">
            <div class="stack">
              <div class="card row-between">
                <div>
                  <div class="t-xs t-muted">Jasa yang dipesan</div>
                  <h2 class="t-card" style="margin:4px 0;">${esc(s.title)}</h2>
                  <div class="t-sm t-muted">${esc(s.seller)} • Selesai dalam ${s.days} hari • ${esc(s.revisions)}</div>
                </div>
                <div class="price">${rp(s.price)}</div>
              </div>
              <div class="card stack">
                <h2 class="t-h2">Brief untuk penyedia</h2>
                <div class="field">
                  <label for="checkout-brief">Ceritakan kebutuhanmu</label>
                  <textarea id="checkout-brief" class="textarea" placeholder="Nama organisasi, warna favorit, contoh logo yang kamu suka…">${esc(state.orderBrief || 'Logo minimal untuk UKM Fotografi, warna biru dan putih, dengan ikon kamera sederhana.')}</textarea>
                </div>
              </div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan pembayaran</h2>
              <div class="row-between"><span>Harga jasa</span><strong>${rp(s.price)}</strong></div>
              <div class="row-between"><span>Biaya layanan</span><strong>${rp(fee)}</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="font-size:20px;color:var(--brand);">${rp(s.price + fee)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" data-go="B05">Lanjut ke pembayaran</button>
              <p class="t-xs t-muted" style="margin:0;">Dana ditahan MaKer dan baru diteruskan setelah kamu setuju.</p>
            </aside>
          </div>
        </div>`;
    },

    B05() {
      const s = getService();
      const fee = 5000;
      const methods = [
        ['QRIS', 'Semua e-wallet dan m-banking', ''],
        ['Virtual Account BCA', 'Dicek otomatis', 'Gratis'],
        ['Virtual Account BNI', 'Dicek otomatis', 'Gratis'],
        ['GoPay', 'Buka aplikasi untuk bayar', 'Gratis'],
        ['DANA', 'Buka aplikasi untuk bayar', 'Gratis'],
      ];
      return `
        <div class="section wrap">
          <h1 class="t-h1">Pilih metode pembayaran</h1>
          <p class="t-muted" style="margin:4px 0 20px;">Semua pembayaran lewat MaKer, jadi aman.</p>
          ${renderStepper(['Detail pesanan', 'Pembayaran', 'Selesai'], 1)}
          <div class="split-main">
            <div class="card stack-sm">
              <h2 class="t-h2">Metode pembayaran</h2>
              ${methods.map(([name, sub, badge]) => `
                <div class="option-card ${state.paymentMethod === name ? 'is-selected' : ''}" data-pay-method="${esc(name)}" role="radio" aria-checked="${state.paymentMethod === name}" tabindex="0">
                  <span class="radio-dot"></span>
                  <div style="flex:1;">
                    <div style="font-weight:700;">${esc(name)}</div>
                    <div class="t-xs t-muted">${esc(sub)}</div>
                  </div>
                  ${badge ? `<span class="t-sm t-muted" style="font-weight:600;">${esc(badge)}</span>` : ''}
                </div>`).join('')}
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan pembayaran</h2>
              <div class="row-between"><span>${esc(s.title)}</span><strong>${rp(s.price)}</strong></div>
              <div class="row-between"><span>Biaya layanan</span><strong>${rp(fee)}</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="font-size:20px;color:var(--brand);">${rp(s.price + fee)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" data-go="B06">Bayar sekarang</button>
              <p class="t-xs t-muted" style="margin:0;">Pembayaran diproses MaKer dan tidak langsung ke penyedia.</p>
            </aside>
          </div>
        </div>`;
    },

    B06() {
      const s = getService();
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--warning-bg);color:var(--warning);">${iconSvg('clock', 30)}</div>
            <h1 class="t-h1">Menunggu pembayaranmu</h1>
            <p class="t-muted" style="margin:0;">Selesaikan dalam <strong>23 jam 58 menit</strong>. Setelah itu pesanan dibatalkan otomatis.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>Metode</span><strong>${esc(state.paymentMethod)}</strong></div>
              <div class="row-between mt-16"><span>No. pesanan</span><strong>#MK-20418</strong></div>
              <div class="row-between mt-16"><span>Total</span><strong style="color:var(--brand);">${rp(s.price + 5000)}</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" id="sim-pay-btn">Simulasikan status pembayaran</button>
            <button type="button" class="btn btn-secondary btn-block" data-go="B08">Lihat Pesanan Saya</button>
          </div>
        </div>`;
    },

    B07() {
      const s = getService();
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--success-bg);color:var(--success);">${iconSvg('check', 30)}</div>
            <h1 class="t-h1">Pembayaran berhasil</h1>
            <p class="t-muted" style="margin:0;">Dana kami tahan dengan aman. Penyedia sudah diberi tahu dan mulai mengerjakan.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>No. pesanan</span><strong>#MK-20418</strong></div>
              <div class="row-between mt-16"><span>Jasa</span><strong>${esc(s.title)}</strong></div>
              <div class="row-between mt-16"><span>Total dibayar</span><strong style="color:var(--success);">${rp(s.price + 5000)}</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B09">Lihat detail pesanan</button>
            <button type="button" class="btn btn-secondary btn-block" data-go="B08">Ke Dashboard</button>
          </div>
        </div>`;
    },

    B08() {
      return `
        <div class="section wrap stack">
          <div class="page-head">
            <div>
              <h1 class="t-h1">Halo, Dimas</h1>
              <p class="t-muted" style="margin:4px 0 0;">Pantau pesananmu di sini.</p>
            </div>
            <button type="button" class="btn btn-primary" data-go="B01">Cari jasa lain</button>
          </div>
          <div class="stats-card">
            <div><div class="stat-num">3</div><div class="stat-label">Pesanan aktif</div></div>
            <div><div class="stat-num">1</div><div class="stat-label">Menunggu pembayaran</div></div>
            <div><div class="stat-num">1</div><div class="stat-label">Perlu diperiksa</div></div>
            <div><div class="stat-num">5</div><div class="stat-label">Selesai bulan ini</div></div>
          </div>
          <div class="card">
            <h2 class="t-h2" style="margin-bottom:14px;">Pesanan aktif</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Jasa</th><th>Penyedia</th><th>Status</th><th>Total</th><th>Aksi</th></tr></thead>
                <tbody>
                  ${D.buyerOrders.map((o) => `
                    <tr>
                      <td><strong>${esc(o.title)}</strong><div class="t-xs t-muted">${esc(o.id)}</div></td>
                      <td>${esc(o.seller)}</td>
                      <td><span class="chip chip-${o.chip}">${esc(o.status)}</span></td>
                      <td><strong>${rp(o.total)}</strong></td>
                      <td><button type="button" class="btn btn-secondary btn-sm" data-go="${o.status === 'Perlu diperiksa' ? 'B11' : o.status === 'Menunggu pembayaran' ? 'B06' : 'B09'}">Buka</button></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>`;
    },

    B09() {
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#B08" data-go="B08">Pesanan Saya</a><span>/</span><span>#MK-20418</span></nav>
          <h1 class="t-h1" style="margin-bottom:20px;">Desain Logo &amp; Identitas Brand Minimal</h1>
          ${renderStepper(['Dibayar', 'Dikerjakan', 'Diperiksa', 'Selesai'], 2)}
          <div class="split-main">
            <div class="stack">
              <div class="card stack-sm">
                <h2 class="t-h2">Riwayat pesanan</h2>
                <div class="row-between"><span>Pembayaran diterima</span><span class="t-sm t-muted">12 Nov, 09.12</span></div>
                <div class="row-between"><span>Penyedia mulai mengerjakan</span><span class="t-sm t-muted">12 Nov, 10.30</span></div>
                <div class="row-between"><span>Konsep awal dikirim</span><span class="t-sm t-muted">14 Nov, 16.45</span></div>
              </div>
              <div class="card stack-sm">
                <h2 class="t-h2">Brief kamu</h2>
                <p style="margin:0;">Logo minimal untuk UKM Fotografi, warna biru dan putih, dengan ikon kamera sederhana.</p>
              </div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Pembayaran</h2>
              <div class="row-between"><span>Metode</span><strong>QRIS</strong></div>
              <div class="row-between"><span>Harga jasa</span><strong>Rp 250.000</strong></div>
              <div class="row-between"><span>Biaya layanan</span><strong>Rp 5.000</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong>Rp 255.000</strong></div>
              <span class="chip chip-brand" style="justify-content:center;">Dana ditahan MaKer</span>
              <button type="button" class="btn btn-primary btn-block" data-go="B11">Periksa hasil pekerjaan</button>
              <button type="button" class="btn btn-secondary btn-block" data-go="B10">Kirim pesan ke Rina</button>
              <button type="button" class="btn btn-ghost btn-block" data-go="C03">Ajukan komplain / batal</button>
            </aside>
          </div>
        </div>`;
    },

    B10() {
      const active = D.chats.find((c) => c.id === state.activeChatId) || D.chats[0];
      return `
        <div class="section wrap">
          <h1 class="t-h1" style="margin-bottom:20px;">Pesan</h1>
          <div class="chat-shell">
            <div class="chat-list">
              ${D.chats.map((c) => `
                <div class="chat-thread ${c.id === active.id ? 'is-active' : ''}" data-chat="${c.id}" tabindex="0" role="button">
                  <span class="avatar-circle">${esc(c.initials)}</span>
                  <div style="min-width:0;">
                    <div style="font-weight:700;">${esc(c.name)}</div>
                    <div class="t-xs t-muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.preview)}</div>
                  </div>
                </div>`).join('')}
            </div>
            <div class="chat-pane">
              <div class="chat-head">
                <div class="row"><span class="avatar-circle">${esc(active.initials)}</span><div><strong>${esc(active.name)}</strong><div class="t-xs" style="color:var(--success);">${active.online ? 'Online' : 'Offline'}</div></div></div>
                <button type="button" class="btn btn-secondary btn-sm" data-go="B09">Lihat pesanan</button>
              </div>
              <div class="chat-messages" id="chat-messages">
                ${active.messages.map((m) => `<div class="bubble ${m.from}">${esc(m.text)}</div>`).join('')}
              </div>
              <form class="chat-compose" id="chat-form">
                <input class="input" id="chat-input" placeholder="Tulis pesan…" aria-label="Tulis pesan" />
                <button type="submit" class="btn btn-primary">Kirim</button>
              </form>
            </div>
          </div>
        </div>`;
    },

    B11() {
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#B09" data-go="B09">Pesanan #MK-20418</a><span>/</span><span>Periksa hasil</span></nav>
          <h1 class="t-h1">Periksa hasil pekerjaan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Penyedia sudah mengirim hasil akhir. Cek dulu sebelum menyetujui.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">File hasil</h2>
              ${['logo-final.png', 'logo-final.pdf', 'panduan-warna.pdf'].map((f) => `
                <div class="row-between" style="padding:12px 14px;background:var(--bg);border-radius:12px;">
                  <strong>${f}</strong>
                  <span class="chip chip-success">Siap diunduh</span>
                </div>`).join('')}
              <p class="t-sm t-muted" style="margin:0;">Catatan penyedia: Ini versi final. File vektor ada di PDF.</p>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Keputusanmu</h2>
              <button type="button" class="btn btn-primary btn-block" data-go="B13">Setujui hasil pekerjaan</button>
              <button type="button" class="btn btn-secondary btn-block" data-go="B12">Minta revisi (2 tersisa)</button>
              <p class="t-xs t-muted" style="margin:0;">Tidak ada respons? Pesanan otomatis disetujui dalam 3 hari.</p>
            </aside>
          </div>
        </div>`;
    },

    B12() {
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#B09" data-go="B09">Pesanan #MK-20418</a><span>/</span><span>Minta revisi</span></nav>
          <h1 class="t-h1">Minta revisi</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Jelaskan bagian yang ingin diubah supaya penyedia langsung paham.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Detail revisi</h2>
              <div class="field">
                <label for="rev-note">Apa yang perlu diubah?</label>
                <textarea id="rev-note" class="textarea" placeholder="Jelaskan sejelas mungkin…">Tolong tebalkan garis ikon kamera dan gunakan biru yang sedikit lebih gelap.</textarea>
              </div>
              <button type="button" class="btn btn-primary" data-go="B09" data-toast="Permintaan revisi dikirim">Kirim permintaan revisi</button>
            </div>
            <aside class="card sticky-side stack-sm">
              <div class="row-between"><span>Sisa revisi</span><strong>2 dari 2</strong></div>
              <p class="t-xs t-muted" style="margin:0;">Revisi tambahan bisa dibahas lewat pesan.</p>
            </aside>
          </div>
        </div>`;
    },

    B13() {
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <h1 class="t-h1">Setujui hasil dan teruskan dana?</h1>
            <p class="t-muted" style="margin:0;">Setelah disetujui, dana Rp 250.000 langsung diteruskan ke Rina Ayu dan tidak bisa dibatalkan.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>Jasa</span><strong>Desain Logo &amp; Identitas Brand</strong></div>
              <div class="row-between mt-16"><span>Dana diteruskan</span><strong style="color:var(--brand);">Rp 250.000</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B14">Ya, setujui &amp; teruskan dana</button>
            <button type="button" class="btn btn-secondary btn-block" data-go="B11">Kembali</button>
          </div>
        </div>`;
    },

    B14() {
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--success-bg);color:var(--success);">${iconSvg('check', 30)}</div>
            <h1 class="t-h1">Pesanan selesai</h1>
            <p class="t-muted" style="margin:0;">Terima kasih sudah memakai MaKer. Dana sudah diteruskan ke penyedia.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>No. pesanan</span><strong>#MK-20418</strong></div>
              <div class="row-between mt-16"><span>Total dibayar</span><strong>Rp 255.000</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B15">Beri ulasan untuk Rina</button>
            <button type="button" class="btn btn-secondary btn-block" data-go="B08">Kembali ke Dashboard</button>
          </div>
        </div>`;
    },

    B15() {
      const tags = ['Tepat waktu', 'Komunikatif', 'Hasil rapi', 'Sesuai brief'];
      return `
        <div class="wrap auth-wrap">
          <div class="card stack">
            <h1 class="t-h1">Bagaimana hasil kerja Rina?</h1>
            <p class="t-muted" style="margin:0;">Ulasanmu membantu mahasiswa lain memilih jasa.</p>
            <div class="row" style="font-size:28px;">
              ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="icon-btn" style="border:none;font-size:24px;color:${n <= state.reviewRating ? '#F59E0B' : '#DDE4F0'}" data-star="${n}">★</button>`).join('')}
            </div>
            <div class="row">
              ${tags.map((t) => `<button type="button" class="filter-pill ${state.reviewTags.includes(t) ? 'is-active' : ''}" data-rtag="${esc(t)}">${esc(t)}</button>`).join('')}
            </div>
            <div class="field">
              <label for="rev-txt">Ceritakan pengalamanmu</label>
              <textarea id="rev-txt" class="textarea" placeholder="Tulis ulasan singkat…"></textarea>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B08" data-toast="Ulasan terkirim. Terima kasih!">Kirim ulasan</button>
          </div>
        </div>`;
    },

    B16() {
      return `
        <div class="section wrap">
          <h1 class="t-h1">Posting kebutuhan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Ceritakan kebutuhanmu, penyedia jasa akan mengirim penawaran.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Detail kebutuhan</h2>
              <div class="field"><label for="need-title">Judul kebutuhan</label><input id="need-title" class="input" value="Butuh desain poster &amp; feed IG acara kampus" /></div>
              <div class="field"><label for="need-desc">Deskripsi</label><textarea id="need-desc" class="textarea" placeholder="Jelaskan target, ukuran, dan referensi…"></textarea></div>
              <div class="grid-2">
                <div class="field"><label for="need-budget">Budget (Rp)</label><input id="need-budget" class="input" value="150000" /></div>
                <div class="field"><label for="need-due">Tenggat</label><input id="need-due" class="input" type="date" value="2026-12-10" /></div>
              </div>
              <button type="button" class="btn btn-primary" data-go="B08" data-toast="Kebutuhan berhasil diposting">Posting kebutuhan</button>
            </div>
            <aside class="card sticky-side stack-sm">
              <h2 class="t-h2">Tips supaya cepat dapat penawaran</h2>
              <div class="row">${iconSvg('check', 18)} <span>Tulis tujuan dengan jelas</span></div>
              <div class="row">${iconSvg('check', 18)} <span>Sertakan contoh referensi</span></div>
              <div class="row">${iconSvg('check', 18)} <span>Tentukan budget yang realistis</span></div>
            </aside>
          </div>
        </div>`;
    },

    C01() {
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--danger-bg);color:var(--danger);">${iconSvg('alert', 30)}</div>
            <h1 class="t-h1">Pembayaran gagal</h1>
            <p class="t-muted" style="margin:0;">Pembayaranmu tidak berhasil diproses. Saldo kamu tidak terpotong.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>Metode</span><strong>${esc(state.paymentMethod)}</strong></div>
              <div class="row-between mt-16"><span>Penyebab</span><strong>Saldo tidak cukup</strong></div>
              <div class="row-between mt-16"><span>Total</span><strong>Rp 255.000</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B05">Pilih metode lain</button>
          </div>
        </div>`;
    },

    C02() {
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--warning-bg);color:var(--warning);">${iconSvg('clock', 30)}</div>
            <h1 class="t-h1">Waktu pembayaran habis</h1>
            <p class="t-muted" style="margin:0;">Pesanan dibatalkan otomatis. Kamu bisa memesan ulang kapan saja.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>No. pesanan</span><strong>#MK-20418</strong></div>
              <div class="row-between mt-16"><span>Jasa</span><strong>Desain Logo &amp; Identitas Brand</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B04">Pesan ulang</button>
          </div>
        </div>`;
    },

    C03() {
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#B09" data-go="B09">Pesanan #MK-20418</a><span>/</span><span>Komplain atau pembatalan</span></nav>
          <h1 class="t-h1">Komplain atau pembatalan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Ceritakan masalahmu. Tim MaKer meninjau dalam 1x24 jam.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Jenis permintaan</h2>
              ${[
                ['Hasil tidak sesuai brief', 'Ajukan komplain atau revisi'],
                ['Batalkan pesanan', 'Dana dikembalikan sesuai kebijakan'],
                ['Penyedia tidak merespons', 'Lebih dari 48 jam tanpa balasan'],
              ].map(([t, sub], idx) => `
                <div class="option-card ${idx === 0 ? 'is-selected' : ''}">
                  <span class="radio-dot"></span>
                  <div><strong>${t}</strong><div class="t-xs t-muted">${sub}</div></div>
                </div>`).join('')}
              <div class="field"><label for="c-detail">Ceritakan kejadiannya</label><textarea id="c-detail" class="textarea" placeholder="Jelaskan dengan jelas…"></textarea></div>
              <button type="button" class="btn btn-danger" data-go="C04">Kirim permintaan</button>
            </div>
            <aside class="card sticky-side stack-sm">
              <h2 class="t-h2">Yang terjadi selanjutnya</h2>
              <div class="row">${iconSvg('shield', 18)} <span>Dana tetap ditahan MaKer</span></div>
              <div class="row">${iconSvg('check', 18)} <span>Penyedia diberi kesempatan menjawab</span></div>
              <div class="row">${iconSvg('clock', 18)} <span>Admin memutuskan dalam 1x24 jam</span></div>
            </aside>
          </div>
        </div>`;
    },

    C04() {
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--success-bg);color:var(--success);">${iconSvg('check', 30)}</div>
            <h1 class="t-h1">Dana dikembalikan</h1>
            <p class="t-muted" style="margin:0;">Rp 255.000 akan masuk ke GoPay dalam 1–3 hari kerja.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>No. pengembalian</span><strong>RF-0092</strong></div>
              <div class="row-between mt-16"><span>Metode</span><strong>QRIS</strong></div>
              <div class="row-between mt-16"><span>Jumlah</span><strong style="color:var(--success);">Rp 255.000</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B08">Kembali ke Dashboard</button>
          </div>
        </div>`;
    },

    D01() {
      return `
        <div class="section wrap stack">
          <div class="page-head">
            <div><h1 class="t-h1">Halo, Rina</h1><p class="t-muted" style="margin:4px 0 0;">Ini ringkasan jasamu hari ini.</p></div>
            <div class="row">
              <button type="button" class="btn btn-secondary" data-go="G03">Boost Jasa</button>
              <button type="button" class="btn btn-primary" data-go="D02">Tambah jasa baru</button>
            </div>
          </div>
          <div class="stats-card">
            <div><div class="stat-num">Rp 1.240.000</div><div class="stat-label">Saldo tersedia</div></div>
            <div><div class="stat-num">2</div><div class="stat-label">Pesanan baru</div></div>
            <div><div class="stat-num">3</div><div class="stat-label">Sedang dikerjakan</div></div>
            <div><div class="stat-num">4,9 ★</div><div class="stat-label">Rating</div></div>
          </div>
          <div class="card">
            <h2 class="t-h2" style="margin-bottom:14px;">Pesanan yang perlu tindakan</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Pesanan</th><th>Pembeli</th><th>Tenggat</th><th>Status</th><th>Aksi</th></tr></thead>
                <tbody>
                  ${D.providerOrders.slice(0, 3).map((o) => `
                    <tr>
                      <td><strong>${esc(o.title)}</strong></td>
                      <td>${esc(o.buyer)}</td>
                      <td>${esc(o.due)}</td>
                      <td><span class="chip chip-${o.chip}">${esc(o.status)}</span></td>
                      <td><button type="button" class="btn btn-secondary btn-sm" data-go="D04">Kirim hasil</button></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div class="card">
            <h2 class="t-h2" style="margin-bottom:14px;">Jasa aktif</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Jasa</th><th>Harga</th><th>Pesanan</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td><strong>Desain Logo &amp; Identitas Brand</strong></td><td>Rp 250.000</td><td>84</td><td><span class="chip chip-success">Aktif</span></td></tr>
                  <tr><td><strong>Poster Event Kampus Modern</strong></td><td>Rp 20.000</td><td>61</td><td><span class="chip chip-success">Aktif</span></td></tr>
                  <tr><td><strong>Template Feed Instagram UKM</strong></td><td>Rp 45.000</td><td>42</td><td><span class="chip chip-neutral">Draf</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>`;
    },

    D02() {
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#D01" data-go="D01">Jasa Saya</a><span>/</span><span>Tambah jasa</span></nav>
          <h1 class="t-h1">Tambah jasa baru</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Isi sejelas mungkin supaya pembeli langsung paham.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Informasi jasa</h2>
              <div class="field"><label for="d2-title">Judul jasa</label><input id="d2-title" class="input" value="Desain Logo &amp; Identitas Brand Minimal" /></div>
              <div class="field"><label for="d2-desc">Deskripsi</label><textarea id="d2-desc" class="textarea" placeholder="Apa yang akan didapat pembeli?"></textarea></div>
              <div class="grid-2">
                <div class="field"><label for="d2-price">Harga mulai (Rp)</label><input id="d2-price" class="input" value="250000" /></div>
                <div class="field"><label for="d2-days">Waktu pengerjaan (hari)</label><input id="d2-days" class="input" value="3" /></div>
              </div>
              <div class="dropzone">
                <div style="margin:0 auto 8px;width:24px;color:var(--brand);">${iconSvg('upload', 24)}</div>
                <strong>Tarik gambar ke sini atau pilih file</strong>
                <div class="t-xs t-muted">PNG, JPG, PDF, atau ZIP • maks. 25 MB</div>
              </div>
              <button type="button" class="btn btn-primary" data-go="D01" data-toast="Jasa baru berhasil diterbitkan">Terbitkan jasa</button>
            </div>
            <aside class="sticky-side stack-sm">
              <h2 class="t-h2">Pratinjau kartu</h2>
              ${renderServiceCard(D.services[0])}
            </aside>
          </div>
        </div>`;
    },

    D03() {
      const tabs = ['Semua', 'Baru (2)', 'Dikerjakan (3)', 'Diperiksa (1)', 'Selesai'];
      const filtered = D.providerOrders.filter((o) => {
        if (state.providerOrderTab === 'Semua') return true;
        if (state.providerOrderTab.startsWith('Baru')) return o.status === 'Pesanan baru';
        if (state.providerOrderTab.startsWith('Dikerjakan')) return o.status === 'Dikerjakan';
        if (state.providerOrderTab.startsWith('Diperiksa')) return o.status === 'Perlu dikirim';
        return o.status === 'Selesai';
      });
      return `
        <div class="section wrap stack">
          <h1 class="t-h1">Pesanan</h1>
          <div class="row">${tabs.map((t) => `<button type="button" class="filter-pill ${state.providerOrderTab === t ? 'is-active' : ''}" data-ptab="${esc(t)}">${esc(t)}</button>`).join('')}</div>
          <div class="card">
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Pesanan</th><th>Pembeli</th><th>Tenggat</th><th>Status</th><th>Total</th><th>Aksi</th></tr></thead>
                <tbody>
                  ${filtered.map((o) => `
                    <tr>
                      <td><strong>${esc(o.title)}</strong><div class="t-xs t-muted">${esc(o.id)}</div></td>
                      <td>${esc(o.buyer)}</td>
                      <td>${esc(o.due)}</td>
                      <td><span class="chip chip-${o.chip}">${esc(o.status)}</span></td>
                      <td><strong>${rp(o.total)}</strong></td>
                      <td><button type="button" class="btn btn-secondary btn-sm" data-go="D04">Kelola</button></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>`;
    },

    D04() {
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#D03" data-go="D03">Pesanan #MK-20418</a><span>/</span><span>Kirim hasil</span></nav>
          <h1 class="t-h1">Kirim hasil pekerjaan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Pembeli akan memeriksa hasilmu sebelum dana diteruskan.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Unggah file hasil</h2>
              <div class="dropzone">
                <div style="margin:0 auto 8px;width:24px;color:var(--brand);">${iconSvg('upload', 24)}</div>
                <strong>Tarik file ke sini atau pilih dari komputer</strong>
                <div class="t-xs t-muted">PNG, JPG, PDF, atau ZIP • maks. 25 MB</div>
              </div>
              <div class="row-between" style="padding:12px 14px;background:var(--bg);border-radius:12px;"><strong>logo-final.png</strong><span class="chip chip-success">Terunggah</span></div>
              <div class="row-between" style="padding:12px 14px;background:var(--bg);border-radius:12px;"><strong>logo-final.pdf</strong><span class="chip chip-success">Terunggah</span></div>
              <div class="field"><label for="d4-note">Catatan untuk pembeli</label><textarea id="d4-note" class="textarea" placeholder="Tulis catatan singkat…">Ini versi final. File vektor ada di PDF.</textarea></div>
              <button type="button" class="btn btn-primary" data-go="D03" data-toast="Hasil pekerjaan dikirim ke pembeli">Kirim hasil</button>
            </div>
            <aside class="card sticky-side stack-sm">
              <h2 class="t-h2">Sebelum mengirim</h2>
              <div class="row">${iconSvg('check', 18)} <span>Semua file sudah lengkap</span></div>
              <div class="row">${iconSvg('check', 18)} <span>Sesuai brief pembeli</span></div>
              <div class="row">${iconSvg('check', 18)} <span>File bisa dibuka dengan baik</span></div>
            </aside>
          </div>
        </div>`;
    },

    D05() {
      const bars = [['Jun', 52], ['Jul', 65], ['Agu', 58], ['Sep', 74], ['Okt', 82], ['Nov', 100]];
      return `
        <div class="section wrap stack">
          <div class="page-head">
            <h1 class="t-h1">Pendapatan</h1>
            <button type="button" class="btn btn-primary" data-go="D06">Tarik saldo</button>
          </div>
          <div class="grid-3">
            <div class="card"><div class="t-sm t-muted">Saldo tersedia</div><div class="t-h1" style="color:var(--brand);">Rp 1.240.000</div></div>
            <div class="card"><div class="t-sm t-muted">Dalam proses</div><div class="t-h1">Rp 275.000</div></div>
            <div class="card"><div class="t-sm t-muted">Total bulan ini</div><div class="t-h1">Rp 2.180.000</div></div>
          </div>
          <div class="card">
            <h2 class="t-h2">Pendapatan 6 bulan terakhir</h2>
            <div class="bar-chart">
              ${bars.map(([m, h], idx) => `<div class="bar-col ${idx === 5 ? 'is-peak' : ''}"><div class="bar-fill" style="height:${h}%"></div><span class="t-xs t-muted">${m}</span></div>`).join('')}
            </div>
          </div>
          <div class="card">
            <h2 class="t-h2" style="margin-bottom:14px;">Riwayat transaksi</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Status</th><th>Jumlah</th></tr></thead>
                <tbody>
                  <tr><td>14 Nov</td><td>Pesanan #MK-20418</td><td><span class="chip chip-success">Masuk</span></td><td><strong>Rp 245.000</strong></td></tr>
                  <tr><td>10 Nov</td><td>Penarikan ke BCA</td><td><span class="chip chip-warning">Diproses</span></td><td><strong>− Rp 500.000</strong></td></tr>
                  <tr><td>6 Nov</td><td>Pesanan #MK-20377</td><td><span class="chip chip-success">Masuk</span></td><td><strong>Rp 58.000</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>`;
    },

    D06() {
      const fee = 2500;
      const net = Math.max(0, state.withdrawAmount - fee);
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#D05" data-go="D05">Pendapatan</a><span>/</span><span>Tarik saldo</span></nav>
          <h1 class="t-h1">Tarik saldo</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Dana masuk ke rekening atau e-wallet pilihanmu.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Jumlah penarikan</h2>
              <div class="row">
                ${[500000, 1000000, 1240000].map((amt) => `<button type="button" class="filter-pill ${state.withdrawAmount === amt ? 'is-active' : ''}" data-wamt="${amt}">${amt === 1240000 ? 'Semua saldo' : rp(amt)}</button>`).join('')}
              </div>
              <h2 class="t-h2" style="margin-top:8px;">Tujuan</h2>
              <div class="option-card ${state.withdrawDest === 'BCA' ? 'is-selected' : ''}" data-wdest="BCA"><span class="radio-dot"></span><div><strong>BCA •••• 4821</strong><div class="t-xs t-muted">a.n. Rina Ayu Lestari</div></div></div>
              <div class="option-card ${state.withdrawDest === 'DANA' ? 'is-selected' : ''}" data-wdest="DANA"><span class="radio-dot"></span><div><strong>DANA 0812 •••• 7790</strong><div class="t-xs t-muted">a.n. Rina Ayu Lestari</div></div></div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan penarikan</h2>
              <div class="row-between"><span>Jumlah penarikan</span><strong>${rp(state.withdrawAmount)}</strong></div>
              <div class="row-between"><span>Biaya</span><strong>${rp(fee)}</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="color:var(--brand);font-size:20px;">${rp(net)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" data-go="D07">Konfirmasi penarikan</button>
              <p class="t-xs t-muted" style="margin:0;">Diproses maksimal 1x24 jam kerja.</p>
            </aside>
          </div>
        </div>`;
    },

    D07() {
      const net = Math.max(0, state.withdrawAmount - 2500);
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--warning-bg);color:var(--warning);">${iconSvg('clock', 30)}</div>
            <h1 class="t-h1">Penarikan sedang diproses</h1>
            <p class="t-muted" style="margin:0;">Dana akan masuk ke rekeningmu maksimal 1x24 jam kerja.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>Jumlah</span><strong>${rp(net)}</strong></div>
              <div class="row-between mt-16"><span>Tujuan</span><strong>${state.withdrawDest === 'BCA' ? 'BCA •••• 4821' : 'DANA 0812 •••• 7790'}</strong></div>
              <div class="row-between mt-16"><span>No. penarikan</span><strong>WD-0417</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="D05">Kembali ke Pendapatan</button>
          </div>
        </div>`;
    },

    E01() {
      return `
        <div class="section wrap">
          <h1 class="t-h1">Pengaturan akun</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Kelola profil, keamanan, dan notifikasimu.</p>
          <div class="split-main">
            <div class="stack">
              <div class="card stack">
                <h2 class="t-h2">Profil</h2>
                <div class="row"><span class="avatar-circle lg">DK</span><div><strong>Dimas Kusuma</strong><div class="t-sm t-muted">dimas@kampus.ac.id</div></div></div>
                <div class="field"><label for="e1-name">Nama tampilan</label><input id="e1-name" class="input" value="Dimas Kusuma" /></div>
                <button type="button" class="btn btn-primary" data-toast="Perubahan profil tersimpan">Simpan profil</button>
              </div>
              <div class="card stack">
                <h2 class="t-h2">Notifikasi</h2>
                ${[
                  ['pesanan', 'Pesanan', 'Status dan pembaruan pesanan'],
                  ['pesan', 'Pesan', 'Balasan dari penyedia'],
                  ['promo', 'Promo', 'Penawaran dan fitur baru'],
                ].map(([k, t, s]) => `
                  <div class="row-between">
                    <div><strong>${t}</strong><div class="t-xs t-muted">${s}</div></div>
                    <button type="button" class="toggle ${state.notifPrefs[k] ? 'is-on' : ''}" data-ntoggle="${k}" aria-pressed="${state.notifPrefs[k]}" aria-label="${t}"></button>
                  </div>`).join('')}
              </div>
            </div>
            <aside class="card sticky-side stack-sm">
              <h2 class="t-h2">Akun</h2>
              <div class="row-between"><span>Peran</span><strong>Pencari jasa</strong></div>
              <div class="row-between"><span>Bergabung</span><strong>Jan 2026</strong></div>
              <hr class="divider" />
              <button type="button" class="btn btn-secondary btn-block" data-go="G04">Kelola Premium</button>
              <button type="button" class="btn btn-ghost btn-block" data-go="A02">Keluar</button>
            </aside>
          </div>
        </div>`;
    },

    E02() {
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <h1 class="t-h1">Jasa tidak ditemukan</h1>
            <p class="t-muted" style="margin:0;">Coba kata kunci lain atau jelajahi kategori populer.</p>
            <button type="button" class="btn btn-primary" data-go="B01">Jelajahi semua jasa</button>
          </div>
        </div>`;
    },

    E03() {
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <h1 class="t-h1">Belum ada pesanan</h1>
            <p class="t-muted" style="margin:0;">Pesananmu akan muncul di sini setelah kamu memesan jasa.</p>
            <button type="button" class="btn btn-primary" data-go="B01">Cari jasa sekarang</button>
          </div>
        </div>`;
    },

    E04() {
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--warning-bg);color:var(--warning);">${iconSvg('alert', 30)}</div>
            <h1 class="t-h1">Layanan sedang terganggu</h1>
            <p class="t-muted" style="margin:0;">Kami sedang memperbaikinya. Pembayaranmu tetap aman, coba lagi beberapa saat.</p>
            <button type="button" class="btn btn-primary" data-go="A01">Muat ulang</button>
          </div>
        </div>`;
    },

    F01() {
      const swatches = [
        ['Brand', '#2358E8'], ['Tint', '#E8EEFD'], ['Ink', '#0F1B33'], ['Muted', '#4A5878'], ['Line', '#DDE4F0'],
        ['Background', '#F6F8FC'], ['Surface', '#FFFFFF'], ['Sukses', '#0D8A5F'], ['Peringatan', '#B45309'], ['Bahaya', '#C0392B'],
      ];
      return `
        <div class="section wrap stack">
          <div>
            <h1 class="t-display">Komponen &amp; Design System</h1>
            <p class="t-muted">Token dan komponen yang dipakai di seluruh layar MaKer.</p>
          </div>
          <div class="card stack">
            <h2 class="t-h2">Warna</h2>
            <div class="grid-5">
              ${swatches.map(([n, hex]) => `
                <div>
                  <div style="height:76px;border-radius:14px;background:${hex};border:1px solid var(--line);"></div>
                  <div style="font-weight:700;margin-top:8px;">${n}</div>
                  <div class="t-xs t-muted">${hex}</div>
                </div>`).join('')}
            </div>
          </div>
          <div class="card stack">
            <h2 class="t-h2">Status &amp; chip</h2>
            <div class="row">
              <span class="chip chip-success">Selesai</span>
              <span class="chip chip-warning">Perlu diperiksa</span>
              <span class="chip chip-danger">Pesanan baru</span>
              <span class="chip chip-brand">Dikerjakan</span>
              <span class="chip chip-neutral">Menunggu pembayaran</span>
              <span class="chip chip-pro">Pro</span>
            </div>
          </div>
        </div>`;
    },

    G01() {
      const mult = state.billingCycle === 'annual' ? 0.8 : 1;
      const plans = [
        { name: 'Gratis', sub: 'Untuk mulai jualan jasa', price: 0, period: '/ selamanya', feats: ['3 jasa aktif', 'Profil penyedia dasar', 'Pembayaran aman via MaKer', 'Dukungan standar'], pop: false },
        { name: 'Pro', sub: 'Untuk penyedia yang aktif', price: 49000 * mult, period: '/ bulan', feats: ['10 jasa aktif', 'Badge Pro di profil dan kartu', 'Prioritas di hasil pencarian', '3 slot Jasa Unggulan per bulan', 'Statistik tayangan & pesanan'], pop: true },
        { name: 'Studio', sub: 'Untuk tim atau studio kecil', price: 99000 * mult, period: '/ bulan', feats: ['Jasa tanpa batas', 'Semua fitur Pro', '10 slot Jasa Unggulan', 'Laporan pendapatan lengkap', 'Dukungan prioritas'], pop: false },
      ];
      return `
        <div class="section wrap stack">
          <div style="text-align:center;max-width:680px;margin:0 auto;">
            <span class="badge-pill">Premium untuk penyedia jasa</span>
            <h1 class="t-h1" style="margin-top:12px;">Dapatkan lebih banyak pesanan dengan MaKer Premium</h1>
            <p class="t-muted">Tampil lebih awal di pencarian, pasang badge Pro, dan pantau performa jasamu.</p>
            <div class="row" style="justify-content:center;margin-top:16px;">
              <button type="button" class="filter-pill ${state.billingCycle === 'monthly' ? 'is-active' : ''}" data-bill="monthly">Bulanan</button>
              <button type="button" class="filter-pill ${state.billingCycle === 'annual' ? 'is-active' : ''}" data-bill="annual">Tahunan · hemat 20%</button>
            </div>
          </div>
          <div class="grid-3">
            ${plans.map((p) => `
              <div class="card stack" style="${p.pop ? 'border-color:var(--brand);box-shadow:0 12px 28px rgba(35,88,232,0.1);' : ''}">
                <div class="row-between"><strong>${p.name}</strong>${p.pop ? '<span class="chip chip-pro">Paling populer</span>' : ''}</div>
                <div class="t-sm t-muted">${p.sub}</div>
                <div><span class="t-h1">${rp(p.price)}</span> <span class="t-sm t-muted">${p.period}</span></div>
                <div class="stack-sm">${p.feats.map((f) => `<div class="row">${iconSvg('check', 16)} <span class="t-sm">${f}</span></div>`).join('')}</div>
                <button type="button" class="btn ${p.pop ? 'btn-primary' : 'btn-secondary'} btn-block" style="margin-top:auto;" data-plan="${p.name}">Pilih ${p.name}</button>
              </div>`).join('')}
          </div>
        </div>`;
    },

    G02() {
      const price = state.selectedPlan === 'Studio' ? 99000 : 49000;
      return `
        <div class="section wrap">
          <h1 class="t-h1">Checkout langganan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Aktifkan Premium dalam satu langkah.</p>
          <div class="split-main">
            <div class="stack">
              <div class="card row-between">
                <div><span class="chip chip-pro">${esc(state.selectedPlan)}</span><h2 class="t-h2" style="margin-top:8px;">MaKer ${esc(state.selectedPlan)}</h2><div class="t-xs t-muted">Ditagih setiap bulan · bisa dibatalkan kapan saja</div></div>
                <strong class="price">${rp(price)}</strong>
              </div>
              <div class="card stack-sm">
                <h2 class="t-h2">Metode pembayaran</h2>
                ${['QRIS', 'Virtual Account BCA', 'GoPay'].map((m) => `
                  <div class="option-card ${state.paymentMethod === m ? 'is-selected' : ''}" data-pay-method="${m}"><span class="radio-dot"></span><strong>${m}</strong></div>`).join('')}
              </div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan pembayaran</h2>
              <div class="row-between"><span>MaKer ${esc(state.selectedPlan)} (1 bulan)</span><strong>${rp(price)}</strong></div>
              <div class="row-between"><span>Biaya layanan</span><strong>Rp 2.000</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="color:var(--brand);font-size:20px;">${rp(price + 2000)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" data-go="G04" data-toast="MaKer ${esc(state.selectedPlan)} aktif!">Aktifkan sekarang</button>
            </aside>
          </div>
        </div>`;
    },

    G03() {
      const durs = [[3, 15000, ''], [7, 30000, 'Terlaris'], [14, 50000, '']];
      const cost = durs.find((d) => d[0] === state.boostDays)[1];
      return `
        <div class="section wrap">
          <h1 class="t-h1">Boost jasa</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Tampilkan jasamu di posisi teratas pencarian untuk beberapa hari.</p>
          <div class="split-main">
            <div class="stack">
              <div class="card stack-sm">
                <h2 class="t-h2">Pilih jasa yang di-boost</h2>
                ${['svc-logo', 'svc-poster', 'svc-feed'].map((id) => {
                  const s = getService(id);
                  return `<div class="option-card ${state.boostServiceId === id ? 'is-selected' : ''}" data-bsvc="${id}"><span class="radio-dot"></span><div style="flex:1;"><strong>${esc(s.title)}</strong><div class="t-xs t-muted">${s.ordersDone} pesanan · ★ ${s.rating}</div></div><strong>${rp(s.price)}</strong></div>`;
                }).join('')}
              </div>
              <div class="card stack-sm">
                <h2 class="t-h2">Durasi boost</h2>
                <div class="grid-3">
                  ${durs.map(([d, p, tag]) => `<div class="option-card ${state.boostDays === d ? 'is-selected' : ''}" data-bdays="${d}"><div><strong>${d} hari</strong><div>${rp(p)}</div>${tag ? `<span class="chip chip-brand" style="margin-top:4px;">${tag}</span>` : ''}</div></div>`).join('')}
                </div>
              </div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan boost</h2>
              <p class="t-sm t-muted" style="margin:0;">Perkiraan tampil 2.400–3.800 kali</p>
              <div class="row-between"><span>Boost ${state.boostDays} hari</span><strong>${rp(cost)}</strong></div>
              <div class="row-between"><span>Biaya layanan</span><strong>Rp 1.000</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="color:var(--brand);font-size:20px;">${rp(cost + 1000)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" data-go="G04" data-toast="Boost jasa aktif!">Bayar &amp; aktifkan boost</button>
            </aside>
          </div>
        </div>`;
    },

    G04() {
      return `
        <div class="section wrap stack">
          <div class="page-head">
            <div><h1 class="t-h1">Kelola Premium</h1><p class="t-muted" style="margin:4px 0 0;">Atur paket, tagihan, dan boost jasamu.</p></div>
            <button type="button" class="btn btn-secondary" id="cancel-premium-btn">Batalkan perpanjangan</button>
          </div>
          <div class="card row-between">
            <div><span class="chip chip-success">Aktif</span><h2 class="t-h2" style="margin-top:8px;">MaKer Pro</h2><div class="t-sm t-muted">Diperpanjang otomatis pada 12 Des 2026 · Rp 49.000 per bulan</div></div>
            <button type="button" class="btn btn-primary" data-go="G01">Ubah paket</button>
          </div>
          <div class="grid-3">
            <div class="card"><div class="t-sm t-muted">Tayangan profil 30 hari</div><div class="t-h1">3.482</div><div class="t-xs" style="color:var(--success);">+18% dari bulan lalu</div></div>
            <div class="card"><div class="t-sm t-muted">Pesanan dari boost</div><div class="t-h1">12</div><div class="t-xs t-muted">3 pesanan minggu ini</div></div>
            <div class="card"><div class="t-sm t-muted">Slot Jasa Unggulan</div><div class="t-h1">2 / 3</div><button type="button" class="btn btn-ghost btn-sm" data-go="G03">Tambah boost</button></div>
          </div>
        </div>`;
    },
  };

  // --- Modals (Prototype — *) ---
  function openModal(html) {
    const bd = document.getElementById('modal-backdrop');
    document.getElementById('modal-dialog').innerHTML = html;
    bd.hidden = false;
    bd.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const bd = document.getElementById('modal-backdrop');
    bd.hidden = true;
    bd.setAttribute('aria-hidden', 'true');
  }

  function openGuideModal() {
    openModal(`
      <div class="stack">
        <h2 id="modal-title" class="t-h2">Coba prototipe MaKer</h2>
        <p class="t-sm t-muted" style="margin:0;">Klik kolom untuk memakai contoh isian. Pilihan, filter, dan tombol dapat dicoba. Pembayaran, unggahan, dan pengiriman adalah simulasi; data hanya berlaku selama sesi prototipe.</p>
        <button type="button" class="btn btn-primary btn-block" data-mgo="A01">Mulai dari Landing Page (A01)</button>
        <button type="button" class="btn btn-primary btn-block" data-mgo="D01">Dashboard Penyedia Jasa (D01)</button>
        <button type="button" class="btn btn-primary btn-block" data-mgo="G01">Paket Premium (G01)</button>
        <button type="button" class="btn btn-primary btn-block" data-mgo="E03">Kondisi Kosong (E03)</button>
        <button type="button" class="btn btn-secondary btn-block" id="modal-close-btn">Tutup</button>
      </div>`);
  }

  function openAccountModal() {
    openModal(`
      <div class="stack">
        <h2 id="modal-title" class="t-h2">Akun MaKer</h2>
        <p class="t-sm t-muted" style="margin:0;">Pilih ruang kerja atau kelola akunmu.</p>
        <button type="button" class="btn btn-primary btn-block" data-switch="buyer">Ruang Pembeli (Dimas K.)</button>
        <button type="button" class="btn btn-secondary btn-block" data-switch="provider">Ruang Penyedia (Rina Ayu)</button>
        <button type="button" class="btn btn-secondary btn-block" data-mgo="E01">Pengaturan akun</button>
        <button type="button" class="btn btn-ghost btn-block" data-switch="guest">Keluar</button>
      </div>`);
  }

  function openNotifModal() {
    openModal(`
      <div class="stack">
        <div class="row-between"><h2 id="modal-title" class="t-h2">Notifikasi</h2><button type="button" class="icon-btn" id="modal-close-btn">✕</button></div>
        ${D.notifications.map((n) => `
          <button type="button" class="option-card" style="text-align:left;width:100%;" data-mgo="${n.target}">
            <div style="flex:1;"><strong>${esc(n.title)}</strong><div class="t-xs t-muted">${esc(n.time)}</div></div>
            ${n.unread ? '<span class="chip chip-brand">Baru</span>' : ''}
          </button>`).join('')}
      </div>`);
  }

  function openSimPayModal() {
    openModal(`
      <div class="stack">
        <h2 id="modal-title" class="t-h2">Simulasi pembayaran</h2>
        <p class="t-sm t-muted" style="margin:0;">Pilih hasil untuk menguji alur. Tidak ada dana yang dipindahkan.</p>
        <button type="button" class="btn btn-primary btn-block" data-mgo="B07">Pembayaran berhasil (B07)</button>
        <button type="button" class="btn btn-secondary btn-block" data-mgo="C01">Pembayaran gagal (C01)</button>
        <button type="button" class="btn btn-secondary btn-block" data-mgo="C02">Pembayaran kedaluwarsa (C02)</button>
        <button type="button" class="btn btn-ghost btn-block" id="modal-close-btn">Batal</button>
      </div>`);
  }

  function openConfirmSaved(msg) {
    openModal(`
      <div class="stack" style="text-align:center;">
        <div class="status-icon" style="background:var(--success-bg);color:var(--success);margin-bottom:4px;">${iconSvg('check', 28)}</div>
        <h2 id="modal-title" class="t-h2">${esc(msg || 'Perubahan tersimpan')}</h2>
        <p class="t-sm t-muted" style="margin:0;">Perubahan berhasil disimpan dalam sesi prototipe ini.</p>
        <button type="button" class="btn btn-primary btn-block" id="modal-close-btn">Oke</button>
      </div>`);
  }

  // --- Navigation & Drawer ---
  function go(target) {
    const [id, anchor] = target.split('#');
    if (screens[id]) state.screen = id;
    state.mobileMenuOpen = false;
    window.location.hash = id;
    render();
    if (anchor) {
      setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }), 30);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function renderDrawer() {
    let lastGroup = '';
    const html = D.screens.map((s) => {
      const g = s.group !== lastGroup ? `<div class="proto-group-title">${esc(s.group)}</div>` : '';
      lastGroup = s.group;
      return `${g}<button type="button" class="proto-screen-btn ${state.screen === s.id ? 'is-active' : ''}" data-go="${s.id}"><span class="proto-code">${s.id}</span><span>${esc(s.name)}</span></button>`;
    }).join('');
    document.getElementById('proto-screen-list').innerHTML = html;
    document.getElementById('proto-current-id').textContent = state.screen;
  }

  function render() {
    renderHeader();
    document.getElementById('main-content').innerHTML = (screens[state.screen] || screens.A01)();
    renderFooter();
    renderDrawer();
  }

  // --- Event Delegation ---
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-go],[data-nav],[data-cat],[data-quick-search],[data-filter-cat],[data-pay-method],[data-chat],[data-ptab],[data-wamt],[data-wdest],[data-ntoggle],[data-bill],[data-plan],[data-bsvc],[data-bdays],[data-star],[data-rtag],[data-mgo],[data-switch],[data-login-role],[data-reg-role]');

    if (e.target.closest('#mobile-menu-toggle')) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      renderHeader();
      return;
    }
    if (e.target.closest('#open-account-btn')) return openAccountModal();
    if (e.target.closest('#open-notif-btn')) return openNotifModal();
    if (e.target.closest('#sim-pay-btn')) return openSimPayModal();
    if (e.target.closest('#proto-guide-btn')) return openGuideModal();
    if (e.target.closest('#reset-filter-btn')) { state.searchQuery = ''; state.selectedCategory = 'Semua'; render(); return; }
    if (e.target.closest('#cancel-premium-btn')) {
      return openModal(`
        <div class="stack">
          <h2 id="modal-title" class="t-h2">Batalkan perpanjangan?</h2>
          <p class="t-sm t-muted" style="margin:0;">Fitur Premium tetap aktif sampai akhir periode. Setelah dikonfirmasi, paket tidak diperpanjang otomatis.</p>
          <button type="button" class="btn btn-danger btn-block" id="modal-close-btn">Ya, batalkan perpanjangan</button>
          <button type="button" class="btn btn-secondary btn-block" id="modal-close-btn-2">Tetap berlangganan</button>
        </div>`);
    }
    if (e.target.closest('#modal-close-btn, #modal-close-btn-2') || e.target.id === 'modal-backdrop') {
      closeModal();
      return;
    }
    if (e.target.closest('#proto-nav-toggle')) {
      const dr = document.getElementById('proto-drawer');
      dr.hidden = !dr.hidden;
      return;
    }
    if (e.target.closest('#proto-drawer-close')) {
      document.getElementById('proto-drawer').hidden = true;
      return;
    }

    if (!el) return;
    if (el.tagName === 'A') e.preventDefault();

    if (el.dataset.svc) state.selectedServiceId = el.dataset.svc;
    if (el.dataset.toast) openConfirmSaved(el.dataset.toast);

    if (el.dataset.mgo) { closeModal(); go(el.dataset.mgo); return; }
    if (el.dataset.switch) {
      state.role = el.dataset.switch;
      closeModal();
      go(state.role === 'provider' ? 'D01' : state.role === 'buyer' ? 'B08' : 'A01');
      return;
    }
    if (el.dataset.loginRole) { state.role = el.dataset.loginRole; go(state.role === 'provider' ? 'D01' : 'B08'); return; }
    if (el.dataset.regRole) {
      state.role = el.dataset.regRole;
      el.parentElement.querySelectorAll('.option-card').forEach((c) => c.classList.remove('is-selected'));
      el.classList.add('is-selected');
      return;
    }
    if (el.dataset.cat) { state.selectedCategory = el.dataset.cat; go('B01'); return; }
    if (el.dataset.quickSearch) { state.searchQuery = el.dataset.quickSearch; state.selectedCategory = 'Semua'; go('B01'); return; }
    if (el.dataset.filterCat) { state.selectedCategory = el.dataset.filterCat; render(); return; }
    if (el.dataset.payMethod) { state.paymentMethod = el.dataset.payMethod; render(); return; }
    if (el.dataset.chat) { state.activeChatId = el.dataset.chat; render(); return; }
    if (el.dataset.ptab) { state.providerOrderTab = el.dataset.ptab; render(); return; }
    if (el.dataset.wamt) { state.withdrawAmount = Number(el.dataset.wamt); render(); return; }
    if (el.dataset.wdest) { state.withdrawDest = el.dataset.wdest; render(); return; }
    if (el.dataset.ntoggle) { state.notifPrefs[el.dataset.ntoggle] = !state.notifPrefs[el.dataset.ntoggle]; render(); return; }
    if (el.dataset.bill) { state.billingCycle = el.dataset.bill; render(); return; }
    if (el.dataset.plan) { state.selectedPlan = el.dataset.plan; go('G02'); return; }
    if (el.dataset.bsvc) { state.boostServiceId = el.dataset.bsvc; render(); return; }
    if (el.dataset.bdays) { state.boostDays = Number(el.dataset.bdays); render(); return; }
    if (el.dataset.star) { state.reviewRating = Number(el.dataset.star); render(); return; }
    if (el.dataset.rtag) {
      const t = el.dataset.rtag;
      state.reviewTags = state.reviewTags.includes(t) ? state.reviewTags.filter((x) => x !== t) : [...state.reviewTags, t];
      render();
      return;
    }
    if (el.dataset.nav) { go(el.dataset.nav); return; }
    if (el.dataset.go) {
      document.getElementById('proto-drawer').hidden = true;
      go(el.dataset.go);
    }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'hero-search-form') {
      state.searchQuery = document.getElementById('hero-search-input').value;
      go('B01');
    } else if (e.target.id === 'login-form') {
      state.role = 'buyer';
      go('B08');
    } else if (e.target.id === 'register-form') {
      go('A04');
    } else if (e.target.id === 'chat-form') {
      const inp = document.getElementById('chat-input');
      const txt = inp.value.trim();
      if (!txt) return;
      const chat = D.chats.find((c) => c.id === state.activeChatId);
      chat.messages.push({ from: 'out', text: txt });
      chat.preview = txt;
      render();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'explore-search') {
      state.searchQuery = e.target.value;
      render();
      const el = document.getElementById('explore-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'explore-sort') { state.sortBy = e.target.value; render(); }
  });

  window.addEventListener('hashchange', () => {
    const id = window.location.hash.replace('#', '').split('#')[0];
    if (screens[id] && id !== state.screen) { state.screen = id; render(); }
  });

  const initId = window.location.hash.replace('#', '');
  if (screens[initId]) state.screen = initId;
  render();
})();

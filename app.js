(() => {
  const D = window.MAKER_DATA;
  const STORAGE_KEY = 'maker_app_v1';

  function defaultData() {
    return {
      user: {
        loggedIn: false,
        name: 'Dimas Kusuma',
        initials: 'DK',
        email: 'dimas@kampus.ac.id',
        role: 'buyer', // 'buyer' | 'provider'
        plan: 'Pro',
        autoRenew: true,
        availableBalance: 1240000,
      },
      services: JSON.parse(JSON.stringify(D.services)),
      buyerOrders: JSON.parse(JSON.stringify(D.buyerOrders)),
      providerOrders: JSON.parse(JSON.stringify(D.providerOrders)),
      chats: JSON.parse(JSON.stringify(D.chats)),
      transactions: JSON.parse(JSON.stringify(D.transactions)),
      notifications: JSON.parse(JSON.stringify(D.notifications)),
      needs: [],
      notifPrefs: { pesanan: true, pesan: true, promo: false },
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      return { ...defaultData(), ...parsed };
    } catch {
      return defaultData();
    }
  }

  const store = loadStore();
  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
  }

  const ui = {
    screen: 'A01',
    selectedServiceId: store.services[0]?.id || 'svc-logo',
    activeOrderId: store.buyerOrders[0]?.id || '#MK-20418',
    searchQuery: '',
    selectedCategory: 'Semua',
    sortBy: 'relevan',
    paymentMethod: 'QRIS',
    orderBrief: '',
    activeChatId: store.chats[0]?.id || 'chat-rina',
    providerOrderTab: 'Semua',
    withdrawAmount: 500000,
    withdrawDest: 'BCA',
    billingCycle: 'monthly',
    selectedPlan: 'Pro',
    boostServiceId: 'svc-logo',
    boostDays: 7,
    reviewRating: 5,
    reviewTags: ['Tepat waktu', 'Hasil rapi'],
    mobileMenuOpen: false,
    draftService: { title: 'Desain Poster & Feed Kampus', desc: '', price: 75000, days: 2, category: 'Desain Grafis', thumb: 'assets/thumbs/svc-poster.jpg' },
    draftDeliveryFiles: ['hasil-final.png', 'dokumen-pendukung.pdf'],
    regRole: 'buyer',
  };

  // --- Helpers ---
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  const getService = (id = ui.selectedServiceId) => store.services.find((s) => s.id === id) || store.services[0];
  const getOrder = (id = ui.activeOrderId) => store.buyerOrders.find((o) => o.id === id) || store.buyerOrders[0];
  const makeInitials = (name) => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() || '').join('') || 'MK';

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

  function thumbIllustration(svc, customHeight) {
    const style = customHeight ? `style="height:${customHeight}px"` : '';
    return `
      <div class="service-thumb" ${style}>
        ${svc.featured ? '<span class="chip chip-pro service-thumb-badge">Unggulan</span>' : svc.pro ? '<span class="chip chip-pro service-thumb-badge">Pro</span>' : ''}
        <img src="${esc(svc.thumb || 'assets/thumbs/svc-logo.jpg')}" alt="${esc(svc.title)}" loading="lazy" />
      </div>`;
  }

  function renderServiceCard(svc) {
    return `
      <article class="service-card card-link" data-go="B02" data-svc="${esc(svc.id)}" tabindex="0" role="button" aria-label="${esc(svc.title)}">
        ${thumbIllustration(svc)}
        <div class="service-body">
          <div class="service-seller">
            <span class="avatar-circle" style="width:26px;height:26px;font-size:11px;background:${svc.accent || '#2358E8'}">${esc(svc.initials)}</span>
            <span>${esc(svc.seller)}</span>
            <span style="margin-left:auto;color:var(--ink)">★ ${Number(svc.rating).toFixed(1).replace('.', ',')} <span class="t-muted">(${svc.reviews})</span></span>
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

  // --- Toast & Modal Animations ---
  function showToast(msg, variant = 'success') {
    const region = document.getElementById('toast-region');
    const el = document.createElement('div');
    el.className = `toast is-${variant}`;
    el.innerHTML = `${iconSvg(variant === 'danger' ? 'alert' : 'check', 18)}<span>${esc(msg)}</span>`;
    region.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 210);
    }, 2800);
  }

  function openModal(html) {
    const bd = document.getElementById('modal-backdrop');
    bd.classList.remove('is-closing');
    document.getElementById('modal-dialog').innerHTML = html;
    bd.hidden = false;
    bd.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const bd = document.getElementById('modal-backdrop');
    if (bd.hidden) return;
    bd.classList.add('is-closing');
    setTimeout(() => {
      bd.hidden = true;
      bd.classList.remove('is-closing');
      bd.setAttribute('aria-hidden', 'true');
    }, 170);
  }

  // --- Header & Footer ---
  function detectMode(id) {
    if (id.startsWith('D') || id.startsWith('G')) return 'provider';
    if (!store.user.loggedIn && (id === 'A01' || id.startsWith('A0') || id === 'B01' || id === 'B02' || id === 'B03')) {
      return 'guest';
    }
    return store.user.role === 'provider' ? 'provider' : 'buyer';
  }

  function renderHeader() {
    const mode = detectMode(ui.screen);
    const unreadCount = store.notifications.filter((n) => n.unread).length;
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
      const active = l.go === ui.screen ? 'is-active' : '';
      return `<a href="#${l.go}" class="nav-link ${active}" data-nav="${l.go}">${esc(l.label)}</a>`;
    }).join('');

    const rightHtml = !store.user.loggedIn && mode === 'guest'
      ? `<div class="nav-actions">
           <button type="button" class="btn btn-secondary btn-sm desktop-only" data-go="A02">Masuk</button>
           <button type="button" class="btn btn-primary btn-sm desktop-only" data-go="A03">Daftar</button>
           <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-label="Menu">${iconSvg('menu')}</button>
         </div>`
      : `<div class="nav-actions">
           <button type="button" class="icon-btn" id="open-notif-btn" aria-label="Notifikasi">
             ${iconSvg('bell')}
             ${unreadCount ? '<span class="notif-dot"></span>' : ''}
           </button>
           <button type="button" class="avatar-btn" id="open-account-btn" aria-label="Menu Akun">
             <span class="avatar-circle">${esc(mode === 'provider' && !store.user.loggedIn ? 'RA' : store.user.initials)}</span>
             <span class="desktop-only">${esc(mode === 'provider' && !store.user.loggedIn ? 'Rina Ayu' : store.user.name)}</span>
           </button>
           <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-label="Menu">${iconSvg('menu')}</button>
         </div>`;

    document.getElementById('site-header').innerHTML = `
      <div class="wrap nav-bar">
        <a href="#A01" class="logo" data-go="A01"><span class="logo-mark">M</span><span>MaKer</span></a>
        <nav class="nav-links" aria-label="Navigasi utama">${navHtml}</nav>
        ${rightHtml}
      </div>
      ${ui.mobileMenuOpen ? `
        <div class="mobile-drawer">
          ${links.map((l) => `<a href="#${l.go}" class="nav-link ${l.go === ui.screen ? 'is-active' : ''}" data-nav="${l.go}">${esc(l.label)}</a>`).join('')}
          ${!store.user.loggedIn ? `<div class="row mt-16"><button class="btn btn-secondary btn-block" data-go="A02">Masuk</button><button class="btn btn-primary btn-block" data-go="A03">Daftar</button></div>` : ''}
        </div>` : ''}`;
  }

  function renderFooter() {
    const full = ui.screen === 'A01' || ui.screen === 'B01';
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
                 <a href="#A01#cara-kerja" data-nav="A01#cara-kerja">Cara Kerja</a>
                 <a href="#A03" data-go="A03">Jadi Penyedia</a>
                 <a href="#B16" data-go="B16">Posting Kebutuhan</a>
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
                 <a href="#C03" data-go="C03">Komplain &amp; Refund</a>
                 <a href="#G01" data-go="G01">MaKer Premium</a>
                 <a href="#E01" data-go="E01">Pengaturan Akun</a>
               </div>
             </div>
           </div>
           <div class="footer-bottom">
             <span>© 2026 MaKer. Dibuat untuk mahasiswa Indonesia.</span>
             <span>Pembayaran aman dengan sistem rekening bersama</span>
           </div>
         </div>`
      : `<div class="wrap footer-bottom" style="padding-top:0;">
           <a href="#A01" class="logo" data-go="A01"><span class="logo-mark">M</span><span>MaKer</span></a>
           <span>© 2026 MaKer. Dibuat untuk mahasiswa Indonesia.</span>
         </div>`;
  }

  // --- Screens ---
  const screens = {
    A01() {
      const featured = store.services[0];
      const picks = store.services.slice(0, 3);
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
                <input id="login-email" class="input" type="email" value="${esc(store.user.email)}" required />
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
            <div class="row" style="justify-content:center;color:var(--muted);font-size:14px;">atau masuk cepat sebagai</div>
            <div class="grid-2">
              <button type="button" class="btn btn-secondary" data-login-role="buyer">Pembeli</button>
              <button type="button" class="btn btn-secondary" data-login-role="provider">Penyedia Jasa</button>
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
              <div class="option-card ${ui.regRole === 'buyer' ? 'is-selected' : ''}" data-reg-role="buyer">
                <span class="radio-dot"></span>
                <div><div style="font-weight:700;">Cari jasa</div><div class="t-xs t-muted">Saya butuh jasa</div></div>
              </div>
              <div class="option-card ${ui.regRole === 'provider' ? 'is-selected' : ''}" data-reg-role="provider">
                <span class="radio-dot"></span>
                <div><div style="font-weight:700;">Tawarkan jasa</div><div class="t-xs t-muted">Saya mahasiswa freelancer</div></div>
              </div>
            </div>
            <form class="stack" id="register-form">
              <div class="field"><label for="reg-name">Nama lengkap</label><input id="reg-name" class="input" placeholder="Contoh: Dimas Kusuma" required /></div>
              <div class="field"><label for="reg-email">Email kampus / pribadi</label><input id="reg-email" class="input" type="email" placeholder="nama@kampus.ac.id" required /></div>
              <div class="field"><label for="reg-pass">Kata sandi</label><input id="reg-pass" class="input" type="password" minlength="6" placeholder="Minimal 6 karakter" required /></div>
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
            <p class="t-muted" style="margin:0;">Kami mengirim kode 6 angka ke <strong>${esc(store.user.email)}</strong>. Masukkan kodenya di bawah.</p>
            <div class="otp-row">
              ${['4', '8', '2', '9', '1', '6'].map((d) => `<input class="otp-box" maxlength="1" value="${d}" aria-label="Digit OTP" />`).join('')}
            </div>
            <button type="button" class="btn btn-primary btn-block" id="verify-otp-btn">Verifikasi akun</button>
            <p class="t-sm t-muted" style="margin:0;">Belum menerima kode? <button type="button" class="btn-ghost" style="border:none;font-weight:700;cursor:pointer;" id="resend-otp-btn">Kirim ulang kode</button></p>
          </div>
        </div>`;
    },

    A05() {
      return `
        <div class="wrap auth-wrap">
          <div class="card stack">
            <h1 class="t-h1">Lupa kata sandi?</h1>
            <p class="t-muted" style="margin:0;">Masukkan email akunmu. Kami kirim tautan untuk membuat kata sandi baru.</p>
            <div class="field"><label for="forgot-email">Email</label><input id="forgot-email" class="input" type="email" value="${esc(store.user.email)}" /></div>
            <button type="button" class="btn btn-primary btn-block" data-go="A06" data-toast="Tautan reset dikirim ke email">Kirim tautan reset</button>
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
            <button type="button" class="btn btn-primary btn-block" data-go="A02" data-toast="Kata sandi berhasil diperbarui">Simpan kata sandi</button>
          </div>
        </div>`;
    },

    B01() {
      const cats = ['Semua', 'Desain Grafis', 'Edit Video', 'Edit Foto', 'Desain PPT', 'Website', 'Programming', 'Penulisan'];
      let list = store.services.filter((s) => {
        const matchCat = ui.selectedCategory === 'Semua' || s.category === ui.selectedCategory;
        const q = ui.searchQuery.trim().toLowerCase();
        const matchQ = !q || s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.seller.toLowerCase().includes(q);
        return matchCat && matchQ;
      });
      if (ui.sortBy === 'termurah') list = [...list].sort((a, b) => a.price - b.price);
      if (ui.sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
      // Featured services float first in 'relevan'
      if (ui.sortBy === 'relevan') list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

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
              <input type="search" id="explore-search" value="${esc(ui.searchQuery)}" placeholder="Cari PPT, poster, tutor, atau jasa lainnya" aria-label="Cari jasa" />
              <select class="select" id="explore-sort" style="width:auto;min-height:40px;border:none;background:var(--bg);">
                <option value="relevan" ${ui.sortBy === 'relevan' ? 'selected' : ''}>Urutkan: Paling relevan</option>
                <option value="termurah" ${ui.sortBy === 'termurah' ? 'selected' : ''}>Harga: Termurah</option>
                <option value="rating" ${ui.sortBy === 'rating' ? 'selected' : ''}>Rating tertinggi</option>
              </select>
            </div>

            <div class="row" role="tablist" aria-label="Filter kategori">
              ${cats.map((c) => `<button type="button" class="filter-pill ${ui.selectedCategory === c ? 'is-active' : ''}" data-filter-cat="${esc(c)}">${esc(c)}</button>`).join('')}
            </div>

            <div class="t-sm t-muted">Menampilkan ${list.length} jasa${ui.searchQuery ? ` untuk "${esc(ui.searchQuery)}"` : ''}</div>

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
      const revs = s.reviewsList || [];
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
                ${thumbIllustration(s, 320)}
              </div>
              <div class="card stack">
                <h1 class="t-h1">${esc(s.title)}</h1>
                <div class="row">
                  <button type="button" class="avatar-btn" data-go="B03">
                    <span class="avatar-circle" style="background:${s.accent || '#2358E8'}">${esc(s.initials)}</span>
                    <span>${esc(s.seller)}</span>
                  </button>
                  <span class="t-sm t-muted">${esc(s.campus)}</span>
                  <span class="t-sm" style="font-weight:700;">★ ${Number(s.rating).toFixed(1).replace('.', ',')} (${s.reviews} ulasan)</span>
                </div>
                <hr class="divider" />
                <h2 class="t-h2">Tentang jasa</h2>
                <p style="margin:0;">${esc(s.desc)}</p>
                <div class="grid-2">
                  ${(s.includes || []).map((inc) => `<div class="row" style="gap:8px;"><span style="color:var(--success);">${iconSvg('check', 18)}</span><span>${esc(inc)}</span></div>`).join('')}
                </div>
              </div>
              <div class="card stack">
                <h2 class="t-h2">Ulasan terbaru</h2>
                <div class="stack-sm">
                  ${revs.map((r) => `
                    <div style="padding:14px;background:var(--bg);border-radius:14px;">
                      <div class="row"><strong>${esc(r.author)}</strong><span class="t-xs" style="color:#F59E0B;">${'★'.repeat(r.rating)}</span></div>
                      <p class="t-sm" style="margin:6px 0 0;">${esc(r.text)}</p>
                    </div>`).join('')}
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
      const rinaSvcs = store.services.filter((x) => x.seller.includes('Rina'));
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
                  <textarea id="checkout-brief" class="textarea" placeholder="Nama organisasi, warna favorit, contoh yang kamu suka…">${esc(ui.orderBrief)}</textarea>
                </div>
              </div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan pembayaran</h2>
              <div class="row-between"><span>Harga jasa</span><strong>${rp(s.price)}</strong></div>
              <div class="row-between"><span>Biaya layanan</span><strong>${rp(fee)}</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="font-size:20px;color:var(--brand);">${rp(s.price + fee)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" id="checkout-next-btn">Lanjut ke pembayaran</button>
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
                <div class="option-card ${ui.paymentMethod === name ? 'is-selected' : ''}" data-pay-method="${esc(name)}" role="radio" aria-checked="${ui.paymentMethod === name}" tabindex="0">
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
              <button type="button" class="btn btn-primary btn-block" id="create-order-btn">Bayar sekarang</button>
              <p class="t-xs t-muted" style="margin:0;">Pembayaran diproses MaKer dan tidak langsung ke penyedia.</p>
            </aside>
          </div>
        </div>`;
    },

    B06() {
      const ord = getOrder();
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--warning-bg);color:var(--warning);">${iconSvg('clock', 30)}</div>
            <h1 class="t-h1">Menunggu pembayaranmu</h1>
            <p class="t-muted" style="margin:0;">Selesaikan dalam <strong>23 jam 58 menit</strong>. Setelah itu pesanan dibatalkan otomatis.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>Metode</span><strong>${esc(ui.paymentMethod)}</strong></div>
              <div class="row-between mt-16"><span>No. pesanan</span><strong>${esc(ord.id)}</strong></div>
              <div class="row-between mt-16"><span>Total</span><strong style="color:var(--brand);">${rp(ord.total)}</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" id="confirm-pay-btn">Saya sudah bayar</button>
            <button type="button" class="btn btn-secondary btn-block" data-go="B05">Ganti metode pembayaran</button>
          </div>
        </div>`;
    },

    B07() {
      const ord = getOrder();
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--success-bg);color:var(--success);">${iconSvg('check', 30)}</div>
            <h1 class="t-h1">Pembayaran berhasil</h1>
            <p class="t-muted" style="margin:0;">Dana kami tahan dengan aman. Penyedia sudah diberi tahu dan mulai mengerjakan.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>No. pesanan</span><strong>${esc(ord.id)}</strong></div>
              <div class="row-between mt-16"><span>Jasa</span><strong>${esc(ord.title)}</strong></div>
              <div class="row-between mt-16"><span>Total dibayar</span><strong style="color:var(--success);">${rp(ord.total)}</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B09">Lihat detail pesanan</button>
            <button type="button" class="btn btn-secondary btn-block" data-go="B08">Ke Dashboard</button>
          </div>
        </div>`;
    },

    B08() {
      if (!store.buyerOrders.length) return screens.E03();
      const activeCount = store.buyerOrders.filter((o) => o.status !== 'Selesai').length;
      const waitCount = store.buyerOrders.filter((o) => o.status === 'Menunggu pembayaran').length;
      const reviewCount = store.buyerOrders.filter((o) => o.status === 'Perlu diperiksa').length;
      const doneCount = store.buyerOrders.filter((o) => o.status === 'Selesai').length;

      return `
        <div class="section wrap stack">
          <div class="page-head">
            <div>
              <h1 class="t-h1">Halo, ${esc(store.user.name.split(' ')[0])}</h1>
              <p class="t-muted" style="margin:4px 0 0;">Pantau pesananmu di sini.</p>
            </div>
            <div class="row">
              <button type="button" class="btn btn-secondary" data-go="B16">Posting kebutuhan</button>
              <button type="button" class="btn btn-primary" data-go="B01">Cari jasa lain</button>
            </div>
          </div>
          <div class="stats-card">
            <div><div class="stat-num">${activeCount}</div><div class="stat-label">Pesanan aktif</div></div>
            <div><div class="stat-num">${waitCount}</div><div class="stat-label">Menunggu pembayaran</div></div>
            <div><div class="stat-num">${reviewCount}</div><div class="stat-label">Perlu diperiksa</div></div>
            <div><div class="stat-num">${doneCount}</div><div class="stat-label">Selesai</div></div>
          </div>
          <div class="card">
            <h2 class="t-h2" style="margin-bottom:14px;">Daftar pesanan</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Jasa</th><th>Penyedia</th><th>Status</th><th>Total</th><th>Aksi</th></tr></thead>
                <tbody>
                  ${store.buyerOrders.map((o) => `
                    <tr>
                      <td><strong>${esc(o.title)}</strong><div class="t-xs t-muted">${esc(o.id)}</div></td>
                      <td>${esc(o.seller)}</td>
                      <td><span class="chip chip-${o.chip}">${esc(o.status)}</span></td>
                      <td><strong>${rp(o.total)}</strong></td>
                      <td><button type="button" class="btn btn-secondary btn-sm" data-open-order="${esc(o.id)}">Buka</button></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          ${store.needs.length ? `
            <div class="card stack-sm">
              <h2 class="t-h2">Kebutuhan yang kamu posting</h2>
              ${store.needs.map((n) => `
                <div class="row-between" style="padding:12px 14px;background:var(--bg);border-radius:12px;">
                  <div><strong>${esc(n.title)}</strong><div class="t-xs t-muted">Tenggat: ${esc(n.due)}</div></div>
                  <strong>${rp(n.budget)}</strong>
                </div>`).join('')}
            </div>` : ''}
        </div>`;
    },

    B09() {
      const ord = getOrder();
      const stepIdx = ord.status === 'Selesai' ? 3 : ord.status === 'Perlu diperiksa' ? 2 : ord.status === 'Menunggu pembayaran' ? 0 : 1;
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#B08" data-go="B08">Pesanan Saya</a><span>/</span><span>${esc(ord.id)}</span></nav>
          <h1 class="t-h1" style="margin-bottom:20px;">${esc(ord.title)}</h1>
          ${renderStepper(['Dibayar', 'Dikerjakan', 'Diperiksa', 'Selesai'], stepIdx)}
          <div class="split-main">
            <div class="stack">
              <div class="card stack-sm">
                <h2 class="t-h2">Status &amp; riwayat</h2>
                <div class="row-between"><span>Status saat ini</span><span class="chip chip-${ord.chip}">${esc(ord.status)}</span></div>
                <div class="row-between"><span>Penyedia</span><strong>${esc(ord.seller)}</strong></div>
                <div class="row-between"><span>Sisa revisi</span><strong>${ord.revisionsLeft ?? 2}x</strong></div>
              </div>
              <div class="card stack-sm">
                <h2 class="t-h2">Brief kamu</h2>
                <p style="margin:0;">${esc(ord.brief || 'Sesuai deskripsi jasa.')}</p>
              </div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Pembayaran</h2>
              <div class="row-between"><span>Total</span><strong>${rp(ord.total)}</strong></div>
              <span class="chip chip-brand" style="justify-content:center;">${ord.status === 'Selesai' ? 'Dana sudah diteruskan' : 'Dana ditahan MaKer'}</span>
              ${ord.status === 'Menunggu pembayaran' ? `<button type="button" class="btn btn-primary btn-block" data-go="B06">Selesaikan pembayaran</button>` : ''}
              ${ord.status === 'Perlu diperiksa' ? `<button type="button" class="btn btn-primary btn-block" data-go="B11">Periksa hasil pekerjaan</button>` : ''}
              ${ord.status === 'Selesai' ? `<button type="button" class="btn btn-primary btn-block" data-go="B15">Beri ulasan</button>` : ''}
              <button type="button" class="btn btn-secondary btn-block" data-go="B10">Kirim pesan ke penyedia</button>
              ${ord.status !== 'Selesai' ? `<button type="button" class="btn btn-ghost btn-block" data-go="C03">Ajukan komplain / batal</button>` : ''}
            </aside>
          </div>
        </div>`;
    },

    B10() {
      const active = store.chats.find((c) => c.id === ui.activeChatId) || store.chats[0];
      return `
        <div class="section wrap">
          <h1 class="t-h1" style="margin-bottom:20px;">Pesan</h1>
          <div class="chat-shell">
            <div class="chat-list">
              ${store.chats.map((c) => `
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
                <div class="row"><span class="avatar-circle">${esc(active.initials)}</span><div><strong>${esc(active.name)}</strong><div class="t-xs" style="color:${active.online ? 'var(--success)' : 'var(--muted)'};">${active.online ? 'Online' : 'Offline'}</div></div></div>
                <button type="button" class="btn btn-secondary btn-sm" data-go="B08">Lihat pesanan</button>
              </div>
              <div class="chat-messages" id="chat-messages">
                ${active.messages.map((m) => `<div class="bubble ${m.from}">${esc(m.text)}</div>`).join('')}
              </div>
              <form class="chat-compose" id="chat-form">
                <input class="input" id="chat-input" placeholder="Tulis pesan…" aria-label="Tulis pesan" autocomplete="off" />
                <button type="submit" class="btn btn-primary">Kirim</button>
              </form>
            </div>
          </div>
        </div>`;
    },

    B11() {
      const ord = getOrder();
      const files = ord.files?.length ? ord.files : ['hasil-final.png', 'dokumen.pdf'];
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#B09" data-go="B09">Pesanan ${esc(ord.id)}</a><span>/</span><span>Periksa hasil</span></nav>
          <h1 class="t-h1">Periksa hasil pekerjaan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Penyedia sudah mengirim hasil akhir. Cek dulu sebelum menyetujui.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">File hasil</h2>
              ${files.map((f) => `
                <div class="row-between" style="padding:12px 14px;background:var(--bg);border-radius:12px;">
                  <strong>${esc(f)}</strong>
                  <button type="button" class="btn btn-secondary btn-sm" data-download="${esc(f)}">Unduh</button>
                </div>`).join('')}
              ${ord.note ? `<p class="t-sm t-muted" style="margin:0;">Catatan penyedia: ${esc(ord.note)}</p>` : ''}
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Keputusanmu</h2>
              <button type="button" class="btn btn-primary btn-block" data-go="B13">Setujui hasil pekerjaan</button>
              <button type="button" class="btn btn-secondary btn-block" data-go="B12">Minta revisi (${ord.revisionsLeft ?? 2} tersisa)</button>
              <p class="t-xs t-muted" style="margin:0;">Tidak ada respons? Pesanan otomatis disetujui dalam 3 hari.</p>
            </aside>
          </div>
        </div>`;
    },

    B12() {
      const ord = getOrder();
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#B09" data-go="B09">Pesanan ${esc(ord.id)}</a><span>/</span><span>Minta revisi</span></nav>
          <h1 class="t-h1">Minta revisi</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Jelaskan bagian yang ingin diubah supaya penyedia langsung paham.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Detail revisi</h2>
              <div class="field">
                <label for="rev-note">Apa yang perlu diubah?</label>
                <textarea id="rev-note" class="textarea" placeholder="Jelaskan sejelas mungkin…"></textarea>
              </div>
              <button type="button" class="btn btn-primary" id="submit-revision-btn">Kirim permintaan revisi</button>
            </div>
            <aside class="card sticky-side stack-sm">
              <div class="row-between"><span>Sisa revisi</span><strong>${ord.revisionsLeft ?? 2}</strong></div>
              <p class="t-xs t-muted" style="margin:0;">Revisi tambahan bisa dibahas lewat pesan.</p>
            </aside>
          </div>
        </div>`;
    },

    B13() {
      const ord = getOrder();
      const net = Math.max(0, ord.total - 5000);
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <h1 class="t-h1">Setujui hasil dan teruskan dana?</h1>
            <p class="t-muted" style="margin:0;">Setelah disetujui, dana ${rp(net)} langsung diteruskan ke ${esc(ord.seller)} dan tidak bisa dibatalkan.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>Jasa</span><strong>${esc(ord.title)}</strong></div>
              <div class="row-between mt-16"><span>Dana diteruskan</span><strong style="color:var(--brand);">${rp(net)}</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" id="approve-order-btn">Ya, setujui &amp; teruskan dana</button>
            <button type="button" class="btn btn-secondary btn-block" data-go="B11">Kembali</button>
          </div>
        </div>`;
    },

    B14() {
      const ord = getOrder();
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--success-bg);color:var(--success);">${iconSvg('check', 30)}</div>
            <h1 class="t-h1">Pesanan selesai</h1>
            <p class="t-muted" style="margin:0;">Terima kasih sudah memakai MaKer. Dana sudah diteruskan ke penyedia.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>No. pesanan</span><strong>${esc(ord.id)}</strong></div>
              <div class="row-between mt-16"><span>Total dibayar</span><strong>${rp(ord.total)}</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B15">Beri ulasan</button>
            <button type="button" class="btn btn-secondary btn-block" data-go="B08">Kembali ke Dashboard</button>
          </div>
        </div>`;
    },

    B15() {
      const ord = getOrder();
      const tags = ['Tepat waktu', 'Komunikatif', 'Hasil rapi', 'Sesuai brief'];
      return `
        <div class="wrap auth-wrap">
          <div class="card stack">
            <h1 class="t-h1">Bagaimana hasil kerja ${esc(ord.seller)}?</h1>
            <p class="t-muted" style="margin:0;">Ulasanmu membantu mahasiswa lain memilih jasa.</p>
            <div class="row" style="font-size:28px;">
              ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="icon-btn" style="border:none;font-size:24px;color:${n <= ui.reviewRating ? '#F59E0B' : '#DDE4F0'}" data-star="${n}">★</button>`).join('')}
            </div>
            <div class="row">
              ${tags.map((t) => `<button type="button" class="filter-pill ${ui.reviewTags.includes(t) ? 'is-active' : ''}" data-rtag="${esc(t)}">${esc(t)}</button>`).join('')}
            </div>
            <div class="field">
              <label for="rev-txt">Ceritakan pengalamanmu</label>
              <textarea id="rev-txt" class="textarea" placeholder="Tulis ulasan singkat…"></textarea>
            </div>
            <button type="button" class="btn btn-primary btn-block" id="submit-review-btn">Kirim ulasan</button>
          </div>
        </div>`;
    },

    B16() {
      return `
        <div class="section wrap">
          <h1 class="t-h1">Posting kebutuhan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Ceritakan kebutuhanmu, penyedia jasa akan mengirim penawaran.</p>
          <div class="split-main">
            <form class="card stack" id="post-need-form">
              <h2 class="t-h2">Detail kebutuhan</h2>
              <div class="field"><label for="need-title">Judul kebutuhan</label><input id="need-title" class="input" placeholder="Contoh: Butuh desain poster acara kampus" required /></div>
              <div class="field"><label for="need-desc">Deskripsi</label><textarea id="need-desc" class="textarea" placeholder="Jelaskan target, ukuran, dan referensi…" required></textarea></div>
              <div class="grid-2">
                <div class="field"><label for="need-budget">Budget (Rp)</label><input id="need-budget" class="input" type="number" value="150000" required /></div>
                <div class="field"><label for="need-due">Tenggat</label><input id="need-due" class="input" type="date" value="2026-12-10" required /></div>
              </div>
              <button type="submit" class="btn btn-primary">Posting kebutuhan</button>
            </form>
            <aside class="card sticky-side stack-sm">
              <h2 class="t-h2">Tips supaya cepat dapat penawaran</h2>
              <div class="row">${iconSvg('check', 18)} <span>Tulis tujuan dengan jelas</span></div>
              <div class="row">${iconSvg('check', 18)} <span>Sertakan contoh referensi</span></div>
              <div class="row">${iconSvg('check', 18)} <span>Tentukan budget yang realistis</span></div>
            </aside>
          </div>
        </div>`;
    },

    C03() {
      const ord = getOrder();
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#B09" data-go="B09">Pesanan ${esc(ord.id)}</a><span>/</span><span>Komplain atau pembatalan</span></nav>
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
      const ord = getOrder();
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--success-bg);color:var(--success);">${iconSvg('check', 30)}</div>
            <h1 class="t-h1">Pengajuan pengembalian dana diterima</h1>
            <p class="t-muted" style="margin:0;">${rp(ord.total)} akan diproses ke metode pembayaranmu dalam 1–3 hari kerja.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>No. pengembalian</span><strong>RF-0092</strong></div>
              <div class="row-between mt-16"><span>Pesanan</span><strong>${esc(ord.id)}</strong></div>
              <div class="row-between mt-16"><span>Jumlah</span><strong style="color:var(--success);">${rp(ord.total)}</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-block" data-go="B08">Kembali ke Dashboard</button>
          </div>
        </div>`;
    },

    D01() {
      const myServices = store.services.filter((s) => s.seller.includes('Rina') || s.seller === store.user.name);
      return `
        <div class="section wrap stack">
          <div class="page-head">
            <div><h1 class="t-h1">Halo, ${esc(store.user.loggedIn ? store.user.name.split(' ')[0] : 'Rina')}</h1><p class="t-muted" style="margin:4px 0 0;">Ini ringkasan jasamu hari ini.</p></div>
            <div class="row">
              <button type="button" class="btn btn-secondary" data-go="G03">Boost Jasa</button>
              <button type="button" class="btn btn-primary" data-go="D02">Tambah jasa baru</button>
            </div>
          </div>
          <div class="stats-card">
            <div><div class="stat-num">${rp(store.user.availableBalance)}</div><div class="stat-label">Saldo tersedia</div></div>
            <div><div class="stat-num">${store.providerOrders.filter((o) => o.status === 'Pesanan baru').length}</div><div class="stat-label">Pesanan baru</div></div>
            <div><div class="stat-num">${store.providerOrders.filter((o) => o.status === 'Dikerjakan').length}</div><div class="stat-label">Sedang dikerjakan</div></div>
            <div><div class="stat-num">4,9 ★</div><div class="stat-label">Rating</div></div>
          </div>
          <div class="card">
            <h2 class="t-h2" style="margin-bottom:14px;">Pesanan yang perlu tindakan</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Pesanan</th><th>Pembeli</th><th>Tenggat</th><th>Status</th><th>Aksi</th></tr></thead>
                <tbody>
                  ${store.providerOrders.slice(0, 4).map((o) => `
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
            <h2 class="t-h2" style="margin-bottom:14px;">Jasa aktif (${myServices.length})</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Jasa</th><th>Kategori</th><th>Harga</th><th>Pesanan</th><th>Status</th></tr></thead>
                <tbody>
                  ${myServices.map((s) => `
                    <tr>
                      <td><strong>${esc(s.title)}</strong></td>
                      <td>${esc(s.category)}</td>
                      <td>${rp(s.price)}</td>
                      <td>${s.ordersDone}</td>
                      <td><span class="chip chip-success">Aktif</span></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>`;
    },

    D02() {
      const previewSvc = {
        id: 'preview',
        title: ui.draftService.title || 'Judul jasa kamu',
        category: ui.draftService.category,
        seller: store.user.loggedIn ? store.user.name : 'Rina Ayu Lestari',
        initials: store.user.loggedIn ? store.user.initials : 'RA',
        rating: 5.0,
        reviews: 0,
        price: Number(ui.draftService.price) || 0,
        days: Number(ui.draftService.days) || 1,
        revisions: '2x revisi',
        pro: store.user.plan !== 'Gratis',
        thumb: ui.draftService.thumb,
      };
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#D01" data-go="D01">Dashboard</a><span>/</span><span>Tambah jasa</span></nav>
          <h1 class="t-h1">Tambah jasa baru</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Isi sejelas mungkin supaya pembeli langsung paham.</p>
          <div class="split-main">
            <form class="card stack" id="add-service-form">
              <h2 class="t-h2">Informasi jasa</h2>
              <div class="field"><label for="d2-title">Judul jasa</label><input id="d2-title" class="input" value="${esc(ui.draftService.title)}" required /></div>
              <div class="field">
                <label for="d2-cat">Kategori</label>
                <select id="d2-cat" class="select">
                  ${D.categories.map((c) => `<option value="${esc(c.id)}" ${ui.draftService.category === c.id ? 'selected' : ''}>${esc(c.id)}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label for="d2-desc">Deskripsi</label><textarea id="d2-desc" class="textarea" placeholder="Apa yang akan didapat pembeli?" required>${esc(ui.draftService.desc)}</textarea></div>
              <div class="grid-2">
                <div class="field"><label for="d2-price">Harga mulai (Rp)</label><input id="d2-price" class="input" type="number" value="${ui.draftService.price}" required /></div>
                <div class="field"><label for="d2-days">Waktu pengerjaan (hari)</label><input id="d2-days" class="input" type="number" value="${ui.draftService.days}" required /></div>
              </div>
              <label class="dropzone" for="d2-file">
                <input id="d2-file" type="file" accept="image/*" hidden />
                <div style="margin:0 auto 8px;width:24px;color:var(--brand);">${iconSvg('upload', 24)}</div>
                <strong>Pilih gambar sampul jasa</strong>
                <div class="t-xs t-muted">PNG atau JPG • otomatis tampil di pratinjau</div>
              </label>
              <button type="submit" class="btn btn-primary">Terbitkan jasa</button>
            </form>
            <aside class="sticky-side stack-sm">
              <h2 class="t-h2">Pratinjau kartu</h2>
              <div id="d2-preview-wrap">${renderServiceCard(previewSvc)}</div>
            </aside>
          </div>
        </div>`;
    },

    D03() {
      const tabs = ['Semua', 'Baru', 'Dikerjakan', 'Diperiksa', 'Selesai'];
      const filtered = store.providerOrders.filter((o) => {
        if (ui.providerOrderTab === 'Semua') return true;
        if (ui.providerOrderTab === 'Baru') return o.status === 'Pesanan baru';
        if (ui.providerOrderTab === 'Dikerjakan') return o.status === 'Dikerjakan';
        if (ui.providerOrderTab === 'Diperiksa') return o.status === 'Perlu dikirim' || o.status === 'Menunggu konfirmasi';
        return o.status === 'Selesai';
      });
      return `
        <div class="section wrap stack">
          <h1 class="t-h1">Pesanan</h1>
          <div class="row">${tabs.map((t) => `<button type="button" class="filter-pill ${ui.providerOrderTab === t ? 'is-active' : ''}" data-ptab="${esc(t)}">${esc(t)}</button>`).join('')}</div>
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
                      <td><button type="button" class="btn btn-secondary btn-sm" data-go="D04">Kirim hasil</button></td>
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
          <nav class="breadcrumb"><a href="#D03" data-go="D03">Pesanan</a><span>/</span><span>Kirim hasil</span></nav>
          <h1 class="t-h1">Kirim hasil pekerjaan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Pembeli akan memeriksa hasilmu sebelum dana diteruskan.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Unggah file hasil</h2>
              <label class="dropzone" for="d4-files">
                <input id="d4-files" type="file" multiple hidden />
                <div style="margin:0 auto 8px;width:24px;color:var(--brand);">${iconSvg('upload', 24)}</div>
                <strong>Pilih file hasil dari komputer</strong>
                <div class="t-xs t-muted">PNG, JPG, PDF, atau ZIP • maks. 25 MB</div>
              </label>
              ${ui.draftDeliveryFiles.map((f) => `<div class="row-between" style="padding:12px 14px;background:var(--bg);border-radius:12px;"><strong>${esc(f)}</strong><span class="chip chip-success">Siap dikirim</span></div>`).join('')}
              <div class="field"><label for="d4-note">Catatan untuk pembeli</label><textarea id="d4-note" class="textarea" placeholder="Tulis catatan singkat…">Ini versi final. Silakan dicek ya!</textarea></div>
              <button type="button" class="btn btn-primary" id="send-delivery-btn">Kirim hasil</button>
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
            <div class="card"><div class="t-sm t-muted">Saldo tersedia</div><div class="t-h1" style="color:var(--brand);">${rp(store.user.availableBalance)}</div></div>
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
                  ${store.transactions.map((t) => `<tr><td>${esc(t.date)}</td><td>${esc(t.desc)}</td><td><span class="chip chip-${t.chip}">${esc(t.status)}</span></td><td><strong>${esc(t.amount)}</strong></td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>`;
    },

    D06() {
      const fee = 2500;
      const max = store.user.availableBalance;
      const amt = Math.min(ui.withdrawAmount, max);
      const net = Math.max(0, amt - fee);
      return `
        <div class="section wrap">
          <nav class="breadcrumb"><a href="#D05" data-go="D05">Pendapatan</a><span>/</span><span>Tarik saldo</span></nav>
          <h1 class="t-h1">Tarik saldo</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Saldo tersedia: <strong>${rp(max)}</strong>. Dana masuk ke rekening atau e-wallet pilihanmu.</p>
          <div class="split-main">
            <div class="card stack">
              <h2 class="t-h2">Jumlah penarikan</h2>
              <div class="row">
                ${[250000, 500000, max].filter((v, i, a) => v > 0 && a.indexOf(v) === i).map((v) => `<button type="button" class="filter-pill ${amt === v ? 'is-active' : ''}" data-wamt="${v}">${v === max ? 'Semua saldo' : rp(v)}</button>`).join('')}
              </div>
              <h2 class="t-h2" style="margin-top:8px;">Tujuan</h2>
              <div class="option-card ${ui.withdrawDest === 'BCA' ? 'is-selected' : ''}" data-wdest="BCA"><span class="radio-dot"></span><div><strong>BCA •••• 4821</strong><div class="t-xs t-muted">a.n. ${esc(store.user.loggedIn ? store.user.name : 'Rina Ayu Lestari')}</div></div></div>
              <div class="option-card ${ui.withdrawDest === 'DANA' ? 'is-selected' : ''}" data-wdest="DANA"><span class="radio-dot"></span><div><strong>DANA 0812 •••• 7790</strong><div class="t-xs t-muted">a.n. ${esc(store.user.loggedIn ? store.user.name : 'Rina Ayu Lestari')}</div></div></div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan penarikan</h2>
              <div class="row-between"><span>Jumlah penarikan</span><strong>${rp(amt)}</strong></div>
              <div class="row-between"><span>Biaya</span><strong>${rp(fee)}</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="color:var(--brand);font-size:20px;">${rp(net)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" id="confirm-withdraw-btn" ${amt < 10000 ? 'disabled' : ''}>Konfirmasi penarikan</button>
              <p class="t-xs t-muted" style="margin:0;">Diproses maksimal 1x24 jam kerja.</p>
            </aside>
          </div>
        </div>`;
    },

    D07() {
      const net = Math.max(0, ui.withdrawAmount - 2500);
      return `
        <div class="wrap status-wrap">
          <div class="card stack">
            <div class="status-icon" style="background:var(--success-bg);color:var(--success);">${iconSvg('check', 30)}</div>
            <h1 class="t-h1">Penarikan sedang diproses</h1>
            <p class="t-muted" style="margin:0;">Dana akan masuk ke rekeningmu maksimal 1x24 jam kerja.</p>
            <div class="card" style="background:var(--bg);text-align:left;">
              <div class="row-between"><span>Jumlah</span><strong>${rp(net)}</strong></div>
              <div class="row-between mt-16"><span>Tujuan</span><strong>${ui.withdrawDest === 'BCA' ? 'BCA •••• 4821' : 'DANA 0812 •••• 7790'}</strong></div>
              <div class="row-between mt-16"><span>Status</span><span class="chip chip-warning">Diproses</span></div>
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
              <form class="card stack" id="profile-form">
                <h2 class="t-h2">Profil</h2>
                <div class="row"><span class="avatar-circle lg">${esc(store.user.initials)}</span><div><strong>${esc(store.user.name)}</strong><div class="t-sm t-muted">${esc(store.user.email)}</div></div></div>
                <div class="field"><label for="e1-name">Nama tampilan</label><input id="e1-name" class="input" value="${esc(store.user.name)}" required /></div>
                <div class="field"><label for="e1-email">Email</label><input id="e1-email" class="input" type="email" value="${esc(store.user.email)}" required /></div>
                <button type="submit" class="btn btn-primary">Simpan profil</button>
              </form>
              <div class="card stack">
                <h2 class="t-h2">Notifikasi</h2>
                ${[
                  ['pesanan', 'Pesanan', 'Status dan pembaruan pesanan'],
                  ['pesan', 'Pesan', 'Balasan dari penyedia'],
                  ['promo', 'Promo', 'Penawaran dan fitur baru'],
                ].map(([k, t, s]) => `
                  <div class="row-between">
                    <div><strong>${t}</strong><div class="t-xs t-muted">${s}</div></div>
                    <button type="button" class="toggle ${store.notifPrefs[k] ? 'is-on' : ''}" data-ntoggle="${k}" aria-pressed="${store.notifPrefs[k]}" aria-label="${t}"></button>
                  </div>`).join('')}
              </div>
            </div>
            <aside class="card sticky-side stack-sm">
              <h2 class="t-h2">Akun</h2>
              <div class="row-between"><span>Peran</span><strong>${store.user.role === 'provider' ? 'Penyedia jasa' : 'Pencari jasa'}</strong></div>
              <div class="row-between"><span>Paket</span><strong>MaKer ${esc(store.user.plan)}</strong></div>
              <hr class="divider" />
              <button type="button" class="btn btn-secondary btn-block" data-go="G04">Kelola Premium</button>
              <button type="button" class="btn btn-ghost btn-block" id="logout-btn">Keluar</button>
            </aside>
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

    G01() {
      const mult = ui.billingCycle === 'annual' ? 0.8 : 1;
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
              <button type="button" class="filter-pill ${ui.billingCycle === 'monthly' ? 'is-active' : ''}" data-bill="monthly">Bulanan</button>
              <button type="button" class="filter-pill ${ui.billingCycle === 'annual' ? 'is-active' : ''}" data-bill="annual">Tahunan · hemat 20%</button>
            </div>
          </div>
          <div class="grid-3">
            ${plans.map((p) => `
              <div class="card stack" style="${p.pop ? 'border-color:var(--brand);box-shadow:0 12px 28px rgba(35,88,232,0.1);' : ''}">
                <div class="row-between"><strong>${p.name}</strong>${p.pop ? '<span class="chip chip-pro">Paling populer</span>' : ''}</div>
                <div class="t-sm t-muted">${p.sub}</div>
                <div><span class="t-h1">${rp(p.price)}</span> <span class="t-sm t-muted">${p.period}</span></div>
                <div class="stack-sm">${p.feats.map((f) => `<div class="row">${iconSvg('check', 16)} <span class="t-sm">${f}</span></div>`).join('')}</div>
                <button type="button" class="btn ${p.pop ? 'btn-primary' : 'btn-secondary'} btn-block" style="margin-top:auto;" data-plan="${p.name}">${store.user.plan === p.name ? 'Paket saat ini' : 'Pilih ' + p.name}</button>
              </div>`).join('')}
          </div>
        </div>`;
    },

    G02() {
      const price = ui.selectedPlan === 'Studio' ? 99000 : 49000;
      return `
        <div class="section wrap">
          <h1 class="t-h1">Checkout langganan</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Aktifkan Premium dalam satu langkah.</p>
          <div class="split-main">
            <div class="stack">
              <div class="card row-between">
                <div><span class="chip chip-pro">${esc(ui.selectedPlan)}</span><h2 class="t-h2" style="margin-top:8px;">MaKer ${esc(ui.selectedPlan)}</h2><div class="t-xs t-muted">Ditagih setiap bulan · bisa dibatalkan kapan saja</div></div>
                <strong class="price">${rp(price)}</strong>
              </div>
              <div class="card stack-sm">
                <h2 class="t-h2">Metode pembayaran</h2>
                ${['QRIS', 'Virtual Account BCA', 'GoPay'].map((m) => `
                  <div class="option-card ${ui.paymentMethod === m ? 'is-selected' : ''}" data-pay-method="${m}"><span class="radio-dot"></span><strong>${m}</strong></div>`).join('')}
              </div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan pembayaran</h2>
              <div class="row-between"><span>MaKer ${esc(ui.selectedPlan)} (1 bulan)</span><strong>${rp(price)}</strong></div>
              <div class="row-between"><span>Biaya layanan</span><strong>Rp 2.000</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="color:var(--brand);font-size:20px;">${rp(price + 2000)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" id="activate-plan-btn">Aktifkan sekarang</button>
            </aside>
          </div>
        </div>`;
    },

    G03() {
      const durs = [[3, 15000, ''], [7, 30000, 'Terlaris'], [14, 50000, '']];
      const cost = durs.find((d) => d[0] === ui.boostDays)[1];
      return `
        <div class="section wrap">
          <h1 class="t-h1">Boost jasa</h1>
          <p class="t-muted" style="margin:4px 0 24px;">Tampilkan jasamu di posisi teratas pencarian untuk beberapa hari.</p>
          <div class="split-main">
            <div class="stack">
              <div class="card stack-sm">
                <h2 class="t-h2">Pilih jasa yang di-boost</h2>
                ${store.services.slice(0, 4).map((s) => `
                  <div class="option-card ${ui.boostServiceId === s.id ? 'is-selected' : ''}" data-bsvc="${esc(s.id)}">
                    <span class="radio-dot"></span>
                    <div style="flex:1;"><strong>${esc(s.title)}</strong><div class="t-xs t-muted">${s.ordersDone} pesanan · ★ ${s.rating}</div></div>
                    <strong>${rp(s.price)}</strong>
                  </div>`).join('')}
              </div>
              <div class="card stack-sm">
                <h2 class="t-h2">Durasi boost</h2>
                <div class="grid-3">
                  ${durs.map(([d, p, tag]) => `<div class="option-card ${ui.boostDays === d ? 'is-selected' : ''}" data-bdays="${d}"><div><strong>${d} hari</strong><div>${rp(p)}</div>${tag ? `<span class="chip chip-brand" style="margin-top:4px;">${tag}</span>` : ''}</div></div>`).join('')}
                </div>
              </div>
            </div>
            <aside class="card sticky-side stack">
              <h2 class="t-h2">Ringkasan boost</h2>
              <p class="t-sm t-muted" style="margin:0;">Perkiraan tampil 2.400–3.800 kali</p>
              <div class="row-between"><span>Boost ${ui.boostDays} hari</span><strong>${rp(cost)}</strong></div>
              <div class="row-between"><span>Biaya layanan</span><strong>Rp 1.000</strong></div>
              <hr class="divider" />
              <div class="row-between"><strong>Total</strong><strong style="color:var(--brand);font-size:20px;">${rp(cost + 1000)}</strong></div>
              <button type="button" class="btn btn-primary btn-block" id="activate-boost-btn">Bayar &amp; aktifkan boost</button>
            </aside>
          </div>
        </div>`;
    },

    G04() {
      return `
        <div class="section wrap stack">
          <div class="page-head">
            <div><h1 class="t-h1">Kelola Premium</h1><p class="t-muted" style="margin:4px 0 0;">Atur paket, tagihan, dan boost jasamu.</p></div>
            ${store.user.autoRenew ? `<button type="button" class="btn btn-secondary" id="cancel-premium-btn">Batalkan perpanjangan</button>` : ''}
          </div>
          <div class="card row-between">
            <div>
              <span class="chip ${store.user.autoRenew ? 'chip-success' : 'chip-warning'}">${store.user.autoRenew ? 'Aktif' : 'Berakhir akhir periode'}</span>
              <h2 class="t-h2" style="margin-top:8px;">MaKer ${esc(store.user.plan)}</h2>
              <div class="t-sm t-muted">${store.user.autoRenew ? 'Diperpanjang otomatis pada 12 Des 2026' : 'Perpanjangan otomatis dimatikan'}</div>
            </div>
            <button type="button" class="btn btn-primary" data-go="G01">Ubah paket</button>
          </div>
          <div class="grid-3">
            <div class="card"><div class="t-sm t-muted">Tayangan profil 30 hari</div><div class="t-h1">3.482</div><div class="t-xs" style="color:var(--success);">+18% dari bulan lalu</div></div>
            <div class="card"><div class="t-sm t-muted">Pesanan dari boost</div><div class="t-h1">12</div><div class="t-xs t-muted">3 pesanan minggu ini</div></div>
            <div class="card"><div class="t-sm t-muted">Slot Jasa Unggulan</div><div class="t-h1">${store.services.filter((s) => s.featured).length} / 3</div><button type="button" class="btn btn-ghost btn-sm" data-go="G03">Tambah boost</button></div>
          </div>
        </div>`;
    },
  };

  function openAccountModal() {
    openModal(`
      <div class="stack">
        <h2 id="modal-title" class="t-h2">Akun MaKer</h2>
        <p class="t-sm t-muted" style="margin:0;">${esc(store.user.name)} (${esc(store.user.email)})</p>
        <button type="button" class="btn btn-primary btn-block" data-switch="buyer">Mode Pencari Jasa</button>
        <button type="button" class="btn btn-secondary btn-block" data-switch="provider">Mode Penyedia Jasa</button>
        <button type="button" class="btn btn-secondary btn-block" data-mgo="E01">Pengaturan akun</button>
        <button type="button" class="btn btn-ghost btn-block" id="modal-logout-btn">Keluar</button>
      </div>`);
  }

  function openNotifModal() {
    store.notifications.forEach((n) => { n.unread = false; });
    saveStore();
    renderHeader();
    openModal(`
      <div class="stack">
        <div class="row-between"><h2 id="modal-title" class="t-h2">Notifikasi</h2><button type="button" class="icon-btn" id="modal-close-btn" aria-label="Tutup">✕</button></div>
        ${store.notifications.map((n) => `
          <button type="button" class="option-card" style="text-align:left;width:100%;" data-mgo="${esc(n.target)}">
            <div style="flex:1;"><strong>${esc(n.title)}</strong><div class="t-xs t-muted">${esc(n.time)}</div></div>
          </button>`).join('')}
      </div>`);
  }

  // --- Navigation ---
  function go(target) {
    const [id, anchor] = target.split('#');
    if (screens[id]) ui.screen = id;
    ui.mobileMenuOpen = false;
    window.location.hash = id;
    render();
    if (anchor) {
      setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }), 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function render() {
    renderHeader();
    const main = document.getElementById('main-content');
    main.innerHTML = (screens[ui.screen] || screens.A01)();
    main.classList.remove('view-enter');
    void main.offsetWidth;
    main.classList.add('view-enter');
    renderFooter();
  }

  // --- Events ---
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('#mobile-menu-toggle')) { ui.mobileMenuOpen = !ui.mobileMenuOpen; renderHeader(); return; }
    if (e.target.closest('#open-account-btn')) return openAccountModal();
    if (e.target.closest('#open-notif-btn')) return openNotifModal();
    if (e.target.closest('#reset-filter-btn')) { ui.searchQuery = ''; ui.selectedCategory = 'Semua'; render(); return; }
    if (e.target.closest('#modal-close-btn, #modal-close-btn-2') || e.target.id === 'modal-backdrop') { closeModal(); return; }

    if (e.target.closest('#verify-otp-btn')) {
      store.user.loggedIn = true;
      saveStore();
      showToast('Akun berhasil diverifikasi!');
      go(store.user.role === 'provider' ? 'D01' : 'B08');
      return;
    }
    if (e.target.closest('#resend-otp-btn')) { showToast('Kode OTP baru dikirim ke emailmu'); return; }

    if (e.target.closest('#checkout-next-btn')) {
      ui.orderBrief = document.getElementById('checkout-brief')?.value || '';
      go('B05');
      return;
    }

    if (e.target.closest('#create-order-btn')) {
      const s = getService();
      const id = '#MK-' + Math.floor(20420 + Math.random() * 79000);
      const newOrd = {
        id,
        title: s.title,
        seller: s.seller,
        status: 'Menunggu pembayaran',
        chip: 'neutral',
        total: s.price + 5000,
        serviceId: s.id,
        brief: ui.orderBrief || 'Sesuai paket jasa.',
        revisionsLeft: 2,
        files: ['hasil-desain.png', 'panduan.pdf'],
        note: 'Silakan diperiksa, semoga sesuai kebutuhanmu!',
      };
      store.buyerOrders.unshift(newOrd);
      ui.activeOrderId = id;
      saveStore();
      go('B06');
      return;
    }

    if (e.target.closest('#confirm-pay-btn')) {
      const ord = getOrder();
      ord.status = 'Perlu diperiksa';
      ord.chip = 'warning';
      store.notifications.unshift({ title: `Pembayaran ${ord.id} berhasil, hasil siap diperiksa`, time: 'Baru saja', target: 'B11', unread: true });
      saveStore();
      showToast('Pembayaran dikonfirmasi!');
      go('B07');
      return;
    }

    if (e.target.closest('#submit-revision-btn')) {
      const ord = getOrder();
      ord.revisionsLeft = Math.max(0, (ord.revisionsLeft ?? 2) - 1);
      ord.status = 'Dikerjakan';
      ord.chip = 'brand';
      saveStore();
      showToast('Permintaan revisi dikirim ke penyedia');
      go('B09');
      return;
    }

    if (e.target.closest('#approve-order-btn')) {
      const ord = getOrder();
      ord.status = 'Selesai';
      ord.chip = 'success';
      store.user.availableBalance += Math.max(0, ord.total - 5000);
      store.transactions.unshift({ date: 'Hari ini', desc: `Pesanan ${ord.id}`, status: 'Masuk', chip: 'success', amount: `+ ${rp(ord.total - 5000)}` });
      saveStore();
      showToast('Dana diteruskan ke penyedia!');
      go('B14');
      return;
    }

    if (e.target.closest('#submit-review-btn')) {
      const ord = getOrder();
      const txt = document.getElementById('rev-txt')?.value.trim() || 'Pelayanan sangat memuaskan!';
      const svc = getService(ord.serviceId);
      svc.reviews += 1;
      svc.reviewsList = [{ author: store.user.name, rating: ui.reviewRating, text: txt }, ...(svc.reviewsList || [])];
      saveStore();
      showToast('Ulasan kamu berhasil diterbitkan!');
      go('B08');
      return;
    }

    if (e.target.closest('#send-delivery-btn')) {
      const note = document.getElementById('d4-note')?.value || '';
      if (store.providerOrders[0]) {
        store.providerOrders[0].status = 'Menunggu konfirmasi';
        store.providerOrders[0].chip = 'brand';
      }
      if (store.buyerOrders[0]) {
        store.buyerOrders[0].status = 'Perlu diperiksa';
        store.buyerOrders[0].chip = 'warning';
        store.buyerOrders[0].files = [...ui.draftDeliveryFiles];
        store.buyerOrders[0].note = note;
      }
      saveStore();
      showToast('Hasil pekerjaan terkirim ke pembeli!');
      go('D03');
      return;
    }

    if (e.target.closest('#confirm-withdraw-btn')) {
      const amt = Math.min(ui.withdrawAmount, store.user.availableBalance);
      if (amt < 10000) return;
      store.user.availableBalance -= amt;
      store.transactions.unshift({ date: 'Hari ini', desc: `Penarikan ke ${ui.withdrawDest}`, status: 'Diproses', chip: 'warning', amount: `− ${rp(amt)}` });
      saveStore();
      showToast('Penarikan saldo sedang diproses');
      go('D07');
      return;
    }

    if (e.target.closest('#activate-plan-btn')) {
      store.user.plan = ui.selectedPlan;
      store.user.autoRenew = true;
      saveStore();
      showToast(`MaKer ${ui.selectedPlan} aktif!`);
      go('G04');
      return;
    }

    if (e.target.closest('#activate-boost-btn')) {
      const svc = getService(ui.boostServiceId);
      svc.featured = true;
      saveStore();
      showToast(`Boost ${ui.boostDays} hari aktif untuk ${svc.title}`);
      go('G04');
      return;
    }

    if (e.target.closest('#cancel-premium-btn')) {
      return openModal(`
        <div class="stack">
          <h2 id="modal-title" class="t-h2">Batalkan perpanjangan?</h2>
          <p class="t-sm t-muted" style="margin:0;">Fitur Premium tetap aktif sampai akhir periode. Setelah dikonfirmasi, paket tidak diperpanjang otomatis.</p>
          <button type="button" class="btn btn-danger btn-block" id="confirm-cancel-prem">Ya, batalkan perpanjangan</button>
          <button type="button" class="btn btn-secondary btn-block" id="modal-close-btn">Tetap berlangganan</button>
        </div>`);
    }

    if (e.target.closest('#confirm-cancel-prem')) {
      store.user.autoRenew = false;
      saveStore();
      closeModal();
      showToast('Perpanjangan otomatis dimatikan', 'warning');
      render();
      return;
    }

    if (e.target.closest('#logout-btn, #modal-logout-btn')) {
      store.user.loggedIn = false;
      store.user.role = 'buyer';
      saveStore();
      closeModal();
      showToast('Kamu telah keluar');
      go('A01');
      return;
    }

    const dlBtn = e.target.closest('[data-download]');
    if (dlBtn) {
      showToast(`Mengunduh ${dlBtn.dataset.download}…`);
      return;
    }

    const ordBtn = e.target.closest('[data-open-order]');
    if (ordBtn) {
      ui.activeOrderId = ordBtn.dataset.openOrder;
      const ord = getOrder();
      go(ord.status === 'Perlu diperiksa' ? 'B11' : ord.status === 'Menunggu pembayaran' ? 'B06' : 'B09');
      return;
    }

    const el = e.target.closest('[data-go],[data-nav],[data-cat],[data-quick-search],[data-filter-cat],[data-pay-method],[data-chat],[data-ptab],[data-wamt],[data-wdest],[data-ntoggle],[data-bill],[data-plan],[data-bsvc],[data-bdays],[data-star],[data-rtag],[data-mgo],[data-switch],[data-login-role],[data-reg-role]');
    if (!el) return;
    if (el.tagName === 'A') e.preventDefault();

    if (el.dataset.svc) ui.selectedServiceId = el.dataset.svc;
    if (el.dataset.toast) showToast(el.dataset.toast);

    if (el.dataset.mgo) { closeModal(); go(el.dataset.mgo); return; }
    if (el.dataset.switch) {
      store.user.loggedIn = true;
      store.user.role = el.dataset.switch;
      saveStore();
      closeModal();
      go(el.dataset.switch === 'provider' ? 'D01' : 'B08');
      return;
    }
    if (el.dataset.loginRole) {
      store.user.loggedIn = true;
      store.user.role = el.dataset.loginRole;
      saveStore();
      showToast(`Masuk sebagai ${el.dataset.loginRole === 'provider' ? 'Penyedia Jasa' : 'Pembeli'}`);
      go(el.dataset.loginRole === 'provider' ? 'D01' : 'B08');
      return;
    }
    if (el.dataset.regRole) {
      ui.regRole = el.dataset.regRole;
      el.parentElement.querySelectorAll('.option-card').forEach((c) => c.classList.remove('is-selected'));
      el.classList.add('is-selected');
      return;
    }
    if (el.dataset.cat) { ui.selectedCategory = el.dataset.cat; go('B01'); return; }
    if (el.dataset.quickSearch) { ui.searchQuery = el.dataset.quickSearch; ui.selectedCategory = 'Semua'; go('B01'); return; }
    if (el.dataset.filterCat) { ui.selectedCategory = el.dataset.filterCat; render(); return; }
    if (el.dataset.payMethod) { ui.paymentMethod = el.dataset.payMethod; render(); return; }
    if (el.dataset.chat) { ui.activeChatId = el.dataset.chat; render(); return; }
    if (el.dataset.ptab) { ui.providerOrderTab = el.dataset.ptab; render(); return; }
    if (el.dataset.wamt) { ui.withdrawAmount = Number(el.dataset.wamt); render(); return; }
    if (el.dataset.wdest) { ui.withdrawDest = el.dataset.wdest; render(); return; }
    if (el.dataset.ntoggle) { store.notifPrefs[el.dataset.ntoggle] = !store.notifPrefs[el.dataset.ntoggle]; saveStore(); showToast('Preferensi notifikasi disimpan'); render(); return; }
    if (el.dataset.bill) { ui.billingCycle = el.dataset.bill; render(); return; }
    if (el.dataset.plan) { ui.selectedPlan = el.dataset.plan; go('G02'); return; }
    if (el.dataset.bsvc) { ui.boostServiceId = el.dataset.bsvc; render(); return; }
    if (el.dataset.bdays) { ui.boostDays = Number(el.dataset.bdays); render(); return; }
    if (el.dataset.star) { ui.reviewRating = Number(el.dataset.star); render(); return; }
    if (el.dataset.rtag) {
      const t = el.dataset.rtag;
      ui.reviewTags = ui.reviewTags.includes(t) ? ui.reviewTags.filter((x) => x !== t) : [...ui.reviewTags, t];
      render();
      return;
    }
    if (el.dataset.nav) { go(el.dataset.nav); return; }
    if (el.dataset.go) go(el.dataset.go);
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'hero-search-form') {
      ui.searchQuery = document.getElementById('hero-search-input').value;
      go('B01');
    } else if (e.target.id === 'login-form') {
      store.user.loggedIn = true;
      store.user.email = document.getElementById('login-email').value;
      saveStore();
      showToast('Berhasil masuk!');
      go(store.user.role === 'provider' ? 'D01' : 'B08');
    } else if (e.target.id === 'register-form') {
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      store.user.name = name;
      store.user.initials = makeInitials(name);
      store.user.email = email;
      store.user.role = ui.regRole;
      saveStore();
      go('A04');
    } else if (e.target.id === 'chat-form') {
      const inp = document.getElementById('chat-input');
      const txt = inp.value.trim();
      if (!txt) return;
      const chat = store.chats.find((c) => c.id === ui.activeChatId);
      chat.messages.push({ from: 'out', text: txt });
      chat.preview = txt;
      saveStore();
      render();
      setTimeout(() => {
        chat.messages.push({ from: 'in', text: 'Terima kasih pesannya! Akan segera aku cek ya.' });
        chat.preview = 'Terima kasih pesannya! Akan segera aku cek ya.';
        saveStore();
        if (ui.screen === 'B10') render();
      }, 800);
    } else if (e.target.id === 'post-need-form') {
      store.needs.unshift({
        title: document.getElementById('need-title').value,
        desc: document.getElementById('need-desc').value,
        budget: Number(document.getElementById('need-budget').value),
        due: document.getElementById('need-due').value,
      });
      saveStore();
      showToast('Kebutuhan berhasil diposting!');
      go('B08');
    } else if (e.target.id === 'add-service-form') {
      const newSvc = {
        id: 'svc-' + Date.now(),
        title: document.getElementById('d2-title').value.trim(),
        category: document.getElementById('d2-cat').value,
        seller: store.user.loggedIn ? store.user.name : 'Rina Ayu Lestari',
        initials: store.user.loggedIn ? store.user.initials : 'RA',
        campus: 'Mahasiswa Indonesia',
        rating: 5.0,
        reviews: 0,
        ordersDone: 0,
        price: Number(document.getElementById('d2-price').value) || 50000,
        days: Number(document.getElementById('d2-days').value) || 2,
        revisions: '2x revisi',
        pro: store.user.plan !== 'Gratis',
        featured: false,
        accent: '#2358E8',
        thumb: ui.draftService.thumb,
        desc: document.getElementById('d2-desc').value.trim(),
        includes: ['File siap pakai', '2x revisi gratis'],
        reviewsList: [],
      };
      store.services.unshift(newSvc);
      saveStore();
      showToast('Jasa baru berhasil diterbitkan!');
      go('D01');
    } else if (e.target.id === 'profile-form') {
      store.user.name = document.getElementById('e1-name').value.trim();
      store.user.initials = makeInitials(store.user.name);
      store.user.email = document.getElementById('e1-email').value.trim();
      saveStore();
      showToast('Profil berhasil disimpan');
      render();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'explore-search') {
      ui.searchQuery = e.target.value;
      render();
      const el = document.getElementById('explore-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    } else if (['d2-title', 'd2-price', 'd2-days', 'd2-desc', 'd2-cat'].includes(e.target.id)) {
      ui.draftService.title = document.getElementById('d2-title')?.value || '';
      ui.draftService.price = document.getElementById('d2-price')?.value || 0;
      ui.draftService.days = document.getElementById('d2-days')?.value || 1;
      ui.draftService.desc = document.getElementById('d2-desc')?.value || '';
      ui.draftService.category = document.getElementById('d2-cat')?.value || 'Desain Grafis';
      const wrap = document.getElementById('d2-preview-wrap');
      if (wrap) {
        wrap.innerHTML = renderServiceCard({
          ...ui.draftService,
          id: 'preview',
          seller: store.user.loggedIn ? store.user.name : 'Rina Ayu Lestari',
          initials: store.user.loggedIn ? store.user.initials : 'RA',
          rating: 5.0,
          reviews: 0,
          revisions: '2x revisi',
          pro: store.user.plan !== 'Gratis',
        });
      }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'explore-sort') { ui.sortBy = e.target.value; render(); }
    if (e.target.id === 'd2-file' && e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => { ui.draftService.thumb = reader.result; render(); };
      reader.readAsDataURL(e.target.files[0]);
    }
    if (e.target.id === 'd4-files' && e.target.files?.length) {
      ui.draftDeliveryFiles = Array.from(e.target.files).map((f) => f.name);
      showToast(`${ui.draftDeliveryFiles.length} file dipilih`);
      render();
    }
  });

  window.addEventListener('hashchange', () => {
    const id = window.location.hash.replace('#', '').split('#')[0];
    if (screens[id] && id !== ui.screen) { ui.screen = id; render(); }
  });

  const initId = window.location.hash.replace('#', '');
  if (screens[initId]) ui.screen = initId;
  render();
})();

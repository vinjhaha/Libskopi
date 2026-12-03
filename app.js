'use strict';

/* ==========================================================================
   Toko Kopi LIBS Purbalingga: Interactive Logic
   - Real Purbalingga WIB live open/closed hours status
   - Authentic GoFood menu explorer with search, category tabs, & UI states
   - Order note builder + accessible <dialog> + WhatsApp composer
   - Roasting & serving-style switcher
   - Accessible mobile drawer & validated inquiry form
   ========================================================================== */

const WHATSAPP_NUMBER = '6285258462606';

const MENU_ITEMS = [
  // The People's Favorites & Creamy Coffee
  { id: 'libs-creamy-latte', name: 'Libs Creamy Latte', category: 'creamy', favorite: true, price: 31000, desc: 'House blend espresso dengan karakter susu creamy khas Toko Kopi LIBS.' },
  { id: 'salted-caramel', name: 'Salted Caramel', category: 'creamy', favorite: true, price: 31000, desc: 'Perpaduan karamel gurih, susu creamy, dan espresso house blend.' },
  { id: 'sea-salt-butterscotch', name: 'Sea Salt Butterscotch', category: 'creamy', favorite: true, price: 31000, desc: 'Kopi susu butterscotch manis lembut dengan sentuhan sea salt.' },
  { id: 'pistachio-matcha', name: 'Pistachio Matcha', category: 'matcha-choco', favorite: true, price: 28000, desc: 'Matcha creamy berpadu aroma kacang pistachio yang lembut.' },
  { id: 'montblanc', name: 'Montblanc', category: 'mocktail', favorite: true, price: 28000, desc: 'Mocktail kopi dingin segar dengan lapisan krim lembut di atasnya.' },

  // Creamy Coffee & Classic Coffee
  { id: 'caramel-macchiato', name: 'Caramel Macchiato', category: 'creamy', favorite: false, price: 31000, desc: 'Susu dingin creamy berlapis espresso dan saus karamel.' },
  { id: 'tiramisu-cream-latte', name: 'Tiramisu Cream Latte', category: 'creamy', favorite: false, price: 31000, desc: 'Kopi susu house blend dengan rasa krim tiramisu.' },
  { id: 'dirty-dark-choco', name: 'Dirty Dark Choco', category: 'creamy', favorite: false, price: 31000, desc: 'Cokelat hitam pekat dipadukan shot espresso house blend.' },
  { id: 'sea-salt-mochacino', name: 'Sea Salt Mochacino', category: 'creamy', favorite: false, price: 31000, desc: 'Mochacino cokelat kopi dengan aksen gurih sea salt.' },
  { id: 'pistachio-latte', name: 'Pistachio Latte', category: 'creamy', favorite: false, price: 31000, desc: 'Espresso house blend dengan susu dan rasa pistachio.' },
  { id: 'peanut-butter-latte', name: 'Peanut Butter Latte', category: 'creamy', favorite: false, price: 31000, desc: 'Kopi susu gurih lembut bernuansa selai kacang.' },
  { id: 'gula-aren', name: 'Kopi Susu Gula Aren', category: 'creamy', favorite: false, price: 28000, desc: 'Menu klasik kopi susu manis legit dengan gula aren.' },
  { id: 'pandan-latte', name: 'Pandan Latte', category: 'creamy', favorite: false, price: 28000, desc: 'Kopi susu klasik beraroma pandan wangi.' },
  { id: 'strawberry-jam-latte', name: 'Strawberry Jam Latte', category: 'creamy', favorite: false, price: 31000, desc: 'Fruit flavour latte dengan selai stroberi dan espresso.' },

  // Mocktail & Black / Espresso Based
  { id: 'berry-with-me', name: 'Berry With Me', category: 'mocktail', favorite: false, price: 28000, desc: 'Ice black mocktail kopi dengan kesegaran rasa beri.' },
  { id: 'manuka-americano', name: 'Manuka Americano', category: 'mocktail', favorite: false, price: 28000, desc: 'Americano dingin berpadu manis madu manuka.' },
  { id: 'summer-apple', name: 'Summer Apple', category: 'mocktail', favorite: false, price: 28000, desc: 'Mocktail kopi dingin bernuansa apel segar.' },
  { id: 'peach-of-shot', name: 'Peach of Shot', category: 'mocktail', favorite: false, price: 28000, desc: 'Espresso dingin segar dengan sentuhan rasa peach.' },
  { id: 'lemon-margarita', name: 'Lemon Margarita Coffee', category: 'mocktail', favorite: false, price: 28000, desc: 'Mocktail kopi hitam dengan asam segar lemon.' },
  { id: 'longblack-blend-ice', name: 'Longblack Blend Ice', category: 'mocktail', favorite: false, price: 20000, desc: 'Espresso house blend dingin tanpa susu, ringan untuk pagi atau malam.' },

  // Coconut Water & Oatmilk Series
  { id: 'coconut-americano', name: 'Coconut Americano', category: 'coconut-oat', favorite: false, price: 28000, desc: 'Air kelapa segar dipadukan shot espresso tanpa susu.' },
  { id: 'coconut-latte', name: 'Coconut Latte', category: 'coconut-oat', favorite: false, price: 31000, desc: 'Kopi susu ringan dengan sentuhan air kelapa.' },
  { id: 'coconut-matcha', name: 'Coconut Matcha', category: 'coconut-oat', favorite: false, price: 33000, desc: 'Air kelapa segar dengan lapisan matcha di atasnya.' },
  { id: 'oat-latte', name: 'Oat Latte', category: 'coconut-oat', favorite: false, price: 33000, desc: 'Espresso dipadukan susu oat yang lembut dan ramah non-dairy.' },
  { id: 'oat-matcha', name: 'Oat Matcha', category: 'coconut-oat', favorite: false, price: 33000, desc: 'Matcha creamy diseduh bersama susu oat.' },

  // Matcha & Chocolate Series
  { id: 'sea-salt-matcha', name: 'Sea Salt Matcha', category: 'matcha-choco', favorite: false, price: 30000, desc: 'Matcha ceremonial series dengan krim sea salt gurih.' },
  { id: 'sea-salt-butterscotch-choco', name: 'Sea Salt Butterscotch Choco', category: 'matcha-choco', favorite: false, price: 30000, desc: 'Minuman cokelat non-kopi dengan butterscotch dan sea salt.' },
  { id: 'tiramisu-cream-choco', name: 'Tiramisu Cream Choco', category: 'matcha-choco', favorite: false, price: 28000, desc: 'Cokelat dingin creamy dengan lapisan rasa tiramisu.' }
];

const BREW_STYLES = {
  'house-blend': {
    title: 'House Blend untuk Creamy Coffee',
    body: 'Diracik agar body kopi tetap tegas saat bertemu susu, butterscotch, maupun gula aren. Menjadi basis menu favorit seperti Libs Creamy Latte dan Sea Salt Butterscotch.',
    meta: 'Cocok untuk: Es kopi susu creamy, Longblack Blend Ice'
  },
  'full-arabika': {
    title: 'Full Arabika (Soft Ice Latte & Black)',
    body: 'Pilihan berbasis biji kopi full Arabika untuk karakter rasa yang lebih bersih, aromatik, dan ringan saat dinikmati dingin maupun tanpa susu.',
    meta: 'Cocok untuk: Soft Ice Latte, Longblack Arabika, Mocktail Coffee'
  },
  'biji-kopi': {
    title: 'Biji Kopi Sangrai untuk Seduh Sendiri',
    body: 'Tersedia stok biji kopi sangrai langsung dari Toko Kopi LIBS untuk kebutuhan seduh manual di rumah atau stok kedai. Konfirmasi pilihan biji dan gilingan langsung ke barista via WhatsApp.',
    meta: 'Cek ketersediaan batch terbaru lewat WhatsApp 0852-5846-2606'
  }
};

const state = {
  activeCategory: 'favorit',
  searchQuery: '',
  cart: new Map() // id -> quantity
};

function formatRupiah(amount) {
  return 'Rp' + Number(amount).toLocaleString('id-ID');
}

/* --------------------------------------------------------------------------
   1. Live Purbalingga WIB Opening Status
   Sun-Thu: 07.00 - 24.00 WIB
   Fri-Sat: 07.00 - 02.00 WIB (early Sat & Sun 00.00-02.00 counts as open!)
   -------------------------------------------------------------------------- */
function updateLiveHoursStatus() {
  const container = document.getElementById('liveStatus');
  const textEl = document.getElementById('liveStatusText');
  if (!container || !textEl) return;

  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const dayStr = parts.find((p) => p.type === 'weekday')?.value || 'Mon';
    const day = dayMap[dayStr] ?? 1;
    const hour = Number(parts.find((p) => p.type === 'hour')?.value || 12) % 24;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value || 0);
    const totalMinutes = hour * 60 + minute;

    // Overnight extension: Saturday 00:00-02:00 (from Friday) & Sunday 00:00-02:00 (from Saturday)
    const isOvernightOpen = (day === 6 || day === 0) && totalMinutes < 120;
    const isDaytimeOpen = totalMinutes >= 7 * 60;
    const isLateNightDay = day === 5 || day === 6; // Fri or Sat closes 02:00

    if (isOvernightOpen) {
      container.dataset.state = 'open';
      textEl.textContent = 'Sedang buka (sesi malam) sampai 02.00 WIB';
    } else if (isDaytimeOpen) {
      container.dataset.state = 'open';
      const closeStr = isLateNightDay ? '02.00 WIB' : '24.00 WIB';
      textEl.textContent = `Sedang buka di Purbalingga • Tutup ${closeStr}`;
    } else {
      container.dataset.state = 'closed';
      textEl.textContent = 'Sedang tutup • Buka lagi pukul 07.00 WIB untuk Ngopag';
    }
  } catch (_err) {
    container.dataset.state = 'open';
    textEl.textContent = 'Buka setiap hari mulai 07.00 WIB';
  }
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Drawer (Accessible Toggle + Escape + Focus Return)
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileNavDrawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen, restoreFocus = false) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    const labelSpan = toggleBtn.querySelector('span');
    if (labelSpan) labelSpan.textContent = isOpen ? 'Tutup' : 'Menu';
    drawer.hidden = !isOpen;
    document.body.classList.toggle('nav-open', isOpen);
    if (!isOpen && restoreFocus) {
      toggleBtn.focus();
    }
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) {
      setOpen(false, true);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && !drawer.hidden) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. Menu Explorer, Filtering, UI States (R-27), & Order Note Builder
   -------------------------------------------------------------------------- */
function getFilteredItems() {
  const q = state.searchQuery.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    const matchesCat =
      q.length > 0 || state.activeCategory === 'semua'
        ? true
        : state.activeCategory === 'favorit'
          ? item.favorite
          : item.category === state.activeCategory;
    const matchesQuery =
      q.length === 0 ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });
}

function renderMenu() {
  const listEl = document.getElementById('menuList');
  const countEl = document.getElementById('menuCount');
  const emptyEl = document.getElementById('menuEmpty');
  const emptyTitle = document.getElementById('menuEmptyTitle');
  const emptyDesc = document.getElementById('menuEmptyDesc');
  const errorEl = document.getElementById('menuError');
  const loadingEl = document.getElementById('menuLoading');

  if (!listEl || !countEl || !emptyEl || !errorEl || !loadingEl) return;

  loadingEl.hidden = true;
  errorEl.hidden = true;

  try {
    const items = getFilteredItems();

    if (items.length === 0) {
      listEl.innerHTML = '';
      listEl.hidden = true;
      emptyEl.hidden = false;
      emptyTitle.textContent = `Menu "${state.searchQuery.trim()}" tidak ditemukan`;
      emptyDesc.textContent = 'Coba kata kunci lain seperti Latte, Butterscotch, Montblanc, Oat, atau Matcha.';
      countEl.textContent = '0 minuman ditampilkan';
      return;
    }

    emptyEl.hidden = true;
    listEl.hidden = false;
    countEl.textContent = `Menampilkan ${items.length} minuman`;

    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      const qty = state.cart.get(item.id) || 0;
      const li = document.createElement('li');
      li.className = 'menu-row';

      const infoDiv = document.createElement('div');
      infoDiv.className = 'menu-row-info';

      const headDiv = document.createElement('div');
      headDiv.className = 'menu-row-head';

      const nameEl = document.createElement('h3');
      nameEl.className = 'menu-item-name';
      nameEl.textContent = item.name;
      headDiv.appendChild(nameEl);

      if (item.favorite) {
        const tagEl = document.createElement('span');
        tagEl.className = 'menu-tag';
        tagEl.textContent = 'Favorit';
        headDiv.appendChild(tagEl);
      }

      const descEl = document.createElement('p');
      descEl.className = 'menu-item-desc';
      descEl.textContent = item.desc;

      infoDiv.appendChild(headDiv);
      infoDiv.appendChild(descEl);

      const actionDiv = document.createElement('div');
      actionDiv.className = 'menu-row-action';

      const priceEl = document.createElement('span');
      priceEl.className = 'menu-item-price';
      priceEl.textContent = formatRupiah(item.price);
      actionDiv.appendChild(priceEl);

      if (qty === 0) {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'add-note-btn';
        addBtn.textContent = '+ Catat';
        addBtn.setAttribute('aria-label', `Catat ${item.name} ke daftar pesanan`);
        addBtn.addEventListener('click', () => updateCartQty(item.id, 1));
        actionDiv.appendChild(addBtn);
      } else {
        const stepper = createQtyStepper(item, qty);
        actionDiv.appendChild(stepper);
      }

      li.appendChild(infoDiv);
      li.appendChild(actionDiv);
      fragment.appendChild(li);
    });

    listEl.innerHTML = '';
    listEl.appendChild(fragment);
  } catch (_err) {
    listEl.hidden = true;
    emptyEl.hidden = true;
    errorEl.hidden = false;
  }
}

function createQtyStepper(item, qty) {
  const wrap = document.createElement('div');
  wrap.className = 'qty-stepper';

  const minusBtn = document.createElement('button');
  minusBtn.type = 'button';
  minusBtn.className = 'qty-btn';
  minusBtn.textContent = '-';
  minusBtn.setAttribute('aria-label', `Kurangi jumlah ${item.name}`);
  minusBtn.addEventListener('click', () => updateCartQty(item.id, -1));

  const valSpan = document.createElement('span');
  valSpan.className = 'qty-val';
  valSpan.textContent = String(qty);
  valSpan.setAttribute('aria-live', 'polite');

  const plusBtn = document.createElement('button');
  plusBtn.type = 'button';
  plusBtn.className = 'qty-btn';
  plusBtn.textContent = '+';
  plusBtn.setAttribute('aria-label', `Tambah jumlah ${item.name}`);
  plusBtn.addEventListener('click', () => updateCartQty(item.id, 1));

  wrap.appendChild(minusBtn);
  wrap.appendChild(valSpan);
  wrap.appendChild(plusBtn);
  return wrap;
}

function updateCartQty(itemId, delta) {
  const next = (state.cart.get(itemId) || 0) + delta;
  if (next <= 0) {
    state.cart.delete(itemId);
  } else {
    state.cart.set(itemId, next);
  }
  renderMenu();
  renderOrderSummary();
}

function getCartEntries() {
  const entries = [];
  state.cart.forEach((qty, id) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (item && qty > 0) {
      entries.push({ item, qty });
    }
  });
  return entries;
}

function buildOrderMessage() {
  const entries = getCartEntries();
  const noteInput = document.getElementById('orderCustomNote');
  const note = noteInput ? noteInput.value.trim() : '';

  let total = 0;
  const lines = ['Halo Toko Kopi LIBS Purbalingga, saya ingin menanyakan / memesan minuman berikut:'];
  entries.forEach(({ item, qty }) => {
    const subtotal = item.price * qty;
    total += subtotal;
    lines.push(`- ${item.name} x${qty} (${formatRupiah(subtotal)})`);
  });
  lines.push(`Perkiraan total: ${formatRupiah(total)}`);
  if (note) {
    lines.push(`Catatan: ${note}`);
  }
  return lines.join('\n');
}

function renderOrderSummary() {
  const orderBar = document.getElementById('orderBar');
  const countEl = document.getElementById('orderBarCount');
  const totalEl = document.getElementById('orderBarTotal');
  const modalList = document.getElementById('orderItemsList');
  const modalEmpty = document.getElementById('modalEmptyState');
  const modalNoteGroup = document.getElementById('modalNoteGroup');
  const modalTotalRow = document.getElementById('modalTotalRow');
  const modalTotalPrice = document.getElementById('modalTotalPrice');
  const modalFooter = document.getElementById('modalFooterActions');
  const sendWaBtn = document.getElementById('sendOrderWaBtn');

  const entries = getCartEntries();
  const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
  const totalPrice = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);

  if (orderBar && countEl && totalEl) {
    orderBar.hidden = totalQty === 0;
    document.body.classList.toggle('has-order-bar', totalQty > 0);
    countEl.textContent = `${totalQty} minuman dicatat`;
    totalEl.textContent = `Perkiraan ${formatRupiah(totalPrice)}`;
  }

  if (!modalList || !modalEmpty || !modalNoteGroup || !modalTotalRow || !modalTotalPrice || !modalFooter || !sendWaBtn) {
    return;
  }

  const isEmpty = entries.length === 0;
  modalEmpty.hidden = !isEmpty;
  modalList.hidden = isEmpty;
  modalNoteGroup.hidden = isEmpty;
  modalTotalRow.hidden = isEmpty;
  modalFooter.hidden = isEmpty;

  modalList.innerHTML = '';
  entries.forEach(({ item, qty }) => {
    const li = document.createElement('li');
    li.className = 'order-item-row';

    const meta = document.createElement('div');
    meta.className = 'order-item-meta';

    const title = document.createElement('div');
    title.className = 'order-item-title';
    title.textContent = item.name;

    const sub = document.createElement('div');
    sub.className = 'order-item-sub mono-num';
    sub.textContent = `${formatRupiah(item.price)} x ${qty} = ${formatRupiah(item.price * qty)}`;

    meta.appendChild(title);
    meta.appendChild(sub);

    li.appendChild(meta);
    li.appendChild(createQtyStepper(item, qty));
    modalList.appendChild(li);
  });

  modalTotalPrice.textContent = formatRupiah(totalPrice);
  sendWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage())}`;
}

function initMenuControls() {
  const tabsContainer = document.getElementById('menuTabs');
  const panelEl = document.getElementById('menuPanel');
  const searchInput = document.getElementById('menuSearch');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const resetFilterBtn = document.getElementById('resetFilterBtn');
  const retryMenuBtn = document.getElementById('retryMenuBtn');

  if (tabsContainer && panelEl) {
    const tabs = Array.from(tabsContainer.querySelectorAll('[role="tab"]'));

    const activateTab = (tab) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
      });
      state.activeCategory = tab.dataset.category || 'favorit';
      panelEl.setAttribute('aria-labelledby', tab.id);
      if (state.searchQuery) {
        state.searchQuery = '';
        if (searchInput) searchInput.value = '';
        if (clearSearchBtn) clearSearchBtn.hidden = true;
      }
      renderMenu();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabs[(index + 1) % tabs.length];
          next.focus();
          activateTab(next);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabs[(index - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });
  }

  if (searchInput && clearSearchBtn) {
    searchInput.addEventListener('input', () => {
      state.searchQuery = searchInput.value;
      clearSearchBtn.hidden = state.searchQuery.trim().length === 0;
      renderMenu();
    });

    clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      searchInput.value = '';
      clearSearchBtn.hidden = true;
      searchInput.focus();
      renderMenu();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.activeCategory = 'semua';
      if (searchInput) searchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      const allTab = document.getElementById('tab-semua');
      if (allTab) {
        allTab.click();
      } else {
        renderMenu();
      }
    });
  }

  if (retryMenuBtn) {
    retryMenuBtn.addEventListener('click', () => {
      const loadingEl = document.getElementById('menuLoading');
      const errorEl = document.getElementById('menuError');
      if (errorEl) errorEl.hidden = true;
      if (loadingEl) loadingEl.hidden = false;
      window.setTimeout(renderMenu, 250);
    });
  }

  renderMenu();
  renderOrderSummary();
}

/* --------------------------------------------------------------------------
   4. Accessible Order Note Modal (<dialog> + Escape + Backdrop + Copy)
   -------------------------------------------------------------------------- */
function initOrderModal() {
  const modal = document.getElementById('orderModal');
  const openBtn = document.getElementById('openOrderModalBtn');
  const closeBtn = document.getElementById('closeOrderModalBtn');
  const copyBtn = document.getElementById('copyOrderBtn');
  const noteInput = document.getElementById('orderCustomNote');
  const statusEl = document.getElementById('modalStatus');

  if (!modal || !openBtn || !closeBtn) return;

  openBtn.addEventListener('click', () => {
    renderOrderSummary();
    if (statusEl) statusEl.hidden = true;
    modal.showModal();
  });

  closeBtn.addEventListener('click', () => {
    modal.close();
  });

  modal.addEventListener('click', (event) => {
    const rect = modal.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (clickedOutside) {
      modal.close();
    }
  });

  modal.addEventListener('close', () => {
    if (!openBtn.closest('[hidden]')) {
      openBtn.focus();
    }
  });

  if (noteInput) {
    noteInput.addEventListener('input', () => {
      const sendWaBtn = document.getElementById('sendOrderWaBtn');
      if (sendWaBtn) {
        sendWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage())}`;
      }
    });
  }

  if (copyBtn && statusEl) {
    copyBtn.addEventListener('click', async () => {
      const text = buildOrderMessage();
      try {
        await navigator.clipboard.writeText(text);
        statusEl.textContent = 'Catatan pesanan berhasil disalin ke clipboard.';
        statusEl.hidden = false;
      } catch (_err) {
        statusEl.textContent = 'Salin otomatis tidak diizinkan browser. Gunakan tombol Kirim ke WhatsApp.';
        statusEl.hidden = false;
      }
    });
  }
}

/* --------------------------------------------------------------------------
   5. Brewing & Roasting Tabs (Keyboard Accessible)
   -------------------------------------------------------------------------- */
function initBrewTabs() {
  const container = document.getElementById('brewTabs');
  const titleEl = document.getElementById('brewTitle');
  const descEl = document.getElementById('brewDesc');
  const metaEl = document.getElementById('brewMeta');
  const panelEl = document.getElementById('brewDetailPanel');
  if (!container || !titleEl || !descEl || !metaEl || !panelEl) return;

  const tabs = Array.from(container.querySelectorAll('[role="tab"]'));

  const selectTab = (tab) => {
    const key = tab.dataset.brew;
    const data = BREW_STYLES[key];
    if (!data) return;

    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    panelEl.setAttribute('aria-labelledby', tab.id);
    titleEl.textContent = data.title;
    descEl.textContent = data.body;
    metaEl.textContent = data.meta;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = tabs[(index + 1) % tabs.length];
        next.focus();
        selectTab(next);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = tabs[(index - 1 + tabs.length) % tabs.length];
        prev.focus();
        selectTab(prev);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. Validated Inquiry Form (Text-First Errors + Loading + WhatsApp Link)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('senderName');
  const topicInput = document.getElementById('inquiryTopic');
  const msgInput = document.getElementById('senderMessage');
  const nameErr = document.getElementById('senderNameError');
  const msgErr = document.getElementById('senderMessageError');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const feedbackEl = document.getElementById('contactFeedback');

  if (!form || !nameInput || !topicInput || !msgInput || !nameErr || !msgErr || !submitBtn || !feedbackEl) {
    return;
  }

  const clearError = (input, errEl) => {
    input.removeAttribute('aria-invalid');
    errEl.hidden = true;
    errEl.textContent = '';
  };

  nameInput.addEventListener('input', () => clearError(nameInput, nameErr));
  msgInput.addEventListener('input', () => clearError(msgInput, msgErr));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedbackEl.hidden = true;

    const name = nameInput.value.trim();
    const topic = topicInput.value;
    const message = msgInput.value.trim();

    let firstInvalid = null;

    if (name.length < 2) {
      nameInput.setAttribute('aria-invalid', 'true');
      nameErr.textContent = 'Isi nama kamu minimal 2 karakter agar tim LIBS mudah menyapa balik.';
      nameErr.hidden = false;
      firstInvalid = firstInvalid || nameInput;
    } else {
      clearError(nameInput, nameErr);
    }

    if (message.length < 6) {
      msgInput.setAttribute('aria-invalid', 'true');
      msgErr.textContent = 'Tulis pesan singkat minimal 6 karakter terkait pesanan atau pertanyaan kamu.';
      msgErr.hidden = false;
      firstInvalid = firstInvalid || msgInput;
    } else {
      clearError(msgInput, msgErr);
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Loading state before showing ready link
    submitBtn.disabled = true;
    submitBtn.textContent = 'Menyiapkan pesan...';

    const waBody = [
      'Halo Toko Kopi LIBS Purbalingga,',
      `Nama: ${name}`,
      `Keperluan: ${topic}`,
      `Pesan: ${message}`
    ].join('\n');
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waBody)}`;

    window.setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Siapkan Pesan WhatsApp';

      feedbackEl.innerHTML = '';
      const infoP = document.createElement('p');
      infoP.textContent = `Pesan atas nama ${name} sudah siap dikirim ke WhatsApp Toko Kopi LIBS (0852-5846-2606).`;

      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Buka WhatsApp Sekarang';

      feedbackEl.appendChild(infoP);
      feedbackEl.appendChild(link);
      feedbackEl.hidden = false;
    }, 260);
  });
}

/* --------------------------------------------------------------------------
   7. Subtle Motion 2 Scroll Reveal (Respects prefers-reduced-motion)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.reveal-item');
  if (prefersReduced || !('IntersectionObserver' in window) || targets.length === 0) {
    return;
  }

  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  updateLiveHoursStatus();
  initMobileMenu();
  initMenuControls();
  initOrderModal();
  initBrewTabs();
  initContactForm();
  initScrollReveal();
});

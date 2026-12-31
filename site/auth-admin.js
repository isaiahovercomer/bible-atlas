// Bible Timemap (聖經之旅) — Account, Google/LINE Bidirectional Linking, Usage Tracking & Admin Console
(function () {
  'use strict';

  const COPY = {
    zh: {
      signIn: '登入',
      account: '帳號',
      admin: '管理後台',
      openAdminPage: '獨立管理頁',
      accountTitle: '帳號與連結設定',
      close: '關閉',
      freeNote: '所有地圖、時間軸與導覽皆可免費使用，無須登入。登入後可跨裝置綁定 Google 與 LINE 帳號並保留使用紀錄。',
      signInGoogle: '使用 Google 帳號登入',
      signInLine: '使用 LINE 帳號登入',
      noProviderConfigured: '目前尚未啟用登入服務，您仍可自由使用所有功能。',
      lineInAppWarn: '偵測到您正在使用 LINE 內建瀏覽器，Google 登入可能會被阻擋。請改用 Safari／Chrome 開啟，或直接使用 LINE 帳號登入。',
      linkedAccountsTitle: '帳號綁定狀態（Google ↔ LINE）',
      linkedAccountsHint: '可同時綁定 Google 與 LINE，未來無論藉著哪一種方式登入，皆為同一位使用者。',
      connected: '已綁定',
      notConnected: '未綁定',
      linkGoogle: '綁定 Google',
      linkLine: '綁定 LINE',
      unlink: '解除綁定',
      unlinkConfirm: '確定要解除此登入方式的綁定嗎？',
      needTwoToUnlink: '至少需保留一種登入方式',
      signOut: '登出',
      signedOut: '已登出帳號。',
      noticeLinked: '帳號綁定成功！之後可直接藉著 Google 或 LINE 登入。',
      noticeMerged: '帳號已自動合併！原先兩邊的使用紀錄皆已完整保留。',
      errorRevoked: '此帳號目前已被停權，如有疑問請聯繫網站管理員。',
      errorGeneric: '登入或綁定未完成，請稍後再試。',
      errorConflict: '此帳號已被其他使用者綁定，無法重複綁定。',
      errorCancelled: '已取消登入授權。',
      loginCount: '登入次數',
      adminTitle: '聖經之旅｜管理後台',
      adminNeedLogin: '請先登入網站擁有者帳號，即可管理使用者與檢視使用紀錄。',
      adminForbidden: '此帳號沒有管理後台權限。',
      totalUsers: '總使用者',
      activeUsers: '啟用中',
      revokedUsers: '已停權',
      linkedUsers: '雙重綁定',
      totalLogins: '總登入次數',
      events24h: '近 24 小時',
      events7d: '近 7 天',
      events30d: '近 30 天',
      searchPlaceholder: '搜尋姓名、Email、ID…',
      statusAll: '全部狀態',
      statusActive: '啟用中',
      statusRevoked: '已停權',
      providerAll: '全部登入方式',
      providerGoogle: 'Google',
      providerLine: 'LINE',
      providerBoth: '雙重綁定（Google + LINE）',
      refresh: '重新整理',
      showingRange: '顯示第 {from}–{to} 位，共 {total} 位使用者',
      noUsersFound: '找不到符合條件的使用者。',
      prevPage: '上一頁',
      nextPage: '下一頁',
      loadMore: '載入更多',
      pageInfo: '第 {page} / {totalPages} 頁',
      eventsCount: '{n} 筆紀錄',
      backToUsers: '← 返回使用者列表',
      revokeBtn: '停權',
      restoreBtn: '恢復權限',
      deleteBtn: '刪除帳號',
      revokePrompt: '請輸入停權原因（可留空）：',
      deleteConfirm: '確定要永久刪除此使用者及其所有使用紀錄嗎？此操作無法復原。',
      protectedSelf: '管理員本人受保護',
      protectedOwner: '網站擁有者受保護',
      activityTitle: '使用紀錄時間軸',
      noEvents: '目前尚無使用紀錄。',
      loading: '載入中…',
      loadError: '載入失敗，請重試。',
      ownerBadge: '擁有者',
      revokedReason: '停權原因：',
    },
    en: {
      signIn: 'Sign In',
      account: 'Account',
      admin: 'Admin',
      openAdminPage: 'Standalone Admin',
      accountTitle: 'Account & Linked Sign-In',
      close: 'Close',
      freeNote: 'All maps, timelines, and tours are free to use without signing in. Sign in to link Google & LINE and save your activity.',
      signInGoogle: 'Sign in with Google',
      signInLine: 'Sign in with LINE',
      noProviderConfigured: 'Sign-in is not enabled yet. You can freely explore all features.',
      lineInAppWarn: 'LINE in-app browser detected. Google sign-in may be blocked here — open in Safari/Chrome or sign in with LINE.',
      linkedAccountsTitle: 'Linked Accounts (Google ↔ LINE)',
      linkedAccountsHint: 'Link both Google and LINE so either sign-in opens the same account.',
      connected: 'Linked',
      notConnected: 'Not linked',
      linkGoogle: 'Link Google',
      linkLine: 'Link LINE',
      unlink: 'Unlink',
      unlinkConfirm: 'Unlink this sign-in method from your account?',
      needTwoToUnlink: 'Keep at least one sign-in method',
      signOut: 'Sign Out',
      signedOut: 'You have been signed out.',
      noticeLinked: 'Account linked! You can now sign in with either Google or LINE.',
      noticeMerged: 'Accounts merged! Your usage history from both accounts has been combined.',
      errorRevoked: 'This account has been revoked. Please contact the site administrator.',
      errorGeneric: 'Sign-in or linking could not be completed. Please try again.',
      errorConflict: 'That account is already linked to another user.',
      errorCancelled: 'Sign-in was cancelled.',
      loginCount: 'Sign-ins',
      adminTitle: 'Bible Timemap | Admin Console',
      adminNeedLogin: 'Please sign in with the site owner account to access the Admin Console.',
      adminForbidden: 'This account does not have administrator privileges.',
      totalUsers: 'Total Users',
      activeUsers: 'Active',
      revokedUsers: 'Revoked',
      linkedUsers: 'Dual Linked',
      totalLogins: 'Total Logins',
      events24h: 'Last 24h',
      events7d: 'Last 7d',
      events30d: 'Last 30d',
      searchPlaceholder: 'Search name, email, ID…',
      statusAll: 'All statuses',
      statusActive: 'Active',
      statusRevoked: 'Revoked',
      providerAll: 'All providers',
      providerGoogle: 'Google',
      providerLine: 'LINE',
      providerBoth: 'Both (Google + LINE)',
      refresh: 'Refresh',
      showingRange: 'Showing {from}–{to} of {total} users',
      noUsersFound: 'No matching users found.',
      prevPage: 'Previous',
      nextPage: 'Next',
      loadMore: 'Load More',
      pageInfo: 'Page {page} of {totalPages}',
      eventsCount: '{n} events',
      backToUsers: '← Back to Users',
      revokeBtn: 'Revoke',
      restoreBtn: 'Restore',
      deleteBtn: 'Delete User',
      revokePrompt: 'Enter a reason for revoking access (optional):',
      deleteConfirm: 'Permanently delete this user and all usage history? This cannot be undone.',
      protectedSelf: 'Protected (your account)',
      protectedOwner: 'Protected (owner)',
      activityTitle: 'Usage Activity Timeline',
      noEvents: 'No usage events recorded yet.',
      loading: 'Loading…',
      loadError: 'Failed to load data. Please retry.',
      ownerBadge: 'Owner',
      revokedReason: 'Reason: ',
    },
  };

  function getCurrentLang() {
    try {
      const htmlLang = (document.documentElement?.lang || '').toLowerCase();
      if (htmlLang === 'en' || htmlLang.startsWith('en-')) return 'en';
    } catch { /* ignore */ }
    return 'zh';
  }

  function tr(key, vars) {
    const lang = getCurrentLang();
    const table = COPY[lang] || COPY.zh;
    let text = table[key] || COPY.zh[key] || key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        text = text.replaceAll(`{${k}}`, String(v));
      }
    }
    return text;
  }

  // 「走進現場」進度的一行摘要
  function sceneLine(sc) {
    const zh = (document.documentElement.lang || 'zh').toLowerCase().startsWith('zh');
    const ITEM = { gold: zh ? '金子' : 'gold', pearl: zh ? '珍珠' : 'pearl', onyx: zh ? '紅瑪瑙' : 'onyx' };
    const lv = (sc.levels || []).map(l => zh ? `${l.id}×${l.n}（最少選錯 ${l.wrong}、提示 ${l.hints}）` : `${l.id}×${l.n} (fewest wrong ${l.wrong}, hints ${l.hints})`).join(zh ? '、' : ', ');
    const items = (sc.items || []).map(k => ITEM[k] || k).join(zh ? '、' : ', ');
    return zh
      ? `走進現場：等級 ${sc.level}（經驗 ${sc.xp}）・過關 ${lv || '—'}・物品 ${items || '—'}・見聞 ${sc.seen}・創世記拼圖 ${(sc.levels || []).filter(l => l.book === 'Gen').length}/50・出埃及記拼圖 ${(sc.levels || []).filter(l => l.book === 'Exod').length}/40`
      : `Scenes: level ${sc.level} (${sc.xp} XP) · done ${lv || '—'} · items ${items || '—'} · found ${sc.seen} · Genesis puzzle ${(sc.levels || []).filter(l => l.book === 'Gen').length}/50 · Exodus puzzle ${(sc.levels || []).filter(l => l.book === 'Exod').length}/40`;
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'className') node.className = v;
      else if (k === 'textContent') node.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') {
        node.addEventListener(k.slice(2).toLowerCase(), v);
      } else if (v === true) {
        node.setAttribute(k, '');
      } else {
        node.setAttribute(k, String(v));
      }
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child === null || child === undefined || child === false) continue;
      if (typeof child === 'string' || typeof child === 'number') {
        node.append(document.createTextNode(String(child)));
      } else {
        node.append(child);
      }
    }
    return node;
  }

  function formatDate(iso) {
    if (!iso) return '—';
    try {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return iso;
      return d.toLocaleString(getCurrentLang() === 'en' ? 'en-US' : 'zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  }

  function makeAvatar(url, name, className) {
    if (url && /^https?:\/\//i.test(url)) {
      const img = el('img', {
        className,
        src: url,
        alt: '',
        referrerpolicy: 'no-referrer',
        loading: 'lazy',
      });
      img.addEventListener('error', () => {
        const fallback = el('span', { className, textContent: (name || '?').slice(0, 1).toUpperCase() });
        img.replaceWith(fallback);
      });
      return img;
    }
    return el('span', { className, textContent: (name || '?').slice(0, 1).toUpperCase() });
  }

  function isLineInAppBrowser() {
    return /\bLine\//i.test(navigator.userAgent || '');
  }

  const state = {
    providers: { google: false, line: false },
    user: null,
    isAdmin: false,
    identities: [],
    loaded: false,
    accountBtn: null,
    accountDialog: null,
    adminDialog: null,
    standaloneRoot: null,
    adminState: {
      overview: null,
      q: '',
      status: 'all',
      provider: 'all',
      page: 1,
      pageSize: 50,
      users: [],
      total: 0,
      totalPages: 1,
      hasMore: false,
      selectedUserId: null,
      detailData: null,
      eventPage: 1,
    },
  };

  let toastTimer = null;
  function showToast(message, isError = false) {
    if (!document.body) return;
    const existing = document.getElementById('btm-auth-toast');
    if (existing) existing.remove();
    if (toastTimer) clearTimeout(toastTimer);

    const toast = el(
      'div',
      {
        id: 'btm-auth-toast',
        className: `btm-toast${isError ? ' is-error' : ''}`,
        role: 'status',
        'aria-live': 'polite',
      },
      [
        el('span', { textContent: message }),
        el('button', {
          type: 'button',
          className: 'btm-toast-close',
          'aria-label': tr('close'),
          textContent: '×',
          onClick: () => toast.remove(),
        }),
      ]
    );
    document.body.append(toast);
    toastTimer = setTimeout(() => toast.remove(), 6000);
  }

  function handleAuthQueryNotices() {
    try {
      const url = new URL(location.href);
      const notice = url.searchParams.get('auth_notice');
      const error = url.searchParams.get('auth_error');
      if (!notice && !error) return;

      if (notice === 'linked') showToast(tr('noticeLinked'), false);
      else if (notice === 'merged') showToast(tr('noticeMerged'), false);
      else if (error === 'revoked') showToast(tr('errorRevoked'), true);
      else if (error === 'oauth_cancelled') showToast(tr('errorCancelled'), true);
      else if (error === 'provider_already_linked' || error === 'merge_provider_conflict') {
        showToast(tr('errorConflict'), true);
      } else if (error) {
        showToast(tr('errorGeneric'), true);
      }

      url.searchParams.delete('auth_notice');
      url.searchParams.delete('auth_error');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch { /* ignore */ }
  }

  function currentNextPath() {
    return `${location.pathname}${location.search}${location.hash}`;
  }

  function buildAuthUrl(provider, mode = 'login') {
    const params = new URLSearchParams({ next: currentNextPath() });
    if (mode === 'link') params.set('mode', 'link');
    return `/api/auth/${provider}/start?${params.toString()}`;
  }

  function trackEvent(eventType, details = {}) {
    if (!state.user) return;
    const payload = {
      event_type: eventType,
      target_id: details.targetId || details.target_id || undefined,
      target_title: details.targetTitle || details.target_title || undefined,
      lang: details.lang || getCurrentLang(),
      query: details.query || undefined,
      meta: details.meta || undefined,
    };
    try {
      fetch('/api/usage/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
        credentials: 'same-origin',
      }).catch(() => {});
    } catch { /* ignore */ }
  }

  function renderHeaderButton() {
    const nav = document.querySelector('#top nav');
    if (!nav) return;

    if (!state.accountBtn) {
      state.accountBtn = el('button', {
        id: 'btm-account-open',
        type: 'button',
        className: 'tb btm-auth-btn',
        onClick: () => openAccountDialog(),
      });
      nav.append(state.accountBtn);
    }

    state.accountBtn.textContent = '';
    if (state.user) {
      state.accountBtn.append(
        makeAvatar(state.user.avatarUrl, state.user.displayName || state.user.email, 'btm-avatar-sm'),
        el('span', { className: 'btm-auth-label', textContent: state.user.displayName || tr('account') })
      );
      state.accountBtn.setAttribute('aria-label', tr('accountTitle'));
    } else {
      state.accountBtn.append(el('span', { textContent: tr('signIn') }));
      state.accountBtn.setAttribute('aria-label', tr('signIn'));
    }
  }

  function ensureDialog(id, extraClass = '') {
    let dlg = document.getElementById(id);
    if (!dlg) {
      dlg = el('dialog', {
        id,
        className: `btm-dialog${extraClass ? ` ${extraClass}` : ''}`,
      });
      dlg.addEventListener('click', e => {
        if (e.target === dlg) dlg.close();
      });
      document.body.append(dlg);
    }
    return dlg;
  }

  function renderAccountDialog() {
    const dlg = ensureDialog('btm-account-dialog');
    state.accountDialog = dlg;
    dlg.textContent = '';

    const body = el('div', { className: 'btm-dialog-body' });

    if (!state.user) {
      body.append(el('p', { className: 'btm-note', textContent: tr('freeNote') }));
      if (isLineInAppBrowser() && state.providers.google) {
        body.append(el('div', { className: 'btm-warn-box', textContent: tr('lineInAppWarn') }));
      }

      const stack = el('div', { className: 'btm-oauth-stack' });
      if (state.providers.google) {
        stack.append(
          el('a', {
            className: 'btm-oauth-btn btm-oauth-google',
            href: buildAuthUrl('google', 'login'),
            textContent: tr('signInGoogle'),
          })
        );
      }
      if (state.providers.line) {
        stack.append(
          el('a', {
            className: 'btm-oauth-btn btm-oauth-line',
            href: buildAuthUrl('line', 'login'),
            textContent: tr('signInLine'),
          })
        );
      }
      if (!state.providers.google && !state.providers.line) {
        stack.append(el('div', { className: 'btm-empty', textContent: tr('noProviderConfigured') }));
      }
      body.append(stack);
    } else {
      const u = state.user;
      const identities = Array.isArray(state.identities) && state.identities.length
        ? state.identities
        : Array.isArray(u.identities)
        ? u.identities
        : [];
      const googleId = identities.find(i => i.provider === 'google');
      const lineId = identities.find(i => i.provider === 'line');
      const canUnlink = identities.length >= 2;

      body.append(
        el('div', { className: 'btm-profile-card' }, [
          makeAvatar(u.avatarUrl, u.displayName || u.email, 'btm-avatar-lg'),
          el('div', { className: 'btm-profile-info' }, [
            el('div', { className: 'btm-profile-name', textContent: u.displayName || tr('account') }),
            u.email ? el('div', { className: 'btm-profile-sub', textContent: u.email }) : null,
            el('div', {
              className: 'btm-profile-sub',
              textContent: `${tr('loginCount')}: ${u.loginCount || 1}`,
            }),
          ]),
        ])
      );

      body.append(el('h3', { className: 'btm-section-title', textContent: tr('linkedAccountsTitle') }));
      body.append(el('p', { className: 'btm-note', textContent: tr('linkedAccountsHint') }));

      const list = el('div', { className: 'btm-link-list' });
      for (const [provider, label, idRow, enabled, linkLabel] of [
        ['google', 'Google', googleId, state.providers.google, tr('linkGoogle')],
        ['line', 'LINE', lineId, state.providers.line, tr('linkLine')],
      ]) {
        const actionArea = el('div');
        if (idRow) {
          const unlinkBtn = el('button', {
            type: 'button',
            className: 'btm-btn btm-btn-danger',
            disabled: !canUnlink,
            title: canUnlink ? tr('unlink') : tr('needTwoToUnlink'),
            textContent: tr('unlink'),
            onClick: async () => {
              if (!canUnlink) return;
              if (!window.confirm(tr('unlinkConfirm'))) return;
              unlinkBtn.disabled = true;
              try {
                const res = await fetch('/api/auth/unlink', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ provider }),
                  credentials: 'same-origin',
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'unlink_failed');
                state.user = data.user;
                state.identities = data.identities || data.user?.identities || [];
                state.isAdmin = Boolean(data.isAdmin ?? data.user?.isAdmin);
                renderHeaderButton();
                renderAccountDialog();
              } catch {
                showToast(tr('errorGeneric'), true);
                unlinkBtn.disabled = false;
              }
            },
          });
          actionArea.append(unlinkBtn);
        } else if (enabled) {
          actionArea.append(
            el('a', {
              className: 'btm-btn btm-btn-primary',
              href: buildAuthUrl(provider, 'link'),
              textContent: linkLabel,
            })
          );
        }

        list.append(
          el('div', { className: 'btm-link-row' }, [
            el('div', { className: 'btm-link-meta' }, [
              el('div', { className: 'btm-link-provider' }, [
                el('span', {
                  className: `btm-badge ${provider === 'google' ? 'btm-badge-google' : 'btm-badge-line'}`,
                  textContent: label,
                }),
                el('span', { textContent: idRow ? tr('connected') : tr('notConnected') }),
              ]),
              idRow
                ? el('div', {
                    className: 'btm-link-sub',
                    textContent: idRow.email || idRow.displayName || idRow.providerSub,
                  })
                : null,
            ]),
            actionArea,
          ])
        );
      }
      body.append(list);

      if (!canUnlink) {
        body.append(el('p', { className: 'btm-note', textContent: tr('needTwoToUnlink') }));
      }

      const footer = el('div', { className: 'btm-account-footer' });
      const leftBtns = el('div', { className: 'btm-detail-actions' });
      if (state.isAdmin) {
        leftBtns.append(
          el('button', {
            type: 'button',
            className: 'btm-btn btm-btn-primary',
            textContent: tr('admin'),
            onClick: () => {
              dlg.close();
              openAdminDialog();
            },
          }),
          el('a', {
            className: 'btm-btn',
            href: 'admin.html',
            textContent: tr('openAdminPage'),
          })
        );
      }
      footer.append(
        leftBtns,
        el('button', {
          type: 'button',
          className: 'btm-btn btm-btn-danger',
          textContent: tr('signOut'),
          onClick: async () => {
            try {
              await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
            } catch { /* ignore */ }
            state.user = null;
            state.isAdmin = false;
            state.identities = [];
            dlg.close();
            renderHeaderButton();
            showToast(tr('signedOut'), false);
          },
        })
      );
      body.append(footer);
    }

    dlg.append(
      el('div', { className: 'btm-dialog-wrap' }, [
        el('div', { className: 'btm-dialog-header' }, [
          el('h2', { className: 'btm-dialog-title', textContent: tr('accountTitle') }),
          el('button', {
            type: 'button',
            className: 'btm-dialog-close',
            'aria-label': tr('close'),
            textContent: '×',
            onClick: () => dlg.close(),
          }),
        ]),
        body,
      ])
    );
  }

  function openAccountDialog() {
    renderAccountDialog();
    if (!state.accountDialog.open) state.accountDialog.showModal();
  }

  // === Admin Console (shared between Modal & Standalone admin.html) ===

  async function fetchAdminOverview() {
    const res = await fetch('/api/admin/overview', { credentials: 'same-origin' });
    if (!res.ok) throw new Error('overview_failed');
    state.adminState.overview = await res.json();
  }

  async function fetchAdminUsers(append = false) {
    const a = state.adminState;
    const params = new URLSearchParams({
      page: String(a.page),
      pageSize: String(a.pageSize),
      status: a.status,
      provider: a.provider,
    });
    if (a.q) params.set('q', a.q);
    const res = await fetch(`/api/admin/users?${params.toString()}`, { credentials: 'same-origin' });
    if (!res.ok) throw new Error('users_failed');
    const data = await res.json();
    a.users = append ? [...a.users, ...data.users] : data.users;
    a.total = data.total;
    a.totalPages = data.totalPages;
    a.hasMore = data.hasMore;
  }

  async function fetchAdminUserDetail(userId, append = false) {
    const a = state.adminState;
    const params = new URLSearchParams({
      eventPage: String(a.eventPage),
      eventPageSize: '50',
    });
    const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}?${params.toString()}`, {
      credentials: 'same-origin',
    });
    if (!res.ok) throw new Error('detail_failed');
    const data = await res.json();
    if (append && a.detailData) {
      a.detailData = {
        ...data,
        events: [...a.detailData.events, ...data.events],
      };
    } else {
      a.detailData = data;
    }
  }

  function renderAdminViews() {
    if (state.standaloneRoot) {
      renderStandaloneAdmin();
    }
    if (state.adminDialog && state.adminDialog.open) {
      renderAdminDialog();
    }
  }

  function buildAdminBody(container) {
    const a = state.adminState;
    if (a.selectedUserId) {
      renderAdminUserDetail(container);
    } else {
      renderAdminUserList(container);
    }
  }

  function renderAdminDialog() {
    const dlg = ensureDialog('btm-admin-dialog', 'btm-dialog-admin');
    state.adminDialog = dlg;
    dlg.textContent = '';

    const body = el('div', { className: 'btm-dialog-body' });
    buildAdminBody(body);

    dlg.append(
      el('div', { className: 'btm-dialog-wrap' }, [
        el('div', { className: 'btm-dialog-header' }, [
          el('h2', { className: 'btm-dialog-title', textContent: tr('adminTitle') }),
          el('button', {
            type: 'button',
            className: 'btm-dialog-close',
            'aria-label': tr('close'),
            textContent: '×',
            onClick: () => dlg.close(),
          }),
        ]),
        body,
      ])
    );
  }

  function renderStandaloneAdmin() {
    const root = state.standaloneRoot;
    if (!root) return;
    root.textContent = '';

    if (!state.loaded) {
      root.append(el('div', { className: 'btm-empty', textContent: tr('loading') }));
      return;
    }

    if (!state.user) {
      const box = el('div', { className: 'btm-profile-card' });
      const info = el('div', { className: 'btm-profile-info' }, [
        el('p', { className: 'btm-note', textContent: tr('adminNeedLogin') }),
      ]);
      const stack = el('div', { className: 'btm-oauth-stack' });
      if (state.providers.google) {
        stack.append(
          el('a', {
            className: 'btm-oauth-btn btm-oauth-google',
            href: buildAuthUrl('google', 'login'),
            textContent: tr('signInGoogle'),
          })
        );
      }
      if (state.providers.line) {
        stack.append(
          el('a', {
            className: 'btm-oauth-btn btm-oauth-line',
            href: buildAuthUrl('line', 'login'),
            textContent: tr('signInLine'),
          })
        );
      }
      info.append(stack);
      box.append(info);
      root.append(box);
      return;
    }

    if (!state.isAdmin) {
      root.append(el('div', { className: 'btm-empty', textContent: tr('adminForbidden') }));
      return;
    }

    buildAdminBody(root);
  }

  function renderAdminUserList(body) {
    const a = state.adminState;

    if (a.overview) {
      const ov = a.overview;
      const grid = el('div', { className: 'btm-kpi-grid' });
      for (const [label, val] of [
        [tr('totalUsers'), ov.totalUsers],
        [tr('activeUsers'), ov.activeUsers],
        [tr('revokedUsers'), ov.revokedUsers],
        [tr('linkedUsers'), ov.linkedUsers],
        [tr('totalLogins'), ov.totalLogins],
        [tr('events24h'), ov.events24h],
        [tr('events7d'), ov.events7d],
        [tr('events30d'), ov.events30d],
      ]) {
        grid.append(
          el('div', { className: 'btm-kpi-card' }, [
            el('div', { className: 'btm-kpi-label', textContent: label }),
            el('div', { className: 'btm-kpi-value', textContent: String(val ?? 0) }),
          ])
        );
      }
      body.append(grid);
    }

    let searchTimer = null;
    const searchInput = el('input', {
      type: 'search',
      placeholder: tr('searchPlaceholder'),
      value: a.q,
      'aria-label': tr('searchPlaceholder'),
    });
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(async () => {
        a.q = searchInput.value.trim();
        a.page = 1;
        await reloadAdminList();
      }, 280);
    });

    const statusSelect = el('select', { 'aria-label': tr('statusAll') }, [
      el('option', { value: 'all', textContent: tr('statusAll'), selected: a.status === 'all' }),
      el('option', { value: 'active', textContent: tr('statusActive'), selected: a.status === 'active' }),
      el('option', { value: 'revoked', textContent: tr('statusRevoked'), selected: a.status === 'revoked' }),
    ]);
    statusSelect.addEventListener('change', async () => {
      a.status = statusSelect.value;
      a.page = 1;
      await reloadAdminList();
    });

    const providerSelect = el('select', { 'aria-label': tr('providerAll') }, [
      el('option', { value: 'all', textContent: tr('providerAll'), selected: a.provider === 'all' }),
      el('option', { value: 'google', textContent: tr('providerGoogle'), selected: a.provider === 'google' }),
      el('option', { value: 'line', textContent: tr('providerLine'), selected: a.provider === 'line' }),
      el('option', { value: 'both', textContent: tr('providerBoth'), selected: a.provider === 'both' }),
    ]);
    providerSelect.addEventListener('change', async () => {
      a.provider = providerSelect.value;
      a.page = 1;
      await reloadAdminList();
    });

    const refreshBtn = el('button', {
      type: 'button',
      className: 'btm-btn',
      textContent: tr('refresh'),
      onClick: () => loadAdminDashboard(),
    });

    body.append(
      el('div', { className: 'btm-admin-toolbar' }, [
        searchInput,
        statusSelect,
        providerSelect,
        refreshBtn,
      ])
    );

    const from = a.total === 0 ? 0 : (a.page - 1) * a.pageSize + 1;
    const to = Math.min(a.total, (a.page - 1) * a.pageSize + a.users.length);
    body.append(
      el('div', { className: 'btm-admin-meta' }, [
        el('span', { textContent: tr('showingRange', { from, to, total: a.total }) }),
        el('span', { textContent: tr('pageInfo', { page: a.page, totalPages: a.totalPages }) }),
      ])
    );

    if (!a.users.length) {
      body.append(el('div', { className: 'btm-empty', textContent: tr('noUsersFound') }));
      return;
    }

    const list = el('div', { className: 'btm-user-list' });
    for (const u of a.users) {
      const badges = el('div', { className: 'btm-user-badges' });
      const providers = new Set((u.identities || []).map(i => i.provider));
      if (providers.size === 0 && u.provider) providers.add(u.provider);
      if (providers.has('google')) {
        badges.append(el('span', { className: 'btm-badge btm-badge-google', textContent: 'Google' }));
      }
      if (providers.has('line')) {
        badges.append(el('span', { className: 'btm-badge btm-badge-line', textContent: 'LINE' }));
      }
      badges.append(
        el('span', {
          className: `btm-badge ${u.status === 'revoked' ? 'btm-badge-revoked' : 'btm-badge-active'}`,
          textContent: u.status === 'revoked' ? tr('statusRevoked') : tr('statusActive'),
        })
      );
      if (u.isOwner) {
        badges.append(el('span', { className: 'btm-badge btm-badge-owner', textContent: tr('ownerBadge') }));
      }

      const row = el(
        'div',
        {
          className: 'btm-user-row',
          tabindex: '0',
          role: 'button',
          onClick: () => openAdminUserDetail(u.id),
          onKeydown: e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openAdminUserDetail(u.id);
            }
          },
        },
        [
          el('div', { className: 'btm-user-main' }, [
            makeAvatar(u.avatarUrl, u.displayName || u.email, 'btm-avatar-sm'),
            el('div', { className: 'btm-user-text' }, [
              el('div', { className: 'btm-user-name', textContent: u.displayName || u.email || u.id }),
              el('div', { className: 'btm-user-sub', textContent: u.email || u.id }),
            ]),
          ]),
          badges,
          el('div', { className: 'btm-user-stats' }, [
            el('div', { textContent: tr('eventsCount', { n: u.eventCount ?? 0 }) }),
            el('div', { textContent: formatDate(u.lastActiveAt) }),
            u.scene ? el('div', { className: 'btm-user-scene', textContent: sceneLine(u.scene) }) : null,
          ].filter(Boolean)),
        ]
      );
      list.append(row);
    }
    body.append(list);

    const pager = el('div', { className: 'btm-pager' }, [
      el('div', { className: 'btm-pager-group' }, [
        el('button', {
          type: 'button',
          className: 'btm-btn',
          disabled: a.page <= 1,
          textContent: tr('prevPage'),
          onClick: async () => {
            if (a.page <= 1) return;
            a.page -= 1;
            await reloadAdminList();
          },
        }),
        el('button', {
          type: 'button',
          className: 'btm-btn',
          disabled: a.page >= a.totalPages,
          textContent: tr('nextPage'),
          onClick: async () => {
            if (a.page >= a.totalPages) return;
            a.page += 1;
            await reloadAdminList();
          },
        }),
      ]),
      a.hasMore
        ? el('button', {
            type: 'button',
            className: 'btm-btn btm-btn-primary',
            textContent: tr('loadMore'),
            onClick: async () => {
              a.page += 1;
              await fetchAdminUsers(true);
              renderAdminViews();
            },
          })
        : null,
    ]);
    body.append(pager);
  }

  function renderAdminUserDetail(body) {
    const a = state.adminState;
    const data = a.detailData;

    const backBtn = el('button', {
      type: 'button',
      className: 'btm-btn',
      textContent: tr('backToUsers'),
      onClick: () => {
        a.selectedUserId = null;
        a.detailData = null;
        a.eventPage = 1;
        renderAdminViews();
      },
    });

    if (!data) {
      body.append(backBtn, el('div', { className: 'btm-empty', textContent: tr('loading') }));
      return;
    }

    const u = data.user;
    const isSelf = state.user && u.id === state.user.id;
    const isProtected = isSelf || u.isOwner;

    const actionGroup = el('div', { className: 'btm-detail-actions' });
    if (isProtected) {
      actionGroup.append(
        el('span', {
          className: 'btm-badge btm-badge-owner',
          textContent: isSelf ? tr('protectedSelf') : tr('protectedOwner'),
        })
      );
    } else {
      if (u.status === 'revoked') {
        actionGroup.append(
          el('button', {
            type: 'button',
            className: 'btm-btn btm-btn-primary',
            textContent: tr('restoreBtn'),
            onClick: async () => {
              const res = await fetch(`/api/admin/users/${encodeURIComponent(u.id)}/restore`, {
                method: 'POST',
                credentials: 'same-origin',
              });
              if (res.ok) {
                await Promise.all([fetchAdminOverview(), fetchAdminUsers(false), fetchAdminUserDetail(u.id, false)]);
                renderAdminViews();
              } else {
                showToast(tr('errorGeneric'), true);
              }
            },
          })
        );
      } else {
        actionGroup.append(
          el('button', {
            type: 'button',
            className: 'btm-btn btm-btn-danger',
            textContent: tr('revokeBtn'),
            onClick: async () => {
              const reason = window.prompt(tr('revokePrompt'), '');
              if (reason === null) return;
              const res = await fetch(`/api/admin/users/${encodeURIComponent(u.id)}/revoke`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ reason }),
                credentials: 'same-origin',
              });
              if (res.ok) {
                await Promise.all([fetchAdminOverview(), fetchAdminUsers(false), fetchAdminUserDetail(u.id, false)]);
                renderAdminViews();
              } else {
                showToast(tr('errorGeneric'), true);
              }
            },
          })
        );
      }
      actionGroup.append(
        el('button', {
          type: 'button',
          className: 'btm-btn btm-btn-danger',
          textContent: tr('deleteBtn'),
          onClick: async () => {
            if (!window.confirm(tr('deleteConfirm'))) return;
            const res = await fetch(`/api/admin/users/${encodeURIComponent(u.id)}`, {
              method: 'DELETE',
              credentials: 'same-origin',
            });
            if (res.ok) {
              a.selectedUserId = null;
              a.detailData = null;
              await Promise.all([fetchAdminOverview(), fetchAdminUsers(false)]);
              renderAdminViews();
            } else {
              showToast(tr('errorGeneric'), true);
            }
          },
        })
      );
    }

    body.append(el('div', { className: 'btm-detail-header' }, [backBtn, actionGroup]));

    body.append(
      el('div', { className: 'btm-profile-card' }, [
        makeAvatar(u.avatarUrl, u.displayName || u.email, 'btm-avatar-lg'),
        el('div', { className: 'btm-profile-info' }, [
          el('div', { className: 'btm-profile-name', textContent: u.displayName || u.id }),
          u.email ? el('div', { className: 'btm-profile-sub', textContent: u.email }) : null,
          el('div', {
            className: 'btm-profile-sub',
            textContent: `${tr('loginCount')}: ${u.loginCount || 0} · ${formatDate(u.lastActiveAt)}`,
          }),
          u.status === 'revoked' && u.revokedReason
            ? el('div', {
                className: 'btm-profile-sub',
                textContent: `${tr('revokedReason')}${u.revokedReason}`,
              })
            : null,
        ]),
      ])
    );

    const idChips = el('div', { className: 'btm-user-badges' });
    for (const id of data.identities || []) {
      idChips.append(
        el('span', {
          className: `btm-badge ${id.provider === 'google' ? 'btm-badge-google' : 'btm-badge-line'}`,
          textContent: `${id.provider.toUpperCase()}: ${id.email || id.displayName || id.providerSub}`,
        })
      );
    }
    body.append(idChips);

    if (Array.isArray(data.summary) && data.summary.length > 0) {
      const chips = el('div', { className: 'btm-summary-chips' });
      for (const s of data.summary) {
        chips.append(
          el('span', {
            className: 'btm-summary-chip',
            textContent: `${s.eventType}: ${s.count}`,
          })
        );
      }
      body.append(chips);
    }

    body.append(el('h3', { className: 'btm-section-title', textContent: tr('activityTitle') }));

    if (!data.events || data.events.length === 0) {
      body.append(el('div', { className: 'btm-empty', textContent: tr('noEvents') }));
      return;
    }

    const timeline = el('div', { className: 'btm-timeline' });
    for (const ev of data.events) {
      const detailParts = [ev.eventType];
      if (ev.targetTitle || ev.targetId) detailParts.push(ev.targetTitle || ev.targetId);
      if (ev.query) detailParts.push(`"${ev.query}"`);
      if (ev.lang) detailParts.push(`[${ev.lang}]`);
      timeline.append(
        el('div', { className: 'btm-event-item' }, [
          el('div', { className: 'btm-event-left', textContent: detailParts.join(' · ') }),
          el('div', { className: 'btm-event-time', textContent: formatDate(ev.createdAt) }),
        ])
      );
    }
    body.append(timeline);

    if (data.hasMore) {
      body.append(
        el('div', { className: 'btm-pager' }, [
          el('button', {
            type: 'button',
            className: 'btm-btn btm-btn-primary',
            textContent: tr('loadMore'),
            onClick: async () => {
              a.eventPage += 1;
              await fetchAdminUserDetail(u.id, true);
              renderAdminViews();
            },
          }),
        ])
      );
    }
  }

  async function reloadAdminList() {
    try {
      await fetchAdminUsers(false);
      renderAdminViews();
    } catch {
      showToast(tr('loadError'), true);
    }
  }

  async function openAdminUserDetail(userId) {
    const a = state.adminState;
    a.selectedUserId = userId;
    a.eventPage = 1;
    a.detailData = null;
    renderAdminViews();
    try {
      await fetchAdminUserDetail(userId, false);
      renderAdminViews();
    } catch {
      showToast(tr('loadError'), true);
    }
  }

  async function loadAdminDashboard() {
    try {
      await Promise.all([fetchAdminOverview(), fetchAdminUsers(false)]);
      renderAdminViews();
    } catch {
      showToast(tr('loadError'), true);
    }
  }

  async function openAdminDialog() {
    if (!state.isAdmin) return;
    state.adminState.selectedUserId = null;
    state.adminState.page = 1;
    renderAdminDialog();
    if (!state.adminDialog.open) state.adminDialog.showModal();
    await loadAdminDashboard();
  }

  // === Automatic Usage Tracking (logged-in users only, debounced/throttled, non-blocking) ===

  let trackingInstalled = false;
  function installUsageTracking() {
    if (trackingInstalled) return;
    trackingInstalled = true;

    trackEvent('page_view', { meta: { path: location.pathname } });

    // Search (#q) debounced
    let searchTimer = null;
    document.addEventListener('input', e => {
      const target = e.target;
      if (target && target.id === 'q') {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          const q = target.value.trim();
          if (q) trackEvent('search', { query: q });
        }, 700);
      }
    });

    // Layer checkbox toggles inside #layers
    document.addEventListener('change', e => {
      const target = e.target;
      if (target && target.closest?.('#layers')) {
        const labelText = target.closest('label')?.textContent?.trim() || target.id || '';
        trackEvent('layer_toggle', {
          targetTitle: labelText,
          meta: { checked: Boolean(target.checked) },
        });
      }
    });

    // Throttled click listeners for map/timeline/panel controls
    let lastClickTs = 0;
    document.addEventListener('click', e => {
      const btn = e.target?.closest?.('button');
      if (!btn) return;
      const now = Date.now();
      if (now - lastClickTs < 200) return;

      if (btn.id === 'btn-3d') {
        lastClickTs = now;
        trackEvent('globe_toggle');
        return;
      }
      if (btn.id === 'btn-lang') {
        lastClickTs = now;
        setTimeout(() => trackEvent('lang_switch', { lang: getCurrentLang() }), 50);
        return;
      }
      if (btn.id === 'btn-play') {
        lastClickTs = now;
        trackEvent('explore_open');
        return;
      }
      if (btn.id === 'btn-layers') {
        lastClickTs = now;
        trackEvent('layer_toggle', { targetTitle: 'panel' });
        return;
      }
      if (btn.id === 'play') {
        lastClickTs = now;
        trackEvent('timeline_play');
        return;
      }
      if (btn.closest('#chips')) {
        lastClickTs = now;
        trackEvent('era_select', { targetTitle: btn.textContent?.trim() || '' });
        return;
      }
      if (btn.matches('#tabs .tab')) {
        lastClickTs = now;
        const tab = btn.dataset?.tab || '';
        const map = {
          events: 'event_view',
          routes: 'route_view',
          people: 'person_view',
          books: 'book_view',
        };
        const evType = map[tab];
        if (evType) {
          trackEvent(evType, { targetId: `tab:${tab}`, targetTitle: btn.textContent?.trim() || tab });
        }
        return;
      }
      if (btn.closest('#pbody') && btn.classList.contains('row')) {
        lastClickTs = now;
        const activeTab = document.querySelector('#tabs .tab.on')?.dataset?.tab || 'events';
        const map = {
          events: 'event_view',
          routes: 'route_view',
          people: 'person_view',
          books: 'book_view',
        };
        const evType = map[activeTab] || 'event_view';
        const title = btn.textContent?.trim().slice(0, 120) || '';
        trackEvent(evType, { targetTitle: title });
      }
    });

    window.btmTrackEvent = trackEvent;
  }

  function observeLangChanges() {
    const rerender = () => {
      renderHeaderButton();
      if (state.accountDialog?.open) renderAccountDialog();
      renderAdminViews();
    };
    if (typeof MutationObserver !== 'undefined' && document.documentElement) {
      const mo = new MutationObserver(rerender);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
  }

  async function init() {
    state.standaloneRoot = document.getElementById('btm-admin-root');
    handleAuthQueryNotices();
    renderHeaderButton();
    if (state.standaloneRoot) renderStandaloneAdmin();
    observeLangChanges();

    try {
      const meRes = await fetch('/api/auth/me', { credentials: 'same-origin' }).catch(() => null);
      if (meRes) {
        const me = await meRes.json().catch(() => null);
        if (me?.providers) {
          state.providers = {
            google: Boolean(me.providers.google),
            line: Boolean(me.providers.line),
          };
        }
        if (meRes.status === 403 && me?.revoked) {
          state.user = null;
          state.isAdmin = false;
          state.identities = [];
          showToast(tr('errorRevoked'), true);
        } else if (meRes.ok && me?.authenticated && me.user) {
          state.user = me.user;
          state.isAdmin = Boolean(me.isAdmin ?? me.user.isAdmin);
          state.identities = Array.isArray(me.identities) ? me.identities : me.user.identities || [];
        } else {
          state.user = null;
          state.isAdmin = false;
          state.identities = [];
        }
      }
    } catch {
      // Non-blocking: app remains fully usable even if API is unavailable
    }

    state.loaded = true;
    if (authDone) authDone({ user: state.user, providers: state.providers, url: p => buildAuthUrl(p) });
    renderHeaderButton();
    if (state.accountDialog?.open) renderAccountDialog();
    if (state.user) installUsageTracking();
    if (state.standaloneRoot) {
      if (state.isAdmin) {
        await loadAdminDashboard();
      } else {
        renderStandaloneAdmin();
      }
    }
  }

  let authDone; if (typeof window !== 'undefined') window.BA_AUTH = new Promise(f => { authDone = f; });

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
      init();
    }
  }
})();

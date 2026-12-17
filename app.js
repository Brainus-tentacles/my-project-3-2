(() => {
  'use strict';

  const STORAGE_KEY = 'hearthscale_family_state_v3';
  const SESSION_KEY = 'hearthscale_active_session_v1';
  const CLOUD_CONFIG_KEY = 'hearthscale_cloud_sync_v1';
  const DEFAULT_CLOUD_CONFIG = {
    dbUrl: 'https://hearthscale-sync-1jy6i-default-rtdb.firebaseio.com',
    roomKey: 'anderson-sorrell-family',
    authToken: '',
  };
  const SEEN_ALERTS_KEY = 'hearthscale_seen_partner_alerts_v1';
  const APK_DOWNLOAD_URL = 'https://hearthscale-sync-1jy6i.web.app/HearthScale.apk';
  const FAMILY_DOWNLOAD_PAGE_URL = 'https://hearthscale-sync-1jy6i.web.app/download.html';
  const GITHUB_RELEASES_URL = 'https://github.com/Brainus-tentacles/my-project-3-2/releases';
  const LIVE_WEB_APP_URL = 'https://hearthscale-sync-1jy6i.web.app/';
  const CLIENT_ID = `client_${Math.random().toString(36).slice(2, 10)}`;
  const MEMBER_COLORS = ['#2c6e63', '#3b5b8a', '#c46247', '#b57f24', '#6d597a', '#357a5b', '#9c4a5b', '#4d6b7c'];
  const MEMBER_CATEGORIES = {
    Adult: [
      'Parent / Guardian',
      'Grandma / Grandpa',
      'Uncle',
      'Aunt',
      'Adult Sibling',
      'Extended Family',
      'Other Adult',
    ],
    Child: [
      'Daughter',
      'Son',
      'Stepdaughter',
      'Stepson',
      'Grandchild',
      'Other Child',
    ],
  };

  const PARTNER_TOKEN_PRESETS = [
    'Full-Body Massage (30 min)',
    'Romantic Date Night (My Treat)',
    'Uninterrupted Intimate Evening Together',
    'Sensual Back & Shoulder Rub',
    'Breakfast in Bed',
    'Chore-Free Evening / Night Off',
    'Movie & Cuddle Night (Your Pick)',
    'Private Photo Shoot or Video Night Together',
    'Spontaneous Weekend Getaway Plan',
    'Custom Action…',
  ];

  const KW_MODULE_ARTWORK = {
    hero: { src: 'assets/kw-main-1-hero.jpg', label: 'Knot & Weave Sanctuary Artwork' },
    vibe: { src: 'assets/kw-main-2-vibe.jpg', label: 'Live Mood, Horniness & Alerts Artwork' },
    qa: { src: 'assets/kw-main-3-qa.jpg', label: 'Daily Random Q&A Artwork' },
    scale: { src: 'assets/kw-main-4-scale.jpg', label: 'Partner Initiation & Intimate Care Scale Artwork' },
    partners: { src: 'assets/kw-main-5-partners.jpg', label: 'Trust, Happiness & Love Artwork' },
    moments: { src: 'assets/kw-module-1-moments.png', label: 'Intimate & Romantic Moments Artwork' },
    vault: { src: 'assets/kw-module-2-vault.png', label: 'Private Photos & Videos Vault Artwork' },
    notes: { src: 'assets/kw-module-3-notes.png', label: 'Love Notes & Action Tokens Artwork' },
    checkins: { src: 'assets/kw-module-4-checkins.png', label: 'Trust, Happiness & Love Check-Ins Artwork' },
    wishes: { src: 'assets/kw-module-5-wishes.png', label: 'Wishes, Preferences & Boundaries Artwork' },
    aria: { src: 'assets/kw-module-6-aria.png', label: 'Aria (Bonded) Artwork' },
  };

  function renderKwModuleArt(key, extraClass = '') {
    const art = KW_MODULE_ARTWORK[key];
    if (!art) return '';
    const cls = ['kw-module-art', extraClass].filter(Boolean).join(' ');
    return `
      <button type="button" class="${cls}" data-kw-art-preview="${esc(key)}" title="View full artwork" aria-label="View full ${esc(art.label)}">
        <img src="${esc(art.src)}" alt="${esc(art.label)}" class="kw-module-art-img" />
      </button>
    `;
  }

  const PARTNER_QA_DEFAULT_QUESTIONS = [
    { id: 'def_qa_01', category: 'Connection', text: 'What is one small thing I did recently that made you feel deeply loved or appreciated?' },
    { id: 'def_qa_02', category: 'Romance', text: 'If we had an uninterrupted evening together with zero chores or obligations, how would you want to spend it?' },
    { id: 'def_qa_03', category: 'Intimacy', text: 'What kind of touch, affection, or closeness have you been craving more of lately?' },
    { id: 'def_qa_04', category: 'Gratitude', text: 'What is a favorite memory of the two of us that still makes you smile whenever you think of it?' },
    { id: 'def_qa_05', category: 'Connection', text: 'How can I best support you emotionally this week when life gets busy?' },
    { id: 'def_qa_06', category: 'Playful', text: 'What is a spontaneous date idea or mini-adventure you would love us to try this month?' },
    { id: 'def_qa_07', category: 'Intimacy', text: 'What helps you feel most desired, relaxed, and present with me?' },
    { id: 'def_qa_08', category: 'Romance', text: 'When did you last feel a spark of butterflies for me, and what triggered it?' },
    { id: 'def_qa_09', category: 'Dreams', text: 'What is one dream or experience you want us to share together in the next year?' },
    { id: 'def_qa_10', category: 'Gratitude', text: 'What is a quality about me that you admire most right now?' },
    { id: 'def_qa_11', category: 'Connection', text: 'Is there anything on your mind lately that you have been wanting to talk through together?' },
    { id: 'def_qa_12', category: 'Intimacy', text: 'What is one romantic or intimate wish you would love for us to explore soon?' },
    { id: 'def_qa_13', category: 'Playful', text: 'If you could redeem any surprise favor from me tonight, what would it be?' },
    { id: 'def_qa_14', category: 'Romance', text: 'What song, scent, or place immediately reminds you of us?' },
    { id: 'def_qa_15', category: 'Connection', text: 'What makes you feel safest and most understood when we are talking?' },
    { id: 'def_qa_16', category: 'Dreams', text: 'If we could take a 48-hour couples getaway anywhere, where would we go and what would we do first?' },
    { id: 'def_qa_17', category: 'Gratitude', text: 'What is something hard we got through together that made our partnership stronger?' },
    { id: 'def_qa_18', category: 'Intimacy', text: 'What is your favorite way for me to initiate affection or intimate time together?' },
    { id: 'def_qa_19', category: 'Playful', text: 'What is one funny or quirky habit of mine that you secretly find endearing?' },
    { id: 'def_qa_20', category: 'Romance', text: 'How do you love being complimented, and what words mean the most to you?' },
    { id: 'def_qa_21', category: 'Connection', text: 'What daily ritual—big or small—would bring us even closer together?' },
    { id: 'def_qa_22', category: 'Dreams', text: 'Ten years from now, what kind of ordinary weekend morning do you picture us enjoying together?' },
    { id: 'def_qa_23', category: 'Intimacy', text: 'What sets the mood best for you when we want to unwind and reconnect at night?' },
    { id: 'def_qa_24', category: 'Gratitude', text: 'What is one way I have shown up for our family or partnership recently that meant a lot to you?' },
  ];

  const PARTNER_MOOD_PRESETS = [
    { label: 'Affectionate', emoji: '🥰' },
    { label: 'Flirty', emoji: '🔥' },
    { label: 'Playful', emoji: '😈' },
    { label: 'Craving Cuddles', emoji: '🥺' },
    { label: 'Relaxed', emoji: '😌' },
    { label: 'Happy', emoji: '😊' },
    { label: 'Missing You', emoji: '💭' },
    { label: 'Energized', emoji: '✨' },
    { label: 'Tired', emoji: '😴' },
    { label: 'Stressed', emoji: '😮‍💨' },
    { label: 'Need Comfort', emoji: '🤍' },
  ];

  const HORNINESS_LEVELS = [
    { level: 0, emoji: '🧊', title: 'Not in the mood', detail: 'Zero spark right now', tier: 'cool' },
    { level: 1, emoji: '🌙', title: 'Very Low', detail: 'Quiet & resting', tier: 'cool' },
    { level: 2, emoji: '🌤️', title: 'Low', detail: 'Subtle warmth', tier: 'cool' },
    { level: 3, emoji: '✨', title: 'Warming Up', detail: 'Open to affection', tier: 'warm' },
    { level: 4, emoji: '💫', title: 'Mildly Turned On', detail: 'Could be convinced', tier: 'warm' },
    { level: 5, emoji: '💗', title: 'In the Mood', detail: 'Feeling the chemistry', tier: 'medium' },
    { level: 6, emoji: '💋', title: 'Definitely Interested', detail: 'Thinking about you', tier: 'medium' },
    { level: 7, emoji: '🔥', title: 'High', detail: 'Really wanting you', tier: 'hot' },
    { level: 8, emoji: '🔥', title: 'Very High', detail: 'Hands-on energy', tier: 'hot' },
    { level: 9, emoji: '🌶️', title: 'Super Horny', detail: 'Barely holding back', tier: 'blazing' },
    { level: 10, emoji: '💥', title: 'Off the Charts', detail: 'Come get me right now!', tier: 'blazing' },
  ];

  const PARENT_BUDGET_DEFAULT_CATEGORIES = [
    { id: 'pc_housing', name: 'Housing / Rent / Mortgage', group: 'needs', icon: '🏠', defaultMonthlyLimit: 0 },
    { id: 'pc_utilities', name: 'Utilities, Water & Internet', group: 'needs', icon: '💡', defaultMonthlyLimit: 0 },
    { id: 'pc_groceries', name: 'Household Groceries', group: 'needs', icon: '🛒', defaultMonthlyLimit: 0 },
    { id: 'pc_transport', name: 'Gas, Car & Transportation', group: 'needs', icon: '🚗', defaultMonthlyLimit: 0 },
    { id: 'pc_health', name: 'Insurance & Healthcare', group: 'needs', icon: '🩺', defaultMonthlyLimit: 0 },
    { id: 'pc_phone', name: 'Phone & Essentials', group: 'needs', icon: '📱', defaultMonthlyLimit: 0 },
    { id: 'pc_dining', name: 'Dining Out & Takeout', group: 'wants', icon: '🍽️', defaultMonthlyLimit: 0 },
    { id: 'pc_fun', name: 'Family Fun & Subscriptions', group: 'wants', icon: '🎬', defaultMonthlyLimit: 0 },
    { id: 'pc_personal', name: 'Clothing, Personal & Home', group: 'wants', icon: '🛍️', defaultMonthlyLimit: 0 },
    { id: 'pc_emergency', name: 'Emergency & Savings', group: 'savings', icon: '🏦', defaultMonthlyLimit: 0 },
    { id: 'pc_debt', name: 'Debt Payoff / Extra Payments', group: 'savings', icon: '💳', defaultMonthlyLimit: 0 },
  ];

  const KID_BUDGET_DEFAULT_CATEGORIES = [
    {
      id: 'kc_groceries',
      name: 'Groceries & Snacks',
      icon: '🛒',
      kind: 'need',
      description: 'Food, snacks, drinks, and meals you choose',
      smartSplitPct: 30,
    },
    {
      id: 'kc_hygiene',
      name: 'Personal Hygiene',
      icon: '🧴',
      kind: 'need',
      description: 'Soap, shampoo, toothpaste, deodorant & skincare',
      smartSplitPct: 15,
    },
    {
      id: 'kc_clothes',
      name: 'Clothes & Shoes',
      icon: '👕',
      kind: 'need',
      description: 'Everyday outfits, shoes, jackets & accessories',
      smartSplitPct: 25,
    },
    {
      id: 'kc_savings',
      name: 'Saving for Things I Want',
      icon: '🐷',
      kind: 'savings',
      description: 'Setting money aside for bigger wishes & goals',
      smartSplitPct: 30,
    },
  ];

  const KID_WISH_ICONS = ['🎧', '🎮', '👟', '🎨', '📱', '🎸', '🚲', '📚', '🧸', '🎟️', '💄', '✨'];
  const PARENT_SAVINGS_ICONS = ['🛡️', '✈️', '🚗', '🏡', '🎓', '🎄', '🔧', '💍', '💰'];

  function localCurrentMonthIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function shiftMonthIso(ym, deltaMonths) {
    const [y, m] = String(ym || localCurrentMonthIso()).split('-').map(Number);
    const d = new Date(y || new Date().getFullYear(), (m || 1) - 1 + deltaMonths, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function fmtMonthLabel(ym) {
    const [y, m] = String(ym || localCurrentMonthIso()).split('-').map(Number);
    if (!y || !m) return String(ym || '');
    const d = new Date(y, m - 1, 1);
    return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  }

  function ordinalDay(n) {
    const num = Math.max(1, Math.min(31, Number(n) || 1));
    const mod100 = num % 100;
    if (mod100 >= 11 && mod100 <= 13) return `${num}th`;
    const last = num % 10;
    if (last === 1) return `${num}st`;
    if (last === 2) return `${num}nd`;
    if (last === 3) return `${num}rd`;
    return `${num}th`;
  }

  function roundMoney(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 0;
    return Math.round(n * 100) / 100;
  }

  const appState = {
    data: null,
    session: null, // null | { type: 'admin' } | { type: 'member', memberId: string }
    authMode: 'pick', // 'pick' | 'pin' | 'signup'
    authTarget: null, // null | { type: 'admin' } | { type: 'member', memberId: string }
    authError: '',
    currentView: 'overview',
    focusMemberId: 'all',
    selectedMemberId: null,
    memberTab: 'profile',
    mindspaceProfileKey: null,
    mindspaceSubtab: 'all', // 'all' | 'braindump' | 'notepad'
    mindspaceCategoryFilter: 'all', // 'all' | 'task' | 'want_need' | 'idea' | 'thought'
    mindspaceHideDone: false,
    mindspaceSearch: '',
    mindspaceDrafts: {}, // { [profileKey]: string }
    notepadFilter: 'all', // 'all' | 'need' | 'want' | 'done'
    notepadSaveTimers: {}, // { [profileKey]: timeoutId }
    notepadSaveState: {}, // { [profileKey]: 'saved' | 'saving' }
    bdDictatingKey: null,
    bdSpeechRec: null,
    partnerTab: 'moments',
    partnerModule: null, // null = Dashboard Hub | 'vibe' | 'qa' | 'sexlife' | 'moments' | 'vault' | 'notes' | 'checkins' | 'wishes' | 'scale' | 'partners' | 'aria'
    partnerAriaExpanded: false,
    sexLifeSpinning: false,
    sexLifeWheelAngle: 0,
    sexLifeBoardCustomize: false,
    sexLifeLogMoment: false,
    adviceChatMounted: false,
    adviceChatExpanded: false,
    partnerVaultFilter: 'all', // 'all' | 'for-partner' | 'together-videos' | 'photo-shoots'
    partnerNotesFilter: 'all', // 'all' | 'available-tokens' | 'redeemed-tokens' | 'notes-only'
    selectedPartnerPairKey: null,
    partnerQaAdminAs: {}, // { [pairKey]: memberId }
    partnerQaDrafts: {}, // { [`${pairKey}|${date}|${memberId}`]: string }
    partnerQaEditing: {}, // { [`${pairKey}|${date}|${memberId}`]: boolean }
    partnerNotificationPermission: typeof Notification !== 'undefined' ? Notification.permission : 'unsupported',
    pendingOpenPartnersView: false,
    choresFilterStatus: 'all',
    blueprintTab: 'rotation', // 'rotation' | 'daily' | 'matrix' | 'principles'
    budgetTab: 'parents', // 'parents' | 'kids'
    budgetMonth: localCurrentMonthIso(),
    budgetParentSubtab: 'overview', // 'overview' | 'expenses' | 'bills' | 'savings'
    budgetExpenseFilterCat: 'all',
    budgetExpenseSearch: '',
    budgetSelectedKidId: null,
    budgetKidPurchaseFilter: 'all', // 'all' | 'need' | 'want'
    networkMode: 'local', // 'local' | 'lan' | 'cloud'
    networkInfo: null,
    cloudConfig: null, // { dbUrl, roomKey, authToken }
    cloudStatus: 'idle', // 'idle' | 'connecting' | 'connected' | 'error'
    cloudError: '',
    cloudLastSyncedAt: null,
    cloudPollTimer: null,
    pendingCloudPush: false,
    deferredInstallPrompt: null,
    eventSource: null,
    syncTimer: null,
    broadcastChannel: typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('hearthscale_sync') : null,
  };

  function fmtBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function todayIso() {
    return new Date().toISOString().slice(0, 10);
  }

  function localTodayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function fmtPrettyDate(isoDate) {
    if (!isoDate || typeof isoDate !== 'string') return '';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }

  function fmtShortTime(isoTs) {
    if (!isoTs) return '';
    const d = new Date(isoTs);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  }

  function fmtRelativeTime(isoTs) {
    if (!isoTs) return 'Not updated yet';
    const d = new Date(isoTs);
    if (Number.isNaN(d.getTime())) return '';
    const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
    if (diffSec < 45) return 'just now';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDays = Math.floor(diffHr / 24);
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return fmtPrettyDate(isoTs.slice(0, 10));
  }

  function escMultiline(str) {
    return esc(str).replace(/\r?\n/g, '<br />');
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initials(name) {
    return String(name || '?')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('') || '?';
  }

  function isValidAvatarDataUrl(val) {
    return typeof val === 'string' && /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(val);
  }

  function isValidAvatarAssetPath(val) {
    return typeof val === 'string' && /^assets\/[a-zA-Z0-9_./-]+\.(png|jpe?g|webp|gif)$/i.test(val);
  }

  function isValidAvatarSrc(val) {
    return isValidAvatarDataUrl(val) || isValidAvatarAssetPath(val);
  }

  const PERMANENT_SANCTUARY_AVATARS = {
    kadee: 'assets/kw-avatar-kadee.jpg',
    wayne: 'assets/kw-avatar-wayne.jpg',
  };

  function getPermanentSanctuaryAvatar(memberOrId) {
    const member = typeof memberOrId === 'string'
      ? (appState.data?.members?.find((m) => m.id === memberOrId) || null)
      : memberOrId;
    const id = String(member?.id || (typeof memberOrId === 'string' ? memberOrId : '')).trim().toLowerCase();
    const name = String(member?.name || '').trim().toLowerCase();
    if (id === 'm_kadee' || /\bkadee\b/.test(name)) return PERMANENT_SANCTUARY_AVATARS.kadee;
    if (id === 'm_wayne' || /\bwayne\b/.test(name)) return PERMANENT_SANCTUARY_AVATARS.wayne;
    return null;
  }

  function processAvatarImageFile(file, maxDim = 256) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error('No image file selected'));
      if (!file.type || !file.type.startsWith('image/')) {
        return reject(new Error('Please choose an image file (PNG, JPG, WebP, or GIF)'));
      }
      if (file.size > 15 * 1024 * 1024) {
        return reject(new Error('Image file is too large (max 15 MB)'));
      }
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          if (!w || !h) throw new Error('Could not read image dimensions');
          const side = Math.min(w, h);
          const sx = Math.floor((w - side) / 2);
          const sy = Math.floor((h - side) / 2);
          const targetSize = Math.max(1, Math.min(maxDim, side));

          const canvas = document.createElement('canvas');
          canvas.width = targetSize;
          canvas.height = targetSize;
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);

          let dataUrl = '';
          try {
            const webpUrl = canvas.toDataURL('image/webp', 0.84);
            if (webpUrl && webpUrl.startsWith('data:image/webp')) {
              dataUrl = webpUrl;
            }
          } catch {}

          if (!dataUrl) {
            const jpgCanvas = document.createElement('canvas');
            jpgCanvas.width = targetSize;
            jpgCanvas.height = targetSize;
            const jctx = jpgCanvas.getContext('2d');
            jctx.fillStyle = '#f7f5f0';
            jctx.fillRect(0, 0, targetSize, targetSize);
            jctx.drawImage(canvas, 0, 0);
            dataUrl = jpgCanvas.toDataURL('image/jpeg', 0.85);
          }

          URL.revokeObjectURL(objectUrl);
          if (!isValidAvatarDataUrl(dataUrl)) {
            return reject(new Error('Could not encode avatar image'));
          }
          resolve(dataUrl);
        } catch (err) {
          URL.revokeObjectURL(objectUrl);
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not load that image file'));
      };
      img.src = objectUrl;
    });
  }

  function renderAvatarHtml({
    src = null,
    fallbackText = '?',
    bgColor = '#2c6e63',
    textColor = '',
    size = '',
    extraClass = '',
    alt = 'Avatar',
    editable = false,
    previewable = false,
    editAttrs = '',
    editTitle = 'Change avatar image',
    sanctuary = false,
  } = {}) {
    const sizeClass = size ? `avatar-${size}` : '';
    const validSrc = isValidAvatarSrc(src) ? src : null;
    const classes = ['avatar', sizeClass, sanctuary ? 'avatar-sanctuary' : '', validSrc ? 'has-photo' : '', extraClass].filter(Boolean).join(' ');
    const style = sanctuary && validSrc
      ? ''
      : `background:${esc(bgColor)};${!validSrc && textColor ? `color:${esc(textColor)};` : ''}`;
    const inner = validSrc
      ? `<img class="avatar-img" src="${esc(validSrc)}" alt="${esc(alt)}" />`
      : esc(fallbackText);
    const core = `<div class="${classes}"${style ? ` style="${style}"` : ''}>${inner}</div>`;
    if (editable) {
      const wrapClasses = ['avatar-btn-wrap', size === 'sm' ? 'is-sm' : '', sanctuary ? 'is-sanctuary' : ''].filter(Boolean).join(' ');
      return `
        <button type="button" class="${wrapClasses}" title="${esc(editTitle)}" aria-label="${esc(editTitle)}" ${editAttrs}>
          ${core}
          <span class="avatar-edit-pip" aria-hidden="true">📷</span>
        </button>
      `;
    }
    if (previewable && validSrc) {
      return `
        <button type="button" class="avatar-preview-btn" data-kw-avatar-preview="${esc(validSrc)}" data-kw-avatar-title="${esc(alt)}" title="View full ${esc(alt)}" aria-label="View full ${esc(alt)}">
          ${core}
        </button>
      `;
    }
    return core;
  }

  function renderMemberAvatar(member, opts = {}) {
    const name = member?.name || opts.fallbackName || '?';
    return renderAvatarHtml({
      src: member?.avatar || null,
      fallbackText: initials(name),
      bgColor: member?.color || '#2c6e63',
      alt: `${name} avatar`,
      ...opts,
      sanctuary: false,
    });
  }

  function renderAdminAvatar(opts = {}) {
    const admin = appState.data?.auth?.admin;
    const dark = Boolean(opts.dark);
    return renderAvatarHtml({
      src: admin?.avatar || null,
      fallbackText: '🛡️',
      bgColor: dark ? '#1f2b2a' : '#c68b2c',
      textColor: dark ? '#f2d08b' : '#1f2b2a',
      alt: `${getAdminName()} avatar`,
      ...opts,
      sanctuary: false,
    });
  }

  function getMemberSanctuaryAvatar(pairKey, memberId) {
    const permanent = getPermanentSanctuaryAvatar(memberId);
    if (permanent) return permanent;
    if (!pairKey || !memberId) return null;
    const raw = appState.data?.partnerSpaces?.[pairKey]?.avatars?.[memberId];
    return isValidAvatarSrc(raw) ? raw : null;
  }

  function getActiveSanctuaryAvatarForMember(memberId) {
    const permanent = getPermanentSanctuaryAvatar(memberId);
    if (permanent) return permanent;
    if (!memberId || !appState.data?.partnerSpaces) return null;
    const partner = getMutualPartnerFor(memberId);
    if (!partner) return null;
    return getMemberSanctuaryAvatar(getPairKey(memberId, partner.id), memberId);
  }

  function setMemberSanctuaryAvatar(pairKey, memberId, dataUrl) {
    if (!pairKey || !memberId) return;
    if (getPermanentSanctuaryAvatar(memberId)) return;
    const sp = ensurePartnerSpace(pairKey);
    if (isValidAvatarDataUrl(dataUrl)) {
      sp.avatars[memberId] = dataUrl;
    } else {
      delete sp.avatars[memberId];
    }
  }

  function renderSanctuaryAvatar(pairKey, member, opts = {}) {
    const name = member?.name || '?';
    const permanentSrc = getPermanentSanctuaryAvatar(member);
    const sanctuarySrc = permanentSrc || getMemberSanctuaryAvatar(pairKey, member?.id);
    const editable = permanentSrc ? false : Boolean(opts.editable);
    const previewable = typeof opts.previewable === 'boolean' ? opts.previewable : !editable;
    // Intentionally never falls back to member.avatar so Partner Sanctuary avatar stays distinct from Main Profile avatar
    return renderAvatarHtml({
      src: sanctuarySrc,
      fallbackText: initials(name),
      bgColor: member?.color || '#9c4a5b',
      alt: `${name} Knot & Weave avatar`,
      ...opts,
      editable,
      previewable,
      sanctuary: true,
    });
  }

  function openKwArtPreviewModal(src, title = 'Knot & Weave Artwork', { photo = false } = {}) {
    if (!isValidAvatarSrc(src)) return;
    openModal(
      title,
      `<div class="kw-art-modal-wrap ${photo ? 'is-photo' : ''}"><img src="${esc(src)}" alt="${esc(title)}" class="kw-art-modal-img ${photo ? 'is-photo' : ''}" /></div>`
    );
  }

  function fmtMoney(amount, currency = appState.data?.currency || '$') {
    const num = roundMoney(amount);
    const sign = num < 0 ? '-' : '';
    const abs = Math.abs(num);
    const hasCents = Math.abs(abs - Math.round(abs)) > 0.001;
    return `${sign}${currency}${abs.toLocaleString(undefined, {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: 2,
    })}`;
  }

  function fmtSignedMoney(amount, currency = appState.data?.currency || '$') {
    const num = roundMoney(amount);
    const sign = num > 0 ? '+' : num < 0 ? '-' : '';
    const abs = Math.abs(num);
    const hasCents = Math.abs(abs - Math.round(abs)) > 0.001;
    return `${sign}${currency}${abs.toLocaleString(undefined, {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: 2,
    })}`;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  /* =========================
     PIN Hashing, Auth & Access Control
     ========================= */

  function sha256Hex(ascii) {
    const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const bytes = typeof TextEncoder !== 'undefined'
      ? Array.from(new TextEncoder().encode(String(ascii)))
      : Array.from(unescape(encodeURIComponent(String(ascii))), (c) => c.charCodeAt(0));
    const asciiBitLength = bytes.length * 8;

    const hash = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ];
    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];

    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0x00);
    for (let i = 0; i < bytes.length; i++) {
      words[i >> 2] |= bytes[i] << ((3 - (i % 4)) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength | 0;

    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) {
        hash[i] = (hash[i] + oldHash[i]) | 0;
      }
    }

    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  function hashPin(profileKey, pin) {
    return sha256Hex(`hearthscale_pin_v1:${profileKey}:${String(pin)}`);
  }

  function getSubcategoriesFor(category) {
    return MEMBER_CATEGORIES[category] || MEMBER_CATEGORIES.Adult;
  }

  function normalizeMemberClassification(member) {
    if (!member || typeof member !== 'object') return member;
    if (member.memberCategory !== 'Adult' && member.memberCategory !== 'Child') {
      const roleStr = String(member.role || '');
      const ag = String(member.ageGroup || '');
      if (ag === 'Child' || ag === 'Teen' || /\b(daughter|son|child|kid|teen|stepdaughter|stepson|grandchild)\b/i.test(roleStr)) {
        member.memberCategory = 'Child';
      } else {
        member.memberCategory = 'Adult';
      }
    }
    const validSubs = getSubcategoriesFor(member.memberCategory);
    if (!validSubs.includes(member.memberSubcategory)) {
      const roleStr = String(member.role || '');
      if (member.memberCategory === 'Child') {
        if (/\bson\b/i.test(roleStr) && !/\bdaughter\b/i.test(roleStr)) member.memberSubcategory = 'Son';
        else member.memberSubcategory = 'Daughter';
      } else {
        if (/grandma|grandpa|grandparent|nana|papa/i.test(roleStr)) member.memberSubcategory = 'Grandma / Grandpa';
        else if (/\buncle\b/i.test(roleStr)) member.memberSubcategory = 'Uncle';
        else if (/\baunt\b/i.test(roleStr)) member.memberSubcategory = 'Aunt';
        else member.memberSubcategory = 'Parent / Guardian';
      }
    }
    member.ageGroup = member.memberCategory;
    if (!isParentGuardian(member)) {
      member.partnerSelectionId = null;
    } else if (typeof member.partnerSelectionId === 'undefined') {
      member.partnerSelectionId = null;
    }
    if (!isValidAvatarDataUrl(member.avatar)) {
      member.avatar = null;
    }
    if (member.gender !== 'male' && member.gender !== 'female') {
      const hint = `${member.id || ''} ${member.name || ''} ${member.role || ''} ${member.memberSubcategory || ''}`;
      if (/\b(m_kadee|kadee|mother|mom|mama|queen|wife|woman|female|daughter|stepdaughter|aunt|grandma|nana|girlfriend)\b/i.test(hint)) {
        member.gender = 'female';
      } else if (/\b(m_wayne|wayne|father|dad|papa|king|husband|man|male|son|stepson|uncle|grandpa|boyfriend)\b/i.test(hint)) {
        member.gender = 'male';
      } else {
        member.gender = '';
      }
    }
    return member;
  }

  function isParentGuardian(member) {
    return Boolean(member && member.memberCategory === 'Adult' && member.memberSubcategory === 'Parent / Guardian');
  }

  function isChildMember(member) {
    return Boolean(member && member.memberCategory === 'Child');
  }

  function getChildMembers() {
    if (!appState.data?.members) return [];
    return appState.data.members.filter(isChildMember);
  }

  function getAdultMembers() {
    if (!appState.data?.members) return [];
    return appState.data.members.filter((m) => !isChildMember(m));
  }

  function getMemberCategoryBadge(member) {
    if (!member) return '';
    return `${member.memberCategory || 'Adult'} · ${member.memberSubcategory || 'Parent / Guardian'}`;
  }

  function getEligiblePartnersFor(excludeMemberId = null) {
    if (!appState.data?.members) return [];
    return appState.data.members.filter((m) => isParentGuardian(m) && m.id !== excludeMemberId);
  }

  function getPairKey(idA, idB) {
    return [String(idA), String(idB)].sort().join('__');
  }

  function getMutualPartnerFor(memberId) {
    if (!memberId || !appState.data?.members) return null;
    const member = getMemberById(memberId);
    if (!isParentGuardian(member) || !member.partnerSelectionId) return null;
    const other = getMemberById(member.partnerSelectionId);
    if (!isParentGuardian(other) || other.id === member.id) return null;
    if (other.partnerSelectionId !== member.id) return null;
    return other;
  }

  function getIncomingPartnerRequestsFor(memberId) {
    if (!memberId || !appState.data?.members) return [];
    const member = getMemberById(memberId);
    if (!isParentGuardian(member)) return [];
    return appState.data.members.filter(
      (m) => m.id !== memberId && isParentGuardian(m) && m.partnerSelectionId === memberId && member.partnerSelectionId !== m.id
    );
  }

  function getAllMutualPartnerPairs() {
    if (!appState.data?.members) return [];
    const seen = new Set();
    const pairs = [];
    for (const m of appState.data.members) {
      const other = getMutualPartnerFor(m.id);
      if (!other) continue;
      const pairKey = getPairKey(m.id, other.id);
      if (seen.has(pairKey)) continue;
      seen.add(pairKey);
      const sorted = [m, other].sort((a, b) => a.id.localeCompare(b.id));
      pairs.push({ pairKey, members: sorted });
    }
    return pairs;
  }

  function getAccessiblePartnerPairs() {
    if (!appState.session || !appState.data) return [];
    if (isAdmin()) return getAllMutualPartnerPairs();
    const me = currentMember();
    if (!me) return [];
    const partner = getMutualPartnerFor(me.id);
    if (!partner) return [];
    const pairKey = getPairKey(me.id, partner.id);
    return [{ pairKey, members: [me, partner] }];
  }

  function canAccessPartnerSpace() {
    return getAccessiblePartnerPairs().length > 0;
  }

  function canAccessPairKey(pairKey) {
    if (!pairKey) return false;
    return getAccessiblePartnerPairs().some((p) => p.pairKey === pairKey);
  }

  function normalizeDailyQaSchema(sp) {
    if (!sp.dailyQA || typeof sp.dailyQA !== 'object') {
      sp.dailyQA = {
        questionBank: [],
        includeBuiltIn: true,
        questionMode: 'shared', // 'shared' | 'individual'
        uploadedSources: [],
        days: {},
        usedQuestionIds: [],
      };
    }
    const qa = sp.dailyQA;
    if (!Array.isArray(qa.questionBank)) qa.questionBank = [];
    if (typeof qa.includeBuiltIn !== 'boolean') qa.includeBuiltIn = true;
    if (qa.questionMode !== 'individual' && qa.questionMode !== 'shared') qa.questionMode = 'shared';
    if (!Array.isArray(qa.uploadedSources)) qa.uploadedSources = [];
    if (!qa.days || typeof qa.days !== 'object') qa.days = {};
    if (!Array.isArray(qa.usedQuestionIds)) qa.usedQuestionIds = [];
    return qa;
  }

  function ensurePartnerSpace(pairKey) {
    if (!appState.data.partnerSpaces || typeof appState.data.partnerSpaces !== 'object') {
      appState.data.partnerSpaces = {};
    }
    if (!appState.data.partnerSpaces[pairKey] || typeof appState.data.partnerSpaces[pairKey] !== 'object') {
      appState.data.partnerSpaces[pairKey] = {
        checkIns: [],
        logs: [],
        wishes: [],
        notes: [],
        media: [],
        photoShoots: [],
        avatars: {},
        liveStatus: {},
        alerts: [],
        notificationPrefs: { ntfyTopic: '' },
        dailyQA: null,
      };
    }
    const sp = appState.data.partnerSpaces[pairKey];
    if (!Array.isArray(sp.checkIns)) sp.checkIns = [];
    if (!Array.isArray(sp.logs)) sp.logs = [];
    if (!Array.isArray(sp.wishes)) sp.wishes = [];
    if (!Array.isArray(sp.notes)) sp.notes = [];
    if (!Array.isArray(sp.media)) sp.media = [];
    if (!Array.isArray(sp.photoShoots)) sp.photoShoots = [];
    if (!sp.avatars || typeof sp.avatars !== 'object') sp.avatars = {};
    if (!sp.liveStatus || typeof sp.liveStatus !== 'object') sp.liveStatus = {};
    if (!Array.isArray(sp.alerts)) sp.alerts = [];
    if (!sp.notificationPrefs || typeof sp.notificationPrefs !== 'object') sp.notificationPrefs = { ntfyTopic: '' };
    normalizeDailyQaSchema(sp);
    normalizeSexLifeSchema(sp, pairKey);
    return sp;
  }

  /* =========================
     Knot & Weave Live Mood, Horniness & Partner Alerts (Poke / Purr)
     ========================= */

  function getPartnerAlertMeta(member) {
    const g = member?.gender === 'female' ? 'female' : (member?.gender === 'male' ? 'male' : '');
    if (g === 'female') {
      return {
        gender: 'female',
        action: 'purr',
        label: 'Purr',
        pastTense: 'purred at',
        emoji: '🐱',
        styleClass: 'btn-purr',
      };
    }
    return {
      gender: g || 'male',
      action: 'poke',
      label: 'Poke',
      pastTense: 'poked',
      emoji: '👉',
      styleClass: 'btn-poke',
    };
  }

  function getHorninessInfo(level) {
    const clamped = Math.max(0, Math.min(10, Math.round(Number(level) || 0)));
    return HORNINESS_LEVELS[clamped] || HORNINESS_LEVELS[0];
  }

  function getMemberLiveStatus(pairKey, memberId) {
    const sp = ensurePartnerSpace(pairKey);
    const raw = sp.liveStatus?.[memberId];
    if (!raw || typeof raw !== 'object') {
      return {
        mood: '',
        moodEmoji: '💫',
        moodNote: '',
        horniness: null,
        updatedAt: null,
      };
    }
    const preset = PARTNER_MOOD_PRESETS.find((p) => p.label.toLowerCase() === String(raw.mood || '').toLowerCase());
    return {
      mood: String(raw.mood || '').trim(),
      moodEmoji: String(raw.moodEmoji || preset?.emoji || '💫'),
      moodNote: String(raw.moodNote || '').trim(),
      horniness: raw.horniness === null || typeof raw.horniness === 'undefined' ? null : Math.max(0, Math.min(10, Math.round(Number(raw.horniness) || 0))),
      updatedAt: raw.updatedAt || null,
    };
  }

  function updateMemberLiveStatus(pairKey, memberId, patch = {}) {
    if (!canAccessPairKey(pairKey) || !canEditMember(memberId)) return null;
    const sp = ensurePartnerSpace(pairKey);
    const cur = getMemberLiveStatus(pairKey, memberId);
    const nextMood = typeof patch.mood !== 'undefined' ? String(patch.mood || '').trim().slice(0, 60) : cur.mood;
    const preset = PARTNER_MOOD_PRESETS.find((p) => p.label.toLowerCase() === nextMood.toLowerCase());
    const nextEmoji = typeof patch.moodEmoji !== 'undefined'
      ? String(patch.moodEmoji || preset?.emoji || '💫')
      : (preset ? preset.emoji : (cur.moodEmoji || '💫'));
    const nextHorniness = typeof patch.horniness !== 'undefined'
      ? (patch.horniness === null ? null : Math.max(0, Math.min(10, Math.round(Number(patch.horniness) || 0))))
      : cur.horniness;
    const nextNote = typeof patch.moodNote !== 'undefined'
      ? String(patch.moodNote || '').trim().slice(0, 180)
      : cur.moodNote;

    sp.liveStatus[memberId] = {
      mood: nextMood,
      moodEmoji: nextEmoji,
      moodNote: nextNote,
      horniness: nextHorniness,
      updatedAt: new Date().toISOString(),
    };
    persistState();
    return sp.liveStatus[memberId];
  }

  function getSeenAlertIds() {
    try {
      const raw = localStorage.getItem(SEEN_ALERTS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function markAlertSeen(alertId) {
    if (!alertId) return;
    try {
      const seen = getSeenAlertIds();
      seen.add(alertId);
      const trimmed = Array.from(seen).slice(-200);
      localStorage.setItem(SEEN_ALERTS_KEY, JSON.stringify(trimmed));
    } catch {}
  }

  function seedExistingOldAlertsSeen() {
    if (!appState.data?.partnerSpaces) return;
    const cutoff = Date.now() - 90 * 1000; // Alerts older than 90s on initial boot won't re-buzz
    const seen = getSeenAlertIds();
    let changed = false;
    for (const sp of Object.values(appState.data.partnerSpaces)) {
      if (!Array.isArray(sp?.alerts)) continue;
      for (const al of sp.alerts) {
        if (!al?.id || seen.has(al.id)) continue;
        const ts = new Date(al.createdAt || 0).getTime();
        if (!Number.isNaN(ts) && ts < cutoff) {
          seen.add(al.id);
          changed = true;
        }
      }
    }
    if (changed) {
      try {
        localStorage.setItem(SEEN_ALERTS_KEY, JSON.stringify(Array.from(seen).slice(-200)));
      } catch {}
    }
  }

  async function syncNotificationPermissionState() {
    try {
      const capLocal = window.Capacitor?.Plugins?.LocalNotifications;
      if (capLocal?.checkPermissions) {
        const res = await capLocal.checkPermissions();
        const disp = res?.display || 'prompt';
        appState.partnerNotificationPermission = disp === 'granted' ? 'granted' : (disp === 'denied' ? 'denied' : 'default');
        return appState.partnerNotificationPermission;
      }
    } catch {}
    if (typeof Notification === 'undefined') {
      appState.partnerNotificationPermission = 'unsupported';
    } else {
      appState.partnerNotificationPermission = Notification.permission;
    }
    return appState.partnerNotificationPermission;
  }

  async function requestPhoneNotificationPermission() {
    try {
      const capLocal = window.Capacitor?.Plugins?.LocalNotifications;
      if (capLocal?.requestPermissions) {
        const res = await capLocal.requestPermissions();
        const granted = res?.display === 'granted';
        appState.partnerNotificationPermission = granted ? 'granted' : 'denied';
        renderApp();
        showToast(granted ? '🔔 Phone notifications enabled for Knot & Weave!' : 'Notifications blocked — enable them in Android App Settings.');
        return granted;
      }
    } catch {}

    if (typeof Notification === 'undefined') {
      appState.partnerNotificationPermission = 'unsupported';
      showToast('This browser does not support system notifications — in-app alerts & vibration still work, or set up optional ntfy push in Alert Settings.');
      return false;
    }

    try {
      const perm = await Notification.requestPermission();
      appState.partnerNotificationPermission = perm;
      renderApp();
      if (perm === 'granted') {
        showToast('🔔 Phone & browser notifications enabled for Knot & Weave!');
        return true;
      }
      if (perm === 'denied') {
        showToast('Notifications are blocked in your browser/phone settings — allow notifications for this site to receive Poke & Purr alerts.');
      }
      return false;
    } catch {
      showToast('Could not request notification permission on this device.');
      return false;
    }
  }

  function playPartnerAlertSound(action = 'poke') {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      if (action === 'purr') {
        // Warm soft velvety two-note purr chime
        const freqs = [392, 493.88, 587.33];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + idx * 0.08);
          gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.36);
        });
      } else {
        // Playful double-ping chime for Poke
        const freqs = [523.25, 659.25];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, now + idx * 0.11);
          gain.gain.setValueAtTime(0.0001, now + idx * 0.11);
          gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.11 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.11);
          osc.stop(now + idx * 0.11 + 0.24);
        });
      }
      setTimeout(() => { try { ctx.close(); } catch {} }, 800);
    } catch {}
  }

  async function triggerDeviceNotification({ title, body, tag = 'knot-weave-alert', pairKey = null, alertId = null, action = 'poke' }) {
    try {
      if (navigator.vibrate) {
        navigator.vibrate(action === 'purr' ? [90, 50, 140, 50, 90] : [130, 60, 130]);
      }
    } catch {}

    playPartnerAlertSound(action);

    // 1. Native Android Capacitor LocalNotifications (when running inside HearthScale.apk)
    try {
      const capLocal = window.Capacitor?.Plugins?.LocalNotifications;
      if (capLocal?.schedule) {
        const perm = await capLocal.checkPermissions();
        if (perm?.display === 'granted') {
          await capLocal.schedule({
            notifications: [
              {
                id: Math.floor(Date.now() % 2000000000),
                title,
                body,
                schedule: { at: new Date(Date.now() + 150) },
                extra: { view: 'partners', pairKey, alertId },
              },
            ],
          });
          return true;
        }
      }
    } catch {}

    // 2. Service Worker notification (required on Android Chrome & installed PWAs)
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      const opts = {
        body,
        icon: './icons/icon-192.png',
        badge: './icons/icon-192.png',
        tag,
        renotify: true,
        vibrate: action === 'purr' ? [90, 50, 140, 50, 90] : [130, 60, 130],
        data: { view: 'partners', pairKey, alertId },
      };
      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.ready;
          if (reg?.showNotification) {
            await reg.showNotification(title, opts);
            return true;
          }
        }
      } catch {}

      // 3. Standard Web Notification API fallback
      try {
        const n = new Notification(title, opts);
        n.onclick = () => {
          try { window.focus(); } catch {}
          if (pairKey && canAccessPairKey(pairKey)) {
            appState.selectedPartnerPairKey = pairKey;
            appState.partnerModule = 'vibe';
            switchView('partners');
          }
          n.close();
        };
        return true;
      } catch {}
    }
    return false;
  }

  function sanitizeNtfyTopic(raw) {
    return String(raw || '').trim().replace(/^https?:\/\/ntfy\.sh\//i, '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  }

  function sendNtfyPushIfConfigured(space, { title, body, action }) {
    const topic = sanitizeNtfyTopic(space?.notificationPrefs?.ntfyTopic);
    if (!topic) return;
    try {
      fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
        method: 'POST',
        headers: {
          Title: title,
          Priority: 'high',
          Tags: action === 'purr' ? 'cat,heart' : 'point_right,heart',
          Click: `${LIVE_WEB_APP_URL}#view=partners`,
        },
        body,
      }).catch(() => {});
    } catch {}
  }

  function buildAlertNotificationBody(alert, senderName) {
    const parts = [];
    if (alert.note) parts.push(`“${alert.note}”`);
    if (alert.moodSnapshot) parts.push(`Mood: ${alert.moodEmoji || ''} ${alert.moodSnapshot}`.trim());
    if (typeof alert.horninessSnapshot === 'number') {
      const hInfo = getHorninessInfo(alert.horninessSnapshot);
      parts.push(`Horniness: ${alert.horninessSnapshot}/10 (${hInfo.title})`);
    }
    if (parts.length === 0) {
      parts.push(`${senderName} wants your attention in Knot & Weave 💞`);
    }
    return parts.join(' · ');
  }

  function sendPartnerAlert(pairKey, fromMemberId, note = '') {
    const pair = getPairObjByKey(pairKey);
    if (!pair) {
      showToast('Private Knot & Weave access required');
      return null;
    }
    const sender = pair.members.find((m) => m.id === fromMemberId);
    const recipient = pair.members.find((m) => m.id !== fromMemberId);
    if (!sender || !recipient) return null;
    if (!isAdmin() && currentMemberId() !== sender.id) {
      showToast('You can only send alerts from your own profile');
      return null;
    }

    const sp = ensurePartnerSpace(pairKey);
    const meta = getPartnerAlertMeta(sender);
    const status = getMemberLiveStatus(pairKey, sender.id);
    const cleanNote = String(note || '').trim().slice(0, 180);

    const alertObj = {
      id: uid('pa'),
      fromMemberId: sender.id,
      toMemberId: recipient.id,
      action: meta.action,
      label: meta.label,
      emoji: meta.emoji,
      note: cleanNote,
      moodSnapshot: status.mood || '',
      moodEmoji: status.moodEmoji || '',
      horninessSnapshot: status.horniness,
      createdAt: new Date().toISOString(),
      acknowledgedAt: null,
    };

    sp.alerts.unshift(alertObj);
    if (sp.alerts.length > 50) sp.alerts.length = 50;

    // Sender's own device shouldn't self-notify
    markAlertSeen(alertObj.id);
    persistState();

    const notifTitle = `${meta.emoji} ${sender.name} ${meta.pastTense} you!`;
    const notifBody = buildAlertNotificationBody(alertObj, sender.name);
    sendNtfyPushIfConfigured(sp, { title: notifTitle, body: notifBody, action: meta.action });

    try {
      if (navigator.vibrate) navigator.vibrate(45);
    } catch {}

    renderApp();
    showToast(`${meta.emoji} ${meta.label} sent to ${recipient.name}’s phone!`);
    return alertObj;
  }

  function acknowledgePartnerAlert(pairKey, alertId) {
    if (!canAccessPairKey(pairKey)) return;
    const sp = ensurePartnerSpace(pairKey);
    const al = sp.alerts.find((a) => a.id === alertId);
    if (!al) return;
    markAlertSeen(al.id);
    if (!al.acknowledgedAt) {
      al.acknowledgedAt = new Date().toISOString();
      persistState();
    }
    renderApp();
  }

  function getUnreadIncomingPartnerAlerts() {
    const meId = currentMemberId();
    if (!meId || !appState.data) return [];
    const pairs = getAccessiblePartnerPairs();
    const incoming = [];
    for (const pair of pairs) {
      const sp = ensurePartnerSpace(pair.pairKey);
      for (const al of sp.alerts) {
        if (al.toMemberId === meId && !al.acknowledgedAt) {
          incoming.push({ pairKey: pair.pairKey, alert: al });
        }
      }
    }
    incoming.sort((a, b) => String(b.alert.createdAt || '').localeCompare(String(a.alert.createdAt || '')));
    return incoming;
  }

  function checkIncomingPartnerAlerts({ notify = true } = {}) {
    const meId = currentMemberId();
    if (!meId || !appState.data) return;
    const seen = getSeenAlertIds();
    const pairs = getAccessiblePartnerPairs();

    for (const pair of pairs) {
      const sp = ensurePartnerSpace(pair.pairKey);
      for (const al of sp.alerts) {
        if (!al?.id || al.toMemberId !== meId || al.acknowledgedAt) continue;
        if (seen.has(al.id)) continue;
        markAlertSeen(al.id);
        seen.add(al.id);
        if (notify) {
          const sender = getMemberById(al.fromMemberId);
          const senderName = sender?.name || 'Your partner';
          const past = al.action === 'purr' ? 'purred at' : 'poked';
          const emoji = al.emoji || (al.action === 'purr' ? '🐱' : '👉');
          const title = `${emoji} ${senderName} ${past} you!`;
          const body = buildAlertNotificationBody(al, senderName);
          triggerDeviceNotification({
            title,
            body,
            tag: `kw-alert-${al.id}`,
            pairKey: pair.pairKey,
            alertId: al.id,
            action: al.action || 'poke',
          });
          showToast(`${title}${al.note ? ` “${al.note}”` : ''}`);
        }
      }
    }
  }

  function renderPartnerAlertBanner() {
    const host = document.getElementById('partner-alert-banner-host');
    const badge = document.getElementById('partner-alert-badge');
    const unread = getUnreadIncomingPartnerAlerts();

    if (badge) {
      if (unread.length > 0) {
        badge.textContent = String(unread.length);
        badge.classList.remove('hidden');
      } else {
        badge.textContent = '';
        badge.classList.add('hidden');
      }
    }

    if (!host) return;
    if (unread.length === 0) {
      host.classList.add('hidden');
      host.innerHTML = '';
      return;
    }

    const latest = unread[0];
    const al = latest.alert;
    const sender = getMemberById(al.fromMemberId);
    const me = currentMember();
    const myMeta = getPartnerAlertMeta(me);
    const past = al.action === 'purr' ? 'purred at' : 'poked';
    const emoji = al.emoji || (al.action === 'purr' ? '🐱' : '👉');
    const hInfo = typeof al.horninessSnapshot === 'number' ? getHorninessInfo(al.horninessSnapshot) : null;

    host.classList.remove('hidden');
    host.innerHTML = `
      <div class="partner-alert-banner ${al.action === 'purr' ? 'is-purr' : 'is-poke'}">
        <div class="partner-alert-banner-left">
          ${renderSanctuaryAvatar(latest.pairKey, sender, { size: 'kw-sm', previewable: true })}
          <div style="min-width:0;">
            <div class="partner-alert-banner-title">
              <span>${emoji} <strong>${esc(sender?.name || 'Your partner')}</strong> ${past} you!</span>
              <span class="partner-alert-banner-time">${esc(fmtRelativeTime(al.createdAt))}</span>
            </div>
            <div class="partner-alert-banner-meta">
              ${al.note ? `<span class="partner-alert-banner-note">“${esc(al.note)}”</span>` : ''}
              ${al.moodSnapshot ? `<span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;">${esc(al.moodEmoji || '')} ${esc(al.moodSnapshot)}</span>` : ''}
              ${hInfo ? `<span class="badge" style="background:rgba(242,208,139,0.22);color:#ffe4a8;">${hInfo.emoji} Heat ${al.horninessSnapshot}/10</span>` : ''}
            </div>
          </div>
        </div>
        <div class="partner-alert-banner-actions">
          <button type="button" class="btn btn-sm ${myMeta.styleClass}" data-partner-reply-alert="${esc(latest.pairKey)}|${esc(al.id)}|${esc(me.id)}">
            ${myMeta.emoji} ${myMeta.label} Back
          </button>
          ${appState.currentView !== 'partners' ? `
            <button type="button" class="btn btn-sm btn-sanctuary-ghost" data-partner-open-alert="${esc(latest.pairKey)}|${esc(al.id)}">Open Knot &amp; Weave</button>
          ` : ''}
          <button type="button" class="icon-btn partner-alert-dismiss" title="Dismiss alert" data-ack-partner-alert="${esc(latest.pairKey)}|${esc(al.id)}">✓</button>
        </div>
      </div>
    `;
  }

  /* =========================
     Knot & Weave Daily Random Q&A & Client-Side PDF Question Extractor
     ========================= */

  const PdfQuestionExtractor = (() => {
    const WIN_ANSI_EXT = {
      0x80: '\u20AC', 0x82: '\u201A', 0x83: '\u0192', 0x84: '\u201E', 0x85: '\u2026',
      0x86: '\u2020', 0x87: '\u2021', 0x88: '\u02C6', 0x89: '\u2030', 0x8A: '\u0160',
      0x8B: '\u2039', 0x8C: '\u0152', 0x8E: '\u017D', 0x91: '\u2018', 0x92: '\u2019',
      0x93: '\u201C', 0x94: '\u201D', 0x95: '\u2022', 0x96: '\u2013', 0x97: '\u2014',
      0x98: '\u02DC', 0x99: '\u2122', 0x9A: '\u0161', 0x9B: '\u203A', 0x9C: '\u0153',
      0x9E: '\u017E', 0x9F: '\u0178',
    };

    function bytesToBinaryString(bytes) {
      let out = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        out += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
      }
      return out;
    }

    function decodeWinAnsiBytes(bytes) {
      let out = '';
      for (let i = 0; i < bytes.length; i++) {
        const b = bytes[i];
        out += WIN_ANSI_EXT[b] || String.fromCharCode(b);
      }
      return out;
    }

    function decodeUtf16BeBytes(bytes, startOffset = 0) {
      let out = '';
      for (let i = startOffset; i + 1 < bytes.length; i += 2) {
        const code = (bytes[i] << 8) | bytes[i + 1];
        if (code !== 0) out += String.fromCharCode(code);
      }
      return out;
    }

    function decodeHexToString(hexStr) {
      const clean = hexStr.replace(/\s+/g, '');
      const padded = clean.length % 2 === 1 ? `${clean}0` : clean;
      const bytes = new Uint8Array(padded.length / 2);
      for (let i = 0; i < bytes.length; i++) {
        bytes[i] = parseInt(padded.slice(i * 2, i * 2 + 2), 16) || 0;
      }
      if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) {
        return decodeUtf16BeBytes(bytes, 2);
      }
      if (bytes.length >= 2 && bytes.length % 2 === 0) {
        let zeroEven = 0;
        for (let i = 0; i < bytes.length; i += 2) {
          if (bytes[i] === 0) zeroEven++;
        }
        if (zeroEven >= Math.ceil((bytes.length / 2) * 0.5)) {
          return decodeUtf16BeBytes(bytes, 0);
        }
      }
      return decodeWinAnsiBytes(bytes);
    }

    function decodeAsciiHex(bytes) {
      const str = bytesToBinaryString(bytes).replace(/[^0-9A-Fa-f]/g, '');
      const padded = str.length % 2 === 1 ? `${str}0` : str;
      const out = new Uint8Array(padded.length / 2);
      for (let i = 0; i < out.length; i++) {
        out[i] = parseInt(padded.slice(i * 2, i * 2 + 2), 16) || 0;
      }
      return out;
    }

    function decodeAscii85(bytes) {
      const str = bytesToBinaryString(bytes);
      const out = [];
      let group = [];
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (ch === '~' && str[i + 1] === '>') break;
        if (/\s/.test(ch)) continue;
        if (ch === 'z' && group.length === 0) {
          out.push(0, 0, 0, 0);
          continue;
        }
        const code = ch.charCodeAt(0) - 33;
        if (code < 0 || code > 84) continue;
        group.push(code);
        if (group.length === 5) {
          let val = 0;
          for (let j = 0; j < 5; j++) val = val * 85 + group[j];
          out.push((val >>> 24) & 0xff, (val >>> 16) & 0xff, (val >>> 8) & 0xff, val & 0xff);
          group = [];
        }
      }
      if (group.length > 1) {
        const pad = 5 - group.length;
        for (let j = 0; j < pad; j++) group.push(84);
        let val = 0;
        for (let j = 0; j < 5; j++) val = val * 85 + group[j];
        const tmp = [(val >>> 24) & 0xff, (val >>> 16) & 0xff, (val >>> 8) & 0xff, val & 0xff];
        for (let j = 0; j < 4 - pad; j++) out.push(tmp[j]);
      }
      return new Uint8Array(out);
    }

    async function inflateBytes(bytes) {
      if (typeof DecompressionStream === 'undefined') return null;
      // Try standard zlib deflate first (RFC 1950), then raw deflate
      const formats = ['deflate', 'deflate-raw'];
      for (const fmt of formats) {
        try {
          const ds = new DecompressionStream(fmt);
          const writer = ds.writable.getWriter();
          writer.write(bytes).catch(() => {});
          writer.close().catch(() => {});
          const reader = ds.readable.getReader();
          const chunks = [];
          let total = 0;
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            if (value) {
              chunks.push(value);
              total += value.length;
            }
          }
          if (total > 0) {
            const merged = new Uint8Array(total);
            let offset = 0;
            for (const c of chunks) {
              merged.set(c, offset);
              offset += c.length;
            }
            return merged;
          }
        } catch {
          // try next format
        }
      }
      return null;
    }

    function applyPngUnfilter(data, columns) {
      if (!columns || columns < 1) return data;
      const rowSize = columns + 1;
      if (data.length < rowSize) return data;
      const rows = Math.floor(data.length / rowSize);
      const out = new Uint8Array(rows * columns);
      let prevRow = new Uint8Array(columns);
      for (let r = 0; r < rows; r++) {
        const filterType = data[r * rowSize];
        const currRow = new Uint8Array(columns);
        for (let c = 0; c < columns; c++) {
          const raw = data[r * rowSize + 1 + c];
          const a = c > 0 ? currRow[c - 1] : 0;
          const b = prevRow[c];
          const d = c > 0 ? prevRow[c - 1] : 0;
          let val = raw;
          if (filterType === 1) val = (raw + a) & 0xff;
          else if (filterType === 2) val = (raw + b) & 0xff;
          else if (filterType === 3) val = (raw + ((a + b) >> 1)) & 0xff;
          else if (filterType === 4) {
            const p = a + b - d;
            const pa = Math.abs(p - a);
            const pb = Math.abs(p - b);
            const pc = Math.abs(p - d);
            const pr = pa <= pb && pa <= pc ? a : pb <= pc ? b : d;
            val = (raw + pr) & 0xff;
          }
          currRow[c] = val;
        }
        out.set(currRow, r * columns);
        prevRow = currRow;
      }
      return out;
    }

    function parseCMapInto(text, cmap) {
      // Parse beginbfchar ... endbfchar
      const bfCharBlocks = text.matchAll(/beginbfchar([\s\S]*?)endbfchar/g);
      for (const m of bfCharBlocks) {
        const pairs = m[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g);
        for (const p of pairs) {
          const src = p[1].toUpperCase();
          const dst = decodeHexToString(p[2]);
          if (dst) cmap.set(src, dst);
        }
      }
      // Parse beginbfrange ... endbfrange
      const bfRangeBlocks = text.matchAll(/beginbfrange([\s\S]*?)endbfrange/g);
      for (const m of bfRangeBlocks) {
        const body = m[1];
        // Array form: <start> <end> [<dst1> <dst2> ...]
        const arrMatches = body.matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*\[([\s\S]*?)\]/g);
        for (const rm of arrMatches) {
          const start = parseInt(rm[1], 16);
          const end = parseInt(rm[2], 16);
          const width = rm[1].length;
          const items = [...rm[3].matchAll(/<([0-9A-Fa-f]+)>/g)];
          const limit = Math.min(end - start + 1, items.length, 512);
          for (let i = 0; i < limit; i++) {
            const key = (start + i).toString(16).toUpperCase().padStart(width, '0');
            const dst = decodeHexToString(items[i][1]);
            if (dst) cmap.set(key, dst);
          }
        }
        // Scalar form: <start> <end> <dstStart>
        const scalarMatches = body.matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g);
        for (const rm of scalarMatches) {
          const start = parseInt(rm[1], 16);
          const end = parseInt(rm[2], 16);
          const width = rm[1].length;
          const dstBase = parseInt(rm[3], 16);
          if (Number.isNaN(start) || Number.isNaN(end) || Number.isNaN(dstBase)) continue;
          const count = Math.min(end - start + 1, 512);
          for (let i = 0; i < count; i++) {
            const key = (start + i).toString(16).toUpperCase().padStart(width, '0');
            const codePoint = dstBase + i;
            if (codePoint > 0 && codePoint <= 0x10FFFF) {
              try {
                cmap.set(key, String.fromCodePoint(codePoint));
              } catch {}
            }
          }
        }
      }
    }

    function decodePdfHexWithCMap(hexStr, cmap) {
      const clean = hexStr.replace(/\s+/g, '').toUpperCase();
      if (!clean) return '';
      if (cmap && cmap.size > 0) {
        // Try 2-byte (4 hex char) CMap lookup first when length is multiple of 4
        if (clean.length % 4 === 0) {
          let hits = 0;
          let mapped = '';
          const total = clean.length / 4;
          for (let i = 0; i < clean.length; i += 4) {
            const k = clean.slice(i, i + 4);
            if (cmap.has(k)) {
              mapped += cmap.get(k);
              hits++;
            } else {
              const cp = parseInt(k, 16);
              if (cp >= 32 && cp < 127) mapped += String.fromCharCode(cp);
            }
          }
          if (hits >= Math.max(1, Math.floor(total * 0.4))) return mapped;
        }
        // Try 1-byte (2 hex char) CMap lookup
        if (clean.length % 2 === 0) {
          let hits = 0;
          let mapped = '';
          const total = clean.length / 2;
          for (let i = 0; i < clean.length; i += 2) {
            const k = clean.slice(i, i + 2);
            if (cmap.has(k)) {
              mapped += cmap.get(k);
              hits++;
            } else {
              const cp = parseInt(k, 16);
              mapped += WIN_ANSI_EXT[cp] || String.fromCharCode(cp);
            }
          }
          if (hits >= Math.max(1, Math.floor(total * 0.4))) return mapped;
        }
      }
      return decodeHexToString(clean);
    }

    function decodePdfLiteralString(src, startIdx) {
      // src[startIdx] === '('
      const bytes = [];
      let depth = 1;
      let i = startIdx + 1;
      while (i < src.length && depth > 0) {
        const ch = src[i];
        if (ch === '\\') {
          i++;
          if (i >= src.length) break;
          const next = src[i];
          if (next === 'n') bytes.push(10);
          else if (next === 'r') bytes.push(13);
          else if (next === 't') bytes.push(9);
          else if (next === 'b') bytes.push(8);
          else if (next === 'f') bytes.push(12);
          else if (next === '\r') {
            if (src[i + 1] === '\n') i++;
          } else if (next === '\n') {
            // line continuation
          } else if (next >= '0' && next <= '7') {
            let oct = next;
            if (src[i + 1] >= '0' && src[i + 1] <= '7') { oct += src[++i]; }
            if (src[i + 1] >= '0' && src[i + 1] <= '7') { oct += src[++i]; }
            bytes.push(parseInt(oct, 8) & 0xff);
          } else {
            bytes.push(next.charCodeAt(0) & 0xff);
          }
          i++;
        } else if (ch === '(') {
          depth++;
          bytes.push(40);
          i++;
        } else if (ch === ')') {
          depth--;
          if (depth > 0) bytes.push(41);
          i++;
        } else {
          bytes.push(ch.charCodeAt(0) & 0xff);
          i++;
        }
      }
      const arr = new Uint8Array(bytes);
      let text;
      if (arr.length >= 2 && arr[0] === 0xFE && arr[1] === 0xFF) {
        text = decodeUtf16BeBytes(arr, 2);
      } else {
        text = decodeWinAnsiBytes(arr);
      }
      return { text, nextIdx: i };
    }

    function extractTextFromContentStream(streamText, cmap) {
      const blocks = [];
      const btRegex = /\bBT\b([\s\S]*?)\bET\b/g;
      let match;
      while ((match = btRegex.exec(streamText)) !== null) {
        const block = match[1];
        const operands = [];
        let out = '';
        let lastY = null;
        let lastX = null;
        let i = 0;

        while (i < block.length) {
          const ch = block[i];
          if (/\s/.test(ch)) { i++; continue; }
          if (ch === '%') {
            while (i < block.length && block[i] !== '\n' && block[i] !== '\r') i++;
            continue;
          }
          if (ch === '(') {
            const { text, nextIdx } = decodePdfLiteralString(block, i);
            operands.push({ type: 'str', value: text });
            i = nextIdx;
            continue;
          }
          if (ch === '<' && block[i + 1] !== '<') {
            const end = block.indexOf('>', i + 1);
            if (end === -1) break;
            const hex = block.slice(i + 1, end);
            operands.push({ type: 'str', value: decodePdfHexWithCMap(hex, cmap) });
            i = end + 1;
            continue;
          }
          if (ch === '[') {
            const arr = [];
            i++;
            while (i < block.length && block[i] !== ']') {
              const c = block[i];
              if (/\s/.test(c)) { i++; continue; }
              if (c === '(') {
                const { text, nextIdx } = decodePdfLiteralString(block, i);
                arr.push({ type: 'str', value: text });
                i = nextIdx;
              } else if (c === '<' && block[i + 1] !== '<') {
                const end = block.indexOf('>', i + 1);
                if (end === -1) break;
                const hex = block.slice(i + 1, end);
                arr.push({ type: 'str', value: decodePdfHexWithCMap(hex, cmap) });
                i = end + 1;
              } else if (c === '-' || c === '+' || c === '.' || (c >= '0' && c <= '9')) {
                let numStr = '';
                while (i < block.length && /[-+.0-9]/.test(block[i])) numStr += block[i++];
                const n = Number(numStr);
                if (!Number.isNaN(n)) arr.push({ type: 'num', value: n });
              } else {
                i++;
              }
            }
            if (block[i] === ']') i++;
            operands.push({ type: 'arr', value: arr });
            continue;
          }
          if (ch === '/') {
            let name = '/';
            i++;
            while (i < block.length && !/[\s()<>[\]{}/%]/.test(block[i])) name += block[i++];
            operands.push({ type: 'name', value: name });
            continue;
          }
          if (ch === '-' || ch === '+' || ch === '.' || (ch >= '0' && ch <= '9')) {
            let numStr = '';
            while (i < block.length && /[-+.0-9]/.test(block[i])) numStr += block[i++];
            const n = Number(numStr);
            if (!Number.isNaN(n)) operands.push({ type: 'num', value: n });
            continue;
          }
          // Operator token
          let op = '';
          while (i < block.length && !/[\s()<>[\]{}/%]/.test(block[i])) op += block[i++];
          if (!op) { i++; continue; }

          if (op === 'Tj') {
            const last = operands[operands.length - 1];
            if (last?.type === 'str') out += last.value;
            operands.length = 0;
          } else if (op === 'TJ') {
            const last = operands[operands.length - 1];
            if (last?.type === 'arr') {
              for (const item of last.value) {
                if (item.type === 'str') {
                  out += item.value;
                } else if (item.type === 'num' && item.value < -115) {
                  if (out && !/\s$/.test(out)) out += ' ';
                }
              }
            }
            operands.length = 0;
          } else if (op === "'" || op === '"') {
            const last = operands[operands.length - 1];
            if (out && !out.endsWith('\n')) out += '\n';
            if (last?.type === 'str') out += last.value;
            operands.length = 0;
          } else if (op === 'T*') {
            if (out && !out.endsWith('\n')) out += '\n';
            operands.length = 0;
          } else if (op === 'Td' || op === 'TD') {
            const nums = operands.filter((o) => o.type === 'num').map((o) => o.value);
            if (nums.length >= 2) {
              const tx = nums[nums.length - 2];
              const ty = nums[nums.length - 1];
              if (Math.abs(ty) > 2) {
                if (out && !out.endsWith('\n')) out += '\n';
              } else if (tx > 3 && out && !/\s$/.test(out)) {
                out += ' ';
              }
            }
            operands.length = 0;
          } else if (op === 'Tm') {
            const nums = operands.filter((o) => o.type === 'num').map((o) => o.value);
            if (nums.length >= 6) {
              const e = nums[nums.length - 2];
              const f = nums[nums.length - 1];
              if (lastY !== null && Math.abs(f - lastY) > 2.5) {
                if (out && !out.endsWith('\n')) out += '\n';
              } else if (lastX !== null && e - lastX > 5 && out && !/\s$/.test(out)) {
                out += ' ';
              }
              lastX = e;
              lastY = f;
            }
            operands.length = 0;
          } else {
            operands.length = 0;
          }
        }
        if (out.trim()) blocks.push(out.trim());
      }
      return blocks.join('\n');
    }

    async function extractRawTextFromPdfBytes(bytes) {
      const raw = bytesToBinaryString(bytes);
      const streamRegex = /stream(?:\r\n|\n|\r)/g;
      const decodedStreams = [];
      const cmap = new Map();

      // Also check raw PDF text for any uncompressed CMap
      if (raw.includes('beginbfchar') || raw.includes('beginbfrange')) {
        parseCMapInto(raw, cmap);
      }

      let match;
      while ((match = streamRegex.exec(raw)) !== null) {
        const streamStart = match.index + match[0].length;
        const endIdx = raw.indexOf('endstream', streamStart);
        if (endIdx === -1) break;

        const dictLookbackStart = Math.max(0, match.index - 1800);
        const dictChunk = raw.slice(dictLookbackStart, match.index);
        const lastDictOpen = dictChunk.lastIndexOf('<<');
        const dict = lastDictOpen >= 0 ? dictChunk.slice(lastDictOpen) : dictChunk;

        // Skip images & binary font program streams
        const isImage = /\/Subtype\s*\/Image\b/.test(dict);
        const isFontBinary = /\/Subtype\s*\/(?:Type1C|CIDFontType0C|OpenType)\b/.test(dict) ||
          (/\/Length1\b/.test(dict) && !/\/Type\s*\/ObjStm\b/.test(dict));
        if (isImage || isFontBinary) {
          streamRegex.lastIndex = endIdx + 9;
          continue;
        }

        let streamEnd = endIdx;
        if (streamEnd > streamStart && raw[streamEnd - 1] === '\n') streamEnd--;
        if (streamEnd > streamStart && raw[streamEnd - 1] === '\r') streamEnd--;

        let streamBytes = bytes.subarray(streamStart, streamEnd);
        const hasFlate = /\/FlateDecode\b|\/Fl\b/.test(dict);
        const hasAscii85 = /\/ASCII85Decode\b|\/A85\b/.test(dict);
        const hasAsciiHex = /\/ASCIIHexDecode\b|\/AHx\b/.test(dict);
        const isUnsupportedFilter = /\/DCTDecode\b|\/JPXDecode\b|\/JBIG2Decode\b|\/CCITTFaxDecode\b|\/LZWDecode\b/.test(dict);

        if (isUnsupportedFilter) {
          streamRegex.lastIndex = endIdx + 9;
          continue;
        }

        try {
          if (hasAscii85) streamBytes = decodeAscii85(streamBytes);
          if (hasAsciiHex) streamBytes = decodeAsciiHex(streamBytes);
          if (hasFlate) {
            const inflated = await inflateBytes(streamBytes);
            if (!inflated) {
              streamRegex.lastIndex = endIdx + 9;
              continue;
            }
            streamBytes = inflated;
            const predMatch = /\/Predictor\s+(\d+)/.exec(dict);
            if (predMatch && Number(predMatch[1]) >= 10) {
              const colMatch = /\/Columns\s+(\d+)/.exec(dict);
              const cols = colMatch ? Number(colMatch[1]) : 1;
              streamBytes = applyPngUnfilter(streamBytes, cols);
            }
          }
          const text = bytesToBinaryString(streamBytes);
          if (text.includes('beginbfchar') || text.includes('beginbfrange')) {
            parseCMapInto(text, cmap);
          }
          if (text.includes('BT') && (text.includes('Tj') || text.includes('TJ') || text.includes("'") || text.includes('"'))) {
            decodedStreams.push(text);
          }
        } catch {
          // Ignore malformed/encrypted stream
        }
        streamRegex.lastIndex = endIdx + 9;
      }

      const extractedPages = [];
      for (const sText of decodedStreams) {
        const pageText = extractTextFromContentStream(sText, cmap);
        if (pageText.trim()) extractedPages.push(pageText.trim());
      }
      return extractedPages.join('\n\n');
    }

    function parseQuestionsFromText(rawText) {
      if (!rawText || typeof rawText !== 'string') return [];

      // Normalize line breaks, soft hyphens, smart punctuation spacing, and hyphenated word wraps
      let text = rawText
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n')
        .replace(/\u00AD/g, '')
        .replace(/([A-Za-z])-\n([a-z])/g, '$1$2')
        .replace(/[\u00A0\t]+/g, ' ');

      const rawLines = text.split('\n').map((l) => l.replace(/\s+/g, ' ').trim());

      // Remove empty noise and standalone page numbers / footers
      const cleanedLines = [];
      for (const line of rawLines) {
        if (!line) {
          cleanedLines.push('');
          continue;
        }
        if (/^(?:page\s*)?\d+(?:\s*(?:of|\/)\s*\d+)?$/i.test(line)) continue;
        if (/^[-–—_\s•·*]{2,}$/.test(line)) continue;
        cleanedLines.push(line);
      }

      const itemStartRe = /^(?:(?:Q|Question|#)\s*\d+[\.\)\:\-\s]\s*|\d{1,4}\s*[\.\)\:\-]\s+|[•●◦▪▫▸►‣⁃\-\*–—]\s+)/i;

      // Group wrapped lines into candidate items
      const grouped = [];
      let current = '';
      for (const line of cleanedLines) {
        if (!line) {
          if (current.trim()) {
            grouped.push(current.trim());
            current = '';
          }
          continue;
        }

        const startsNewItem = itemStartRe.test(line);
        if (startsNewItem) {
          if (current.trim()) grouped.push(current.trim());
          current = line;
        } else if (!current) {
          current = line;
        } else {
          // Decide whether this line continues the previous line or starts a new prompt
          const prevEndsComplete = /[?]$/.test(current);
          const prevEndsSentence = /[.!]$/.test(current);
          const currStartsLower = /^[a-z,;:'"”’)\]]/.test(line);
          const currHasQuestion = line.includes('?');
          const prevHasQuestion = current.includes('?');

          if (prevEndsComplete) {
            grouped.push(current.trim());
            current = line;
          } else if (currStartsLower || (!prevEndsSentence && !prevHasQuestion)) {
            current = `${current} ${line}`;
          } else if (prevEndsSentence && !currHasQuestion && current.length < 40) {
            grouped.push(current.trim());
            current = line;
          } else {
            grouped.push(current.trim());
            current = line;
          }
        }
      }
      if (current.trim()) grouped.push(current.trim());

      // Split any line that contains multiple distinct questions (e.g. "1. Q one? 2. Q two?")
      const splitItems = [];
      for (const block of grouped) {
        const parts = block.split(/(?<=\?)\s+(?=(?:(?:Q|Question|#)?\s*\d+[\.\)\:\-]|\b[A-Z]))/);
        for (const p of parts) {
          const trimmed = p.trim();
          if (trimmed) splitItems.push(trimmed);
        }
      }

      // Clean numbering/bullets and filter
      const candidates = [];
      let questionMarkCount = 0;
      let numberedOrBulletedCount = 0;

      for (const rawItem of splitItems) {
        const wasMarker = itemStartRe.test(rawItem);
        const cleaned = rawItem
          .replace(/^(?:(?:Q|Question)\s*\d+\s*[\.\)\:\-]\s*|#?\d{1,4}\s*[\.\)\:\-]\s+|[•●◦▪▫▸►‣⁃\-\*–—]\s+)/i, '')
          .replace(/\s+/g, ' ')
          .trim();

        if (cleaned.length < 8) continue;
        if (/^https?:\/\//i.test(cleaned) || /^www\./i.test(cleaned)) continue;
        if (/^copyright\b|^all rights reserved/i.test(cleaned)) continue;

        const hasQ = cleaned.endsWith('?');
        if (hasQ) questionMarkCount++;
        if (wasMarker) numberedOrBulletedCount++;
        candidates.push({ text: cleaned, hasQ, wasMarker });
      }

      // If the document is overwhelmingly '?' questions (e.g. >= 5 questions & >= 70% end with '?'),
      // drop short non-marked section headers like "Deep Questions" or "Part 2: Romance"
      const filterHeaders = questionMarkCount >= 5 && questionMarkCount / Math.max(1, candidates.length) >= 0.65;
      const seen = new Set();
      const finalQuestions = [];

      for (const item of candidates) {
        if (filterHeaders && !item.hasQ && !item.wasMarker && item.text.length < 55) continue;
        const normKey = item.text.toLowerCase();
        if (seen.has(normKey)) continue;
        seen.add(normKey);
        finalQuestions.push(item.text);
      }

      return finalQuestions;
    }

    function decodeXmlEntities(str) {
      return String(str || '')
        .replace(/&#x([0-9A-Fa-f]+);/g, (_, hex) => {
          try { return String.fromCodePoint(parseInt(hex, 16)); } catch { return ''; }
        })
        .replace(/&#(\d+);/g, (_, dec) => {
          try { return String.fromCodePoint(parseInt(dec, 10)); } catch { return ''; }
        })
        .replace(/&nbsp;/gi, ' ')
        .replace(/&quot;/gi, '"')
        .replace(/&apos;|&#39;/gi, "'")
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&amp;/gi, '&');
    }

    function decodeTextBytes(bytes) {
      if (!bytes || bytes.length === 0) return '';
      if (bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE) {
        return new TextDecoder('utf-16le', { fatal: false }).decode(bytes.subarray(2));
      }
      if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) {
        return decodeUtf16BeBytes(bytes, 2);
      }
      if (bytes.length >= 3 && bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF) {
        return new TextDecoder('utf-8', { fatal: false }).decode(bytes.subarray(3));
      }
      return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    }

    async function inflateRawBytes(bytes) {
      if (typeof DecompressionStream === 'undefined') return null;
      for (const fmt of ['deflate-raw', 'deflate']) {
        try {
          const ds = new DecompressionStream(fmt);
          const writer = ds.writable.getWriter();
          writer.write(bytes).catch(() => {});
          writer.close().catch(() => {});
          const reader = ds.readable.getReader();
          const chunks = [];
          let total = 0;
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            if (value) {
              chunks.push(value);
              total += value.length;
            }
          }
          if (total > 0) {
            const merged = new Uint8Array(total);
            let offset = 0;
            for (const c of chunks) {
              merged.set(c, offset);
              offset += c.length;
            }
            return merged;
          }
        } catch {
          // try next format
        }
      }
      return null;
    }

    function extractTextFromWordXml(xml) {
      if (!xml) return '';
      const lines = [];
      const paraMatches = xml.matchAll(/<w:p\b[^>]*>([\s\S]*?)<\/w:p>/gi);
      for (const pm of paraMatches) {
        const inner = pm[1]
          .replace(/<w:(?:br|cr)\b[^>]*\/>/gi, '\n')
          .replace(/<w:tab\b[^>]*\/>/gi, ' ');
        const textParts = [];
        const tokenRe = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>|\n/gi;
        let tm;
        while ((tm = tokenRe.exec(inner)) !== null) {
          if (tm[0] === '\n') textParts.push('\n');
          else textParts.push(decodeXmlEntities(tm[1]));
        }
        const joined = textParts.join('');
        if (joined.trim()) {
          for (const sub of joined.split('\n')) {
            if (sub.trim()) lines.push(sub.trim());
          }
        }
      }
      if (lines.length > 0) return lines.join('\n');
      // Fallback for non-standard WordprocessingML
      return decodeXmlEntities(
        xml
          .replace(/<w:(?:br|cr|p)\b[^>]*\/?>/gi, '\n')
          .replace(/<[^>]+>/g, ' ')
      );
    }

    async function extractRawTextFromDocxBytes(bytes) {
      if (!bytes || bytes.length < 22) return '';
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

      // Locate ZIP End of Central Directory (0x06054b50)
      const minEocd = Math.max(0, bytes.length - 65557);
      let eocdPos = -1;
      for (let i = bytes.length - 22; i >= minEocd; i--) {
        if (dv.getUint32(i, true) === 0x06054b50) {
          eocdPos = i;
          break;
        }
      }

      const entries = [];
      if (eocdPos !== -1) {
        const cdCount = dv.getUint16(eocdPos + 10, true);
        const cdOffset = dv.getUint32(eocdPos + 16, true);
        let pos = cdOffset;
        for (let idx = 0; idx < cdCount && pos + 46 <= bytes.length; idx++) {
          if (dv.getUint32(pos, true) !== 0x02014b50) break;
          const method = dv.getUint16(pos + 10, true);
          const compSize = dv.getUint32(pos + 20, true);
          const nameLen = dv.getUint16(pos + 28, true);
          const extraLen = dv.getUint16(pos + 30, true);
          const commentLen = dv.getUint16(pos + 32, true);
          const localOffset = dv.getUint32(pos + 42, true);
          const name = new TextDecoder('utf-8', { fatal: false }).decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
          entries.push({ name, method, compSize, localOffset });
          pos += 46 + nameLen + extraLen + commentLen;
        }
      } else {
        // Fallback: walk Local File Headers directly
        let pos = 0;
        while (pos + 30 <= bytes.length && dv.getUint32(pos, true) === 0x04034b50) {
          const method = dv.getUint16(pos + 8, true);
          const compSize = dv.getUint32(pos + 18, true);
          const nameLen = dv.getUint16(pos + 26, true);
          const extraLen = dv.getUint16(pos + 28, true);
          const name = new TextDecoder('utf-8', { fatal: false }).decode(bytes.subarray(pos + 30, pos + 30 + nameLen));
          entries.push({ name, method, compSize, localOffset: pos });
          if (compSize === 0) break;
          pos += 30 + nameLen + extraLen + compSize;
        }
      }

      const targetEntries = entries.filter((e) => /^word\/document\d*\.xml$/i.test(e.name));
      const extractedParts = [];
      for (const entry of targetEntries) {
        const lh = entry.localOffset;
        if (lh + 30 > bytes.length || dv.getUint32(lh, true) !== 0x04034b50) continue;
        const lNameLen = dv.getUint16(lh + 26, true);
        const lExtraLen = dv.getUint16(lh + 28, true);
        const dataStart = lh + 30 + lNameLen + lExtraLen;
        const dataEnd = Math.min(bytes.length, dataStart + entry.compSize);
        if (dataEnd <= dataStart) continue;
        const compSlice = bytes.subarray(dataStart, dataEnd);
        let xmlBytes = null;
        if (entry.method === 0) {
          xmlBytes = compSlice;
        } else if (entry.method === 8) {
          xmlBytes = await inflateRawBytes(compSlice);
        }
        if (xmlBytes) {
          const xmlStr = new TextDecoder('utf-8', { fatal: false }).decode(xmlBytes);
          const text = extractTextFromWordXml(xmlStr);
          if (text.trim()) extractedParts.push(text.trim());
        }
      }
      return extractedParts.join('\n\n');
    }

    function extractTextFromRtf(rtf) {
      if (!rtf) return '';
      const skipGroups = new Set([
        'fonttbl', 'colortbl', 'stylesheet', 'info', 'pict', 'object', 'header', 'footer',
        'headerl', 'headerr', 'headerf', 'footerl', 'footerr', 'footerf', 'themedata',
        'colorschememapping', 'latentstyles', 'datastore', 'xmlnstbl', 'listtable', 'listoverridetable',
      ]);
      const stack = [];
      let skipDepth = 0;
      let ucCount = 1;
      let out = '';
      let i = 0;

      while (i < rtf.length) {
        const ch = rtf[i];
        if (ch === '{') {
          stack.push({ ucCount, skip: skipDepth > 0 });
          if (skipDepth > 0) skipDepth++;
          i++;
          // Check destination marker \* or known metadata group
          if (rtf[i] === '\\' && rtf[i + 1] === '*') {
            if (skipDepth === 0) skipDepth = 1;
            i += 2;
          }
          continue;
        }
        if (ch === '}') {
          const prev = stack.pop();
          if (prev) ucCount = prev.ucCount;
          if (skipDepth > 0) skipDepth--;
          i++;
          continue;
        }
        if (ch === '\r' || ch === '\n') {
          i++;
          continue;
        }
        if (ch === '\\') {
          i++;
          if (i >= rtf.length) break;
          const next = rtf[i];
          if (next === '\\' || next === '{' || next === '}') {
            if (skipDepth === 0) out += next;
            i++;
            continue;
          }
          if (next === '~') {
            if (skipDepth === 0) out += ' ';
            i++;
            continue;
          }
          if (next === '-' || next === '_') {
            if (skipDepth === 0 && next === '_') out += '-';
            i++;
            continue;
          }
          if (next === "'") {
            const hex = rtf.slice(i + 1, i + 3);
            if (/^[0-9A-Fa-f]{2}$/.test(hex)) {
              if (skipDepth === 0) {
                const b = parseInt(hex, 16);
                out += WIN_ANSI_EXT[b] || String.fromCharCode(b);
              }
              i += 3;
              continue;
            }
          }
          // Control word
          let word = '';
          while (i < rtf.length && /[A-Za-z]/.test(rtf[i])) word += rtf[i++];
          let param = '';
          if (rtf[i] === '-' || (rtf[i] >= '0' && rtf[i] <= '9')) {
            if (rtf[i] === '-') param += rtf[i++];
            while (i < rtf.length && rtf[i] >= '0' && rtf[i] <= '9') param += rtf[i++];
          }
          if (rtf[i] === ' ') i++;

          if (skipGroups.has(word) && skipDepth === 0) {
            skipDepth = 1;
            continue;
          }
          if (word === 'uc' && param !== '') {
            ucCount = Math.max(0, parseInt(param, 10) || 1);
            continue;
          }
          if (skipDepth > 0) continue;

          if (word === 'par' || word === 'line') out += '\n';
          else if (word === 'tab') out += ' ';
          else if (word === 'lquote') out += '\u2018';
          else if (word === 'rquote') out += '\u2019';
          else if (word === 'ldblquote') out += '\u201C';
          else if (word === 'rdblquote') out += '\u201D';
          else if (word === 'bullet') out += '\u2022 ';
          else if (word === 'endash') out += '\u2013';
          else if (word === 'emdash') out += '\u2014';
          else if (word === 'u' && param !== '') {
            let code = parseInt(param, 10);
            if (code < 0) code += 65536;
            if (code > 0) out += String.fromCharCode(code);
            // Skip ucCount replacement chars
            let skipped = 0;
            while (skipped < ucCount && i < rtf.length) {
              if (rtf[i] === '\\' && rtf[i + 1] === "'") { i += 4; skipped++; }
              else if (rtf[i] !== '{' && rtf[i] !== '}') { i++; skipped++; }
              else break;
            }
          }
          continue;
        }
        if (skipDepth === 0) out += ch;
        i++;
      }
      return out;
    }

    function extractTextFromHtmlDoc(html) {
      if (!html) return '';
      if (/<w:p\b/i.test(html) && /<w:t\b/i.test(html)) {
        return extractTextFromWordXml(html);
      }
      return decodeXmlEntities(
        html
          .replace(/<style\b[\s\S]*?<\/style>/gi, '')
          .replace(/<script\b[\s\S]*?<\/script>/gi, '')
          .replace(/<head\b[\s\S]*?<\/head>/gi, '')
          .replace(/<(?:br|\/p|\/div|\/li|\/tr|\/h[1-6])\b[^>]*\/?>/gi, '\n')
          .replace(/<[^>]+>/g, ' ')
      );
    }

    function cleanWordBinaryText(raw) {
      if (!raw) return '';
      // Remove Word field codes: \x13 ... \x14 (keep visible text between \x14 and \x15)
      let out = '';
      let fieldDepth = 0;
      let inFieldInstruction = false;
      for (let i = 0; i < raw.length; i++) {
        const c = raw.charCodeAt(i);
        if (c === 0x13) {
          fieldDepth++;
          inFieldInstruction = true;
          continue;
        }
        if (c === 0x14) {
          inFieldInstruction = false;
          continue;
        }
        if (c === 0x15) {
          if (fieldDepth > 0) fieldDepth--;
          inFieldInstruction = false;
          continue;
        }
        if (inFieldInstruction) continue;
        if (c === 0x0D || c === 0x0B || c === 0x0C || c === 0x07) {
          out += '\n';
        } else if (c === 0x09) {
          out += ' ';
        } else if (c === 0x0A || c >= 0x20) {
          out += raw[i];
        }
      }
      return out;
    }

    function extractOle2DocText(bytes) {
      if (!bytes || bytes.length < 512) return '';
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      const sectorShift = dv.getUint16(30, true);
      const miniSectorShift = dv.getUint16(32, true);
      if (sectorShift < 7 || sectorShift > 16) return '';
      const sectorSize = 1 << sectorShift;
      const miniSectorSize = 1 << (miniSectorShift || 6);
      const firstDirSector = dv.getUint32(48, true);
      const miniStreamCutoff = dv.getUint32(56, true) || 4096;
      const firstMiniFatSector = dv.getUint32(60, true);
      const firstDifatSector = dv.getUint32(68, true);
      const numDifatSectors = dv.getUint32(72, true);

      const END_OF_CHAIN = 0xFFFFFFFE;
      const FREE_SECT = 0xFFFFFFFF;
      const maxSectors = Math.floor((bytes.length - 512) / sectorSize) + 2;

      function sectorOffset(secId) {
        return 512 + secId * sectorSize;
      }

      // Collect FAT sector IDs from header DIFAT (109 entries) + extra DIFAT sectors
      const fatSectorIds = [];
      for (let i = 0; i < 109; i++) {
        const sid = dv.getUint32(76 + i * 4, true);
        if (sid < 0xFFFFFFFC) fatSectorIds.push(sid);
      }
      let difatSec = firstDifatSector;
      let difatGuard = 0;
      while (difatSec < 0xFFFFFFFC && difatGuard < numDifatSectors && difatGuard < 128) {
        const off = sectorOffset(difatSec);
        if (off + sectorSize > bytes.length) break;
        const perSec = sectorSize / 4 - 1;
        for (let i = 0; i < perSec; i++) {
          const sid = dv.getUint32(off + i * 4, true);
          if (sid < 0xFFFFFFFC) fatSectorIds.push(sid);
        }
        difatSec = dv.getUint32(off + perSec * 4, true);
        difatGuard++;
      }

      // Build FAT table
      const entriesPerSector = sectorSize / 4;
      const fat = new Uint32Array(fatSectorIds.length * entriesPerSector);
      for (let i = 0; i < fatSectorIds.length; i++) {
        const off = sectorOffset(fatSectorIds[i]);
        if (off + sectorSize > bytes.length) continue;
        for (let j = 0; j < entriesPerSector; j++) {
          fat[i * entriesPerSector + j] = dv.getUint32(off + j * 4, true);
        }
      }

      function readFatChain(startSec, expectedSize = Infinity) {
        const chunks = [];
        let total = 0;
        let sec = startSec;
        const visited = new Set();
        while (sec < 0xFFFFFFFC && !visited.has(sec) && visited.size < maxSectors && total < expectedSize) {
          visited.add(sec);
          const off = sectorOffset(sec);
          if (off >= bytes.length) break;
          const sliceLen = Math.min(sectorSize, bytes.length - off, expectedSize - total);
          chunks.push(bytes.subarray(off, off + sliceLen));
          total += sliceLen;
          sec = sec < fat.length ? fat[sec] : END_OF_CHAIN;
        }
        const out = new Uint8Array(total);
        let pos = 0;
        for (const c of chunks) {
          out.set(c, pos);
          pos += c.length;
        }
        return out;
      }

      // Parse Directory entries
      const dirBytes = readFatChain(firstDirSector);
      const dirView = new DataView(dirBytes.buffer, dirBytes.byteOffset, dirBytes.byteLength);
      const dirEntries = [];
      for (let off = 0; off + 128 <= dirBytes.length; off += 128) {
        const objType = dirBytes[off + 66];
        if (objType === 0) continue;
        const nameLen = Math.min(64, dirView.getUint16(off + 64, true));
        let name = '';
        for (let k = 0; k + 1 < nameLen; k += 2) {
          const ch = dirView.getUint16(off + k, true);
          if (ch !== 0) name += String.fromCharCode(ch);
        }
        const startSec = dirView.getUint32(off + 116, true);
        const size = dirView.getUint32(off + 120, true);
        dirEntries.push({ name, objType, startSec, size });
      }

      const rootEntry = dirEntries.find((e) => e.objType === 5);
      const miniStream = rootEntry && rootEntry.startSec < 0xFFFFFFFC
        ? readFatChain(rootEntry.startSec, rootEntry.size)
        : new Uint8Array(0);
      const miniFatBytes = firstMiniFatSector < 0xFFFFFFFC && firstMiniFatSector !== FREE_SECT
        ? readFatChain(firstMiniFatSector)
        : new Uint8Array(0);
      const miniFatView = new DataView(miniFatBytes.buffer, miniFatBytes.byteOffset, miniFatBytes.byteLength);
      const miniFatCount = Math.floor(miniFatBytes.length / 4);

      function readEntryStream(entry) {
        if (!entry || entry.size === 0) return new Uint8Array(0);
        if (entry.size < miniStreamCutoff && miniStream.length > 0 && miniFatCount > 0) {
          const chunks = [];
          let total = 0;
          let sec = entry.startSec;
          const visited = new Set();
          while (sec < 0xFFFFFFFC && !visited.has(sec) && visited.size < 65536 && total < entry.size) {
            visited.add(sec);
            const off = sec * miniSectorSize;
            if (off >= miniStream.length) break;
            const len = Math.min(miniSectorSize, miniStream.length - off, entry.size - total);
            chunks.push(miniStream.subarray(off, off + len));
            total += len;
            sec = sec < miniFatCount ? miniFatView.getUint32(sec * 4, true) : END_OF_CHAIN;
          }
          const out = new Uint8Array(total);
          let pos = 0;
          for (const c of chunks) {
            out.set(c, pos);
            pos += c.length;
          }
          return out;
        }
        return readFatChain(entry.startSec, entry.size);
      }

      const wdEntry = dirEntries.find((e) => e.name === 'WordDocument');
      if (!wdEntry) return '';
      const wdBytes = readEntryStream(wdEntry);
      if (wdBytes.length < 0x01AA) return '';
      const wdView = new DataView(wdBytes.buffer, wdBytes.byteOffset, wdBytes.byteLength);

      const flags = wdView.getUint16(0x000A, true);
      const isEncrypted = (flags & 0x0100) !== 0;
      if (isEncrypted) return '';

      const tableName = (flags & 0x0200) !== 0 ? '1Table' : '0Table';
      const tblEntry = dirEntries.find((e) => e.name === tableName) || dirEntries.find((e) => e.name === '1Table' || e.name === '0Table');

      if (tblEntry) {
        const tblBytes = readEntryStream(tblEntry);
        const fcClx = wdView.getUint32(0x01A2, true);
        const lcbClx = wdView.getUint32(0x01A6, true);

        if (lcbClx > 0 && fcClx + lcbClx <= tblBytes.length) {
          const tblView = new DataView(tblBytes.buffer, tblBytes.byteOffset, tblBytes.byteLength);
          let pos = fcClx;
          const clxEnd = fcClx + lcbClx;
          // Skip Grpprl (clxt === 1) records until Pcdt (clxt === 2)
          while (pos < clxEnd && tblBytes[pos] === 1) {
            if (pos + 3 > clxEnd) break;
            const cbGrpprl = tblView.getUint16(pos + 1, true);
            pos += 3 + cbGrpprl;
          }
          if (pos + 5 <= clxEnd && tblBytes[pos] === 2) {
            const lcbPcdt = tblView.getUint32(pos + 1, true);
            const pcdStart = pos + 5;
            if (lcbPcdt >= 16 && pcdStart + lcbPcdt <= clxEnd) {
              const pieceCount = Math.floor((lcbPcdt - 4) / 12);
              const cpArrayOffset = pcdStart;
              const pcdArrayOffset = pcdStart + (pieceCount + 1) * 4;
              let textOut = '';

              for (let i = 0; i < pieceCount; i++) {
                const cpStart = tblView.getUint32(cpArrayOffset + i * 4, true);
                const cpEnd = tblView.getUint32(cpArrayOffset + (i + 1) * 4, true);
                const charCount = cpEnd - cpStart;
                if (charCount <= 0 || charCount > 500000) continue;
                const fcRaw = tblView.getUint32(pcdArrayOffset + i * 8 + 2, true);
                const isCompressed = (fcRaw & 0x40000000) !== 0;
                if (isCompressed) {
                  const byteOff = (fcRaw & 0x3FFFFFFF) >>> 1;
                  if (byteOff < wdBytes.length) {
                    const slice = wdBytes.subarray(byteOff, Math.min(wdBytes.length, byteOff + charCount));
                    textOut += decodeWinAnsiBytes(slice);
                  }
                } else {
                  const byteOff = fcRaw & 0x3FFFFFFF;
                  if (byteOff < wdBytes.length) {
                    const slice = wdBytes.subarray(byteOff, Math.min(wdBytes.length, byteOff + charCount * 2));
                    textOut += new TextDecoder('utf-16le', { fatal: false }).decode(slice);
                  }
                }
              }

              const cleaned = cleanWordBinaryText(textOut).trim();
              if (cleaned.length > 0) return cleaned;
            }
          }
        }
      }

      // Fallback for older Word 6.0/95 or non-standard .doc: scan printable runs in WordDocument
      const fcMin = wdView.getUint32(0x0018, true);
      const fcMac = wdView.getUint32(0x001C, true);
      if (fcMin > 0 && fcMac > fcMin && fcMac <= wdBytes.length) {
        const bodySlice = wdBytes.subarray(fcMin, fcMac);
        const asAnsi = cleanWordBinaryText(decodeWinAnsiBytes(bodySlice));
        if (asAnsi.trim().length > 10) return asAnsi;
      }
      return '';
    }

    async function extractFromFile(file) {
      const name = String(file?.name || 'questions.txt');
      const lower = name.toLowerCase();
      const buffer = await file.arrayBuffer();
      const bytes = new Uint8Array(buffer);

      const isPdfMagic = bytes.length >= 5 && bytesToBinaryString(bytes.subarray(0, 16)).includes('%PDF-');
      const isZipMagic = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4B && (bytes[2] === 0x03 || bytes[2] === 0x05 || bytes[2] === 0x07);
      const isOle2Magic = bytes.length >= 8 &&
        bytes[0] === 0xD0 && bytes[1] === 0xCF && bytes[2] === 0x11 && bytes[3] === 0xE0 &&
        bytes[4] === 0xA1 && bytes[5] === 0xB1 && bytes[6] === 0x1A && bytes[7] === 0xE1;

      const isPdf = isPdfMagic || file.type === 'application/pdf' || lower.endsWith('.pdf');
      const isDocx = lower.endsWith('.docx') ||
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
        (isZipMagic && (lower.endsWith('.doc') || lower.endsWith('.docx')));
      const isDoc = !isDocx && (lower.endsWith('.doc') || file.type === 'application/msword' || isOle2Magic);

      if (isDocx && isZipMagic) {
        const rawText = await extractRawTextFromDocxBytes(bytes);
        const questions = parseQuestionsFromText(rawText);
        return { rawText, questions, fileType: 'docx', isPdf: false, fileName: name };
      }

      if (isDoc) {
        let rawText = '';
        if (isOle2Magic) {
          rawText = extractOle2DocText(bytes);
        } else {
          const decoded = decodeTextBytes(bytes);
          const trimmedStart = decoded.trimStart();
          if (trimmedStart.startsWith('{\\rtf')) {
            rawText = extractTextFromRtf(decoded);
          } else if (/^<(?:!doctype|html|\?xml|w:worddocument)/i.test(trimmedStart)) {
            rawText = extractTextFromHtmlDoc(decoded);
          } else {
            rawText = decoded;
          }
        }
        const questions = parseQuestionsFromText(rawText);
        return { rawText, questions, fileType: 'doc', isPdf: false, fileName: name };
      }

      if (isPdf && isPdfMagic) {
        const rawText = await extractRawTextFromPdfBytes(bytes);
        const questions = parseQuestionsFromText(rawText);
        return { rawText, questions, fileType: 'pdf', isPdf: true, fileName: name };
      }

      // Plain text (.txt, .csv, .md, or fallback)
      const text = decodeTextBytes(bytes);
      const questions = parseQuestionsFromText(text);
      return { rawText: text, questions, fileType: 'txt', isPdf: false, fileName: name };
    }

    return {
      extractFromFile,
      parseQuestionsFromText,
      extractRawTextFromPdfBytes,
      extractRawTextFromDocxBytes,
      extractOle2DocText,
      extractTextFromRtf,
    };
  })();

  function getQaPairMembers(pairKey) {
    const pair = getAccessiblePartnerPairs().find((p) => p.pairKey === pairKey);
    return pair ? pair.members : null;
  }

  function getActiveQaPool(space) {
    const qa = normalizeDailyQaSchema(space);
    const custom = qa.questionBank.map((q) => ({
      id: q.id,
      text: q.text,
      category: q.category || 'Custom',
      sourceName: q.sourceName || 'Custom Question',
    }));
    const builtIn = PARTNER_QA_DEFAULT_QUESTIONS.map((q) => ({
      id: q.id,
      text: q.text,
      category: q.category || 'Connection',
      sourceName: 'Built-in Prompt',
    }));
    if (custom.length === 0) return builtIn;
    return qa.includeBuiltIn ? [...custom, ...builtIn] : custom;
  }

  function pickRandomQaQuestion(space, excludeIds = [], preferCustomOnly = false) {
    const qa = normalizeDailyQaSchema(space);
    let pool = preferCustomOnly && qa.questionBank.length > 0
      ? qa.questionBank.map((q) => ({
          id: q.id,
          text: q.text,
          category: q.category || 'Custom',
          sourceName: q.sourceName || 'Uploaded PDF',
        }))
      : getActiveQaPool(space);

    if (pool.length === 0) {
      pool = PARTNER_QA_DEFAULT_QUESTIONS.map((q) => ({
        id: q.id,
        text: q.text,
        category: q.category || 'Connection',
        sourceName: 'Built-in Prompt',
      }));
    }

    const excl = new Set(excludeIds.filter(Boolean));
    const used = new Set(qa.usedQuestionIds || []);
    let candidates = pool.filter((q) => !used.has(q.id) && !excl.has(q.id));

    if (candidates.length === 0) {
      // Exhausted pool — reset used tracker and pick any non-excluded question
      qa.usedQuestionIds = [];
      candidates = pool.filter((q) => !excl.has(q.id));
    }
    if (candidates.length === 0) {
      candidates = pool;
    }

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    if (picked?.id && !qa.usedQuestionIds.includes(picked.id)) {
      qa.usedQuestionIds.push(picked.id);
      if (qa.usedQuestionIds.length > Math.max(pool.length * 2, 200)) {
        qa.usedQuestionIds = qa.usedQuestionIds.slice(-pool.length);
      }
    }
    return picked ? { ...picked } : null;
  }

  function ensureTodayQaEntry(pairKey, mA, mB) {
    const space = ensurePartnerSpace(pairKey);
    const qa = normalizeDailyQaSchema(space);
    const today = localTodayIso();
    let mutated = false;

    if (!qa.days[today] || typeof qa.days[today] !== 'object') {
      const mode = qa.questionMode === 'individual' ? 'individual' : 'shared';
      if (mode === 'individual') {
        const qA = pickRandomQaQuestion(space, []);
        const qB = pickRandomQaQuestion(space, qA ? [qA.id] : []);
        qa.days[today] = {
          date: today,
          mode,
          sharedQuestion: null,
          questionsByMember: {
            [mA.id]: qA,
            [mB.id]: qB,
          },
          answers: {},
        };
      } else {
        const sharedQ = pickRandomQaQuestion(space, []);
        qa.days[today] = {
          date: today,
          mode,
          sharedQuestion: sharedQ,
          questionsByMember: {
            [mA.id]: sharedQ,
            [mB.id]: sharedQ,
          },
          answers: {},
        };
      }
      mutated = true;
    }

    const day = qa.days[today];
    if (!day.questionsByMember || typeof day.questionsByMember !== 'object') day.questionsByMember = {};
    if (!day.answers || typeof day.answers !== 'object') day.answers = {};

    if (!day.questionsByMember[mA.id]) {
      day.questionsByMember[mA.id] = day.sharedQuestion || pickRandomQaQuestion(space, []);
      mutated = true;
    }
    if (!day.questionsByMember[mB.id]) {
      day.questionsByMember[mB.id] = day.sharedQuestion || pickRandomQaQuestion(space, [day.questionsByMember[mA.id]?.id]);
      mutated = true;
    }

    if (mutated) {
      queueMicrotask(() => persistState());
    }
    return day;
  }

  function rerollTodayQa(pairKey, targetMemberId = null, preferCustomOnly = false) {
    if (!canAccessPairKey(pairKey)) return false;
    const members = getQaPairMembers(pairKey);
    if (!members) return false;
    const [mA, mB] = members;
    const space = ensurePartnerSpace(pairKey);
    const qa = normalizeDailyQaSchema(space);
    const today = localTodayIso();
    const day = ensureTodayQaEntry(pairKey, mA, mB);

    const aAnswered = Boolean(day.answers[mA.id]?.answer);
    const bAnswered = Boolean(day.answers[mB.id]?.answer);

    // If neither partner has answered yet, draw a brand new prompt according to current mode
    if (!aAnswered && !bAnswered) {
      const prevIds = [day.sharedQuestion?.id, day.questionsByMember[mA.id]?.id, day.questionsByMember[mB.id]?.id];
      if (qa.questionMode === 'individual') {
        const qA = pickRandomQaQuestion(space, prevIds, preferCustomOnly);
        const qB = pickRandomQaQuestion(space, [...prevIds, qA?.id], preferCustomOnly);
        day.mode = 'individual';
        day.sharedQuestion = null;
        day.questionsByMember[mA.id] = qA;
        day.questionsByMember[mB.id] = qB;
      } else {
        const qShared = pickRandomQaQuestion(space, prevIds, preferCustomOnly);
        day.mode = 'shared';
        day.sharedQuestion = qShared;
        day.questionsByMember[mA.id] = qShared;
        day.questionsByMember[mB.id] = qShared;
      }
      persistState();
      return true;
    }

    // If only one partner is unanswered, reroll only that unanswered partner's prompt so we never overwrite a submitted Q&A
    const activeTarget = targetMemberId && !day.answers[targetMemberId]?.answer
      ? targetMemberId
      : (!aAnswered ? mA.id : (!bAnswered ? mB.id : null));

    if (!activeTarget) {
      showToast('Both partners already answered today’s Q&A — a fresh random question arrives tomorrow!');
      return false;
    }

    const excludeIds = [day.questionsByMember[activeTarget]?.id, day.sharedQuestion?.id];
    const nextQ = pickRandomQaQuestion(space, excludeIds, preferCustomOnly);
    day.questionsByMember[activeTarget] = nextQ;
    persistState();
    return true;
  }

  function submitPartnerQaAnswer(pairKey, memberId, answerText) {
    if (!canAccessPairKey(pairKey)) return false;
    const members = getQaPairMembers(pairKey);
    if (!members) return false;
    const [mA, mB] = members;
    if (memberId !== mA.id && memberId !== mB.id) return false;
    if (!isAdmin() && currentMemberId() !== memberId) {
      showToast('You can only submit answers for your own partner profile');
      return false;
    }

    const clean = String(answerText || '').trim();
    if (!clean) {
      showToast('Please write an answer before submitting');
      return false;
    }

    const day = ensureTodayQaEntry(pairKey, mA, mB);
    const today = day.date;
    const existing = day.answers[memberId];
    const q = existing
      ? {
          id: existing.questionId,
          text: existing.questionText,
          category: existing.questionCategory,
          sourceName: existing.questionSource,
        }
      : (day.questionsByMember[memberId] || day.sharedQuestion);

    const nowIso = new Date().toISOString();
    day.answers[memberId] = {
      questionId: q?.id || uid('qaq'),
      questionText: q?.text || 'Daily Partner Question',
      questionCategory: q?.category || 'Connection',
      questionSource: q?.sourceName || 'Built-in Prompt',
      answer: clean,
      submittedAt: existing?.submittedAt || nowIso,
      updatedAt: nowIso,
    };

    const draftKey = `${pairKey}|${today}|${memberId}`;
    delete appState.partnerQaDrafts[draftKey];
    delete appState.partnerQaEditing[draftKey];

    persistState();
    return true;
  }

  function getQaHistoryDays(space) {
    const qa = normalizeDailyQaSchema(space);
    return Object.values(qa.days)
      .filter((d) => d && d.date && d.answers && Object.keys(d.answers).length > 0)
      .sort((a, b) => String(b.date).localeCompare(String(a.date)));
  }

  function getQaAnsweredDaysCount(space) {
    return getQaHistoryDays(space).length;
  }

  /* =========================
     Private Partner Media Store (LAN Server + IndexedDB Fallback)
     ========================= */

  const PartnerMediaStore = (() => {
    const DB_NAME = 'hearthscale_partner_media_v1';
    const STORE_NAME = 'blobs';
    let dbPromise = null;
    const urlCache = new Map();

    function openDb() {
      if (dbPromise) return dbPromise;
      if (typeof indexedDB === 'undefined') return Promise.resolve(null);
      dbPromise = new Promise((resolve) => {
        try {
          const req = indexedDB.open(DB_NAME, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
              db.createObjectStore(STORE_NAME);
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
      return dbPromise;
    }

    async function putIdb(mediaId, blob) {
      const db = await openDb();
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(blob, mediaId);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }

    async function getIdb(mediaId) {
      const db = await openDb();
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get(mediaId);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
    }

    async function deleteIdb(mediaId) {
      const db = await openDb();
      if (!db) return;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).delete(mediaId);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch {
          resolve();
        }
      });
    }

    async function saveFile(mediaId, file) {
      // Cache immediately for instant preview
      try {
        if (typeof URL !== 'undefined' && URL.createObjectURL) {
          const prev = urlCache.get(mediaId);
          if (prev && prev.startsWith('blob:')) URL.revokeObjectURL(prev);
          urlCache.set(mediaId, URL.createObjectURL(file));
        }
      } catch {}

      if (appState.networkMode === 'cloud' && appState.cloudConfig && file.size <= 4 * 1024 * 1024) {
        try {
          const dataUrl = await new Promise((resolve, reject) => {
            const fr = new FileReader();
            fr.onload = () => resolve(String(fr.result || ''));
            fr.onerror = reject;
            fr.readAsDataURL(file);
          });
          if (dataUrl) {
            const res = await fetch(buildCloudUrl(appState.cloudConfig, `/media/${encodeURIComponent(mediaId)}`), {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ dataUrl, mimeType: file.type || '', name: file.name || 'media', uploadedAt: new Date().toISOString() }),
            });
            if (res.ok) {
              await putIdb(mediaId, file);
              return 'cloud';
            }
          }
        } catch {}
      }

      if (appState.networkMode === 'lan') {
        try {
          const res = await fetch('/api/partner-media', {
            method: 'POST',
            headers: {
              'Content-Type': file.type || 'application/octet-stream',
              'X-Media-Id': mediaId,
              'X-Media-Mime': file.type || 'application/octet-stream',
              'X-Media-Name': encodeURIComponent(file.name || 'media'),
            },
            body: file,
          });
          if (res.ok) {
            return 'lan';
          }
        } catch {}
      }

      await putIdb(mediaId, file);
      return 'idb';
    }

    async function resolveUrl(mediaId, storage = 'idb') {
      if (!mediaId) return null;
      if (storage === 'lan' && appState.networkMode === 'lan') {
        return `/api/partner-media/${encodeURIComponent(mediaId)}`;
      }
      if (urlCache.has(mediaId)) {
        return urlCache.get(mediaId);
      }
      const blob = await getIdb(mediaId);
      if (blob && typeof URL !== 'undefined' && URL.createObjectURL) {
        const objUrl = URL.createObjectURL(blob);
        urlCache.set(mediaId, objUrl);
        return objUrl;
      }
      if (storage === 'cloud' && appState.cloudConfig) {
        try {
          const res = await fetch(buildCloudUrl(appState.cloudConfig, `/media/${encodeURIComponent(mediaId)}`), { cache: 'no-store' });
          if (res.ok) {
            const payload = await res.json();
            if (payload && typeof payload.dataUrl === 'string' && payload.dataUrl.startsWith('data:')) {
              urlCache.set(mediaId, payload.dataUrl);
              try {
                const fetchedBlob = await fetch(payload.dataUrl).then((r) => r.blob());
                await putIdb(mediaId, fetchedBlob);
              } catch {}
              return payload.dataUrl;
            }
          }
        } catch {}
      }
      if (storage === 'lan') {
        return `/api/partner-media/${encodeURIComponent(mediaId)}`;
      }
      return null;
    }

    async function deleteFile(mediaId, storage = 'idb') {
      const cached = urlCache.get(mediaId);
      if (cached && cached.startsWith('blob:')) {
        try { URL.revokeObjectURL(cached); } catch {}
      }
      urlCache.delete(mediaId);
      await deleteIdb(mediaId);
      if (storage === 'cloud' && appState.cloudConfig) {
        try {
          await fetch(buildCloudUrl(appState.cloudConfig, `/media/${encodeURIComponent(mediaId)}`), { method: 'DELETE' });
        } catch {}
      }
      if (storage === 'lan' && appState.networkMode === 'lan') {
        try {
          await fetch(`/api/partner-media/${encodeURIComponent(mediaId)}`, { method: 'DELETE' });
        } catch {}
      }
    }

    function hydrateMediaIn(root) {
      if (!root || typeof root.querySelectorAll !== 'function') return;
      const nodes = root.querySelectorAll('[data-media-id]');
      nodes.forEach((el) => {
        const id = el.dataset.mediaId;
        const storage = el.dataset.mediaStorage || 'idb';
        if (!id) return;
        resolveUrl(id, storage).then((url) => {
          if (!url) return;
          if (el.tagName === 'A') {
            el.href = url;
          } else if (el.getAttribute('src') !== url) {
            el.src = url;
          }
        });
      });
    }

    return { saveFile, resolveUrl, deleteFile, hydrateMediaIn };
  })();

  function clearStalePartnerReferences(memberId) {
    if (!appState.data?.members) return;
    for (const m of appState.data.members) {
      if (m.partnerSelectionId === memberId) {
        m.partnerSelectionId = null;
      }
    }
  }

  function setMemberPartnerSelection(member, nextPartnerId) {
    if (!member) return { mutualUnlocked: false, partner: null };
    if (!isParentGuardian(member)) {
      member.partnerSelectionId = null;
      return { mutualUnlocked: false, partner: null };
    }
    const cleanId = nextPartnerId ? String(nextPartnerId) : null;
    if (!cleanId || cleanId === member.id) {
      member.partnerSelectionId = null;
      return { mutualUnlocked: false, partner: null };
    }
    const candidate = getMemberById(cleanId);
    if (!isParentGuardian(candidate)) {
      member.partnerSelectionId = null;
      return { mutualUnlocked: false, partner: null };
    }
    const wasAlreadyMutual = getMutualPartnerFor(member.id)?.id === candidate.id;
    member.partnerSelectionId = candidate.id;
    const isNowMutual = candidate.partnerSelectionId === member.id;
    if (isNowMutual) {
      ensurePartnerSpace(getPairKey(member.id, candidate.id));
    }
    return { mutualUnlocked: isNowMutual && !wasAlreadyMutual, isMutual: isNowMutual, partner: candidate };
  }

  function createDefaultKidBudget() {
    return {
      allowanceAmount: 0,
      periodType: 'monthly', // 'weekly' | 'biweekly' | 'monthly'
      parentNote: 'Use this budget to practice planning for groceries, personal hygiene, clothes, and saving for things you want!',
      periodStartedAt: localTodayIso(),
      rolloverSavings: 0,
      categories: KID_BUDGET_DEFAULT_CATEGORIES.map((c) => ({
        id: c.id,
        name: c.name,
        icon: c.icon,
        kind: c.kind,
        description: c.description,
        plannedAmount: 0,
      })),
      purchases: [],
      savingsGoals: [],
      savingsTransfers: [],
      periodHistory: [],
    };
  }

  function createDefaultBudgetPlanner(members = []) {
    const kids = {};
    for (const m of members) {
      if (isChildMember(m)) {
        kids[m.id] = createDefaultKidBudget();
      }
    }
    return {
      includeKidsAllowanceInParentBudget: true,
      parent: {
        categories: PARENT_BUDGET_DEFAULT_CATEGORIES.map((c) => ({ ...c })),
        months: {},
        savingsGoals: [],
      },
      kids,
    };
  }

  function ensureBudgetSchema(data) {
    if (!data || typeof data !== 'object') return data;
    const wasMissing = !data.budgetPlanner || typeof data.budgetPlanner !== 'object';
    if (wasMissing) {
      data.budgetPlanner = createDefaultBudgetPlanner(data.members || []);
    }
    const bp = data.budgetPlanner;
    if (typeof bp.includeKidsAllowanceInParentBudget !== 'boolean') {
      bp.includeKidsAllowanceInParentBudget = true;
    }
    if (!bp.parent || typeof bp.parent !== 'object') {
      bp.parent = {
        categories: PARENT_BUDGET_DEFAULT_CATEGORIES.map((c) => ({ ...c })),
        months: {},
        savingsGoals: [],
      };
    }
    if (!Array.isArray(bp.parent.categories) || bp.parent.categories.length === 0) {
      bp.parent.categories = PARENT_BUDGET_DEFAULT_CATEGORIES.map((c) => ({ ...c }));
    } else {
      bp.parent.categories = bp.parent.categories.map((c) => ({
        id: c.id || uid('pc'),
        name: String(c.name || 'Category'),
        group: c.group === 'wants' || c.group === 'savings' ? c.group : 'needs',
        icon: c.icon || '📁',
        defaultMonthlyLimit: Math.max(0, roundMoney(c.defaultMonthlyLimit)),
      }));
    }
    if (!bp.parent.months || typeof bp.parent.months !== 'object') {
      bp.parent.months = {};
    }
    for (const [mKey, mObj] of Object.entries(bp.parent.months)) {
      if (!mObj || typeof mObj !== 'object') {
        bp.parent.months[mKey] = { incomes: [], categoryBudgets: {}, expenses: [], bills: [] };
        continue;
      }
      if (!Array.isArray(mObj.incomes)) mObj.incomes = [];
      if (!mObj.categoryBudgets || typeof mObj.categoryBudgets !== 'object') mObj.categoryBudgets = {};
      if (!Array.isArray(mObj.expenses)) mObj.expenses = [];
      if (!Array.isArray(mObj.bills)) mObj.bills = [];
    }
    if (!Array.isArray(bp.parent.savingsGoals)) {
      bp.parent.savingsGoals = [];
    }

    if (!bp.kids || typeof bp.kids !== 'object') {
      bp.kids = {};
    }
    const members = Array.isArray(data.members) ? data.members : [];
    for (const m of members) {
      if (!isChildMember(m)) continue;
      if (!bp.kids[m.id] || typeof bp.kids[m.id] !== 'object') {
        bp.kids[m.id] = createDefaultKidBudget();
      } else {
        const kb = bp.kids[m.id];
        kb.allowanceAmount = Math.max(0, roundMoney(kb.allowanceAmount));
        if (!['weekly', 'biweekly', 'monthly'].includes(kb.periodType)) kb.periodType = 'monthly';
        if (typeof kb.parentNote !== 'string') kb.parentNote = '';
        if (!kb.periodStartedAt) kb.periodStartedAt = localTodayIso();
        kb.rolloverSavings = Math.max(0, roundMoney(kb.rolloverSavings));
        if (!Array.isArray(kb.categories) || kb.categories.length === 0) {
          kb.categories = KID_BUDGET_DEFAULT_CATEGORIES.map((c) => ({
            id: c.id,
            name: c.name,
            icon: c.icon,
            kind: c.kind,
            description: c.description,
            plannedAmount: 0,
          }));
        } else {
          // Ensure a savings bucket exists
          if (!kb.categories.some((c) => c.kind === 'savings')) {
            const defSav = KID_BUDGET_DEFAULT_CATEGORIES.find((c) => c.kind === 'savings');
            kb.categories.push({ ...defSav, plannedAmount: 0 });
          }
          kb.categories = kb.categories.map((c) => ({
            id: c.id || uid('kc'),
            name: String(c.name || 'Bucket'),
            icon: c.icon || '📦',
            kind: c.kind === 'savings' ? 'savings' : (c.kind === 'want' ? 'want' : 'need'),
            description: String(c.description || ''),
            plannedAmount: Math.max(0, roundMoney(c.plannedAmount)),
          }));
        }
        if (!Array.isArray(kb.purchases)) kb.purchases = [];
        if (!Array.isArray(kb.savingsGoals)) kb.savingsGoals = [];
        if (!Array.isArray(kb.savingsTransfers)) kb.savingsTransfers = [];
        if (!Array.isArray(kb.periodHistory)) kb.periodHistory = [];
      }
    }

    // One-time gentle migration from legacy financialItems if present on upgrade
    if (wasMissing && Array.isArray(data.financialItems) && data.financialItems.length > 0) {
      const mKey = localCurrentMonthIso();
      const mObj = { incomes: [], categoryBudgets: {}, expenses: [], bills: [] };
      const mapLegacyCat = (rawCat) => {
        const s = String(rawCat || '').toLowerCase();
        if (s.includes('housing')) return 'pc_housing';
        if (s.includes('utilit')) return 'pc_utilities';
        if (s.includes('grocer')) return 'pc_groceries';
        if (s.includes('transport')) return 'pc_transport';
        if (s.includes('health')) return 'pc_health';
        if (s.includes('cloth') || s.includes('personal')) return 'pc_personal';
        return 'pc_fun';
      };
      for (const item of data.financialItems) {
        const amt = Math.max(0, roundMoney(item.monthlyAmount));
        if (item.type === 'income') {
          mObj.incomes.push({
            id: uid('inc'),
            title: item.title || item.category || 'Migrated Income',
            memberId: item.memberId || 'shared',
            amount: amt,
            frequency: 'monthly',
            monthlyAmount: amt,
            received: true,
            date: localTodayIso(),
            notes: item.notes || 'Migrated from previous Income & Resources',
          });
        } else {
          const catId = mapLegacyCat(item.category);
          mObj.expenses.push({
            id: uid('exp'),
            title: item.title || item.category || 'Migrated Expense',
            categoryId: catId,
            memberId: item.memberId || 'shared',
            amount: amt,
            date: localTodayIso(),
            notes: item.notes || 'Migrated from previous Income & Resources',
          });
          mObj.categoryBudgets[catId] = roundMoney((mObj.categoryBudgets[catId] || 0) + amt);
        }
      }
      bp.parent.months[mKey] = mObj;
    }

    return data;
  }

  /* =========================
     Profile Brain Dump & Personal Notepad
     ========================= */

  const BRAIN_DUMP_CATEGORIES = {
    task: {
      id: 'task',
      label: 'Tasks',
      shortLabel: 'Task',
      icon: '✅',
      badgeClass: 'badge-pine',
      subtitle: 'Action items automatically ranked by priority level',
    },
    want_need: {
      id: 'want_need',
      label: 'Personal Wants & Needs',
      shortLabel: 'Want / Need',
      icon: '💛',
      badgeClass: 'badge-rose',
      subtitle: 'Things you personally want, crave, or need for yourself',
    },
    idea: {
      id: 'idea',
      label: 'Cool Ideas',
      shortLabel: 'Cool Idea',
      icon: '💡',
      badgeClass: 'badge-ochre',
      subtitle: 'Creative sparks, projects, plans, and "what if" brainstorms',
    },
    thought: {
      id: 'thought',
      label: 'Random Thoughts',
      shortLabel: 'Thought',
      icon: '💭',
      badgeClass: 'badge-plum',
      subtitle: 'Musings, observations, reflections, and shower thoughts',
    },
  };

  const BRAIN_DUMP_PRIORITIES = {
    high: { id: 'high', rank: 0, label: 'High Priority', shortLabel: 'High', emoji: '🔴', badgeClass: 'badge-terracotta' },
    medium: { id: 'medium', rank: 1, label: 'Medium Priority', shortLabel: 'Medium', emoji: '🟠', badgeClass: 'badge-ochre' },
    low: { id: 'low', rank: 2, label: 'Low Priority', shortLabel: 'Low', emoji: '🟢', badgeClass: 'badge-sage' },
  };

  const SAMPLE_BRAIN_DUMP_TEXT = [
    'URGENT pay the electric bill before 5pm today!',
    'Call the dentist to schedule a cleaning this week',
    'Fold the laundry whenever I get a chance',
    'I really need 30 minutes of quiet alone time to recharge',
    'I want to get new running shoes soon',
    'What if we set up a backyard movie projector for family nights?',
    'Maybe start a little herb garden on the kitchen windowsill',
    'Why do songs get stuck in your head right when you try to sleep lol',
  ].join('\n');

  function createDefaultProfileMindspace() {
    return {
      privateToOwner: false,
      items: [],
      dumpHistory: [],
      notepad: {
        freeform: '',
        updatedAt: null,
        items: [],
      },
    };
  }

  function normalizeProfileMindspace(ms) {
    if (!ms || typeof ms !== 'object') return createDefaultProfileMindspace();
    ms.privateToOwner = Boolean(ms.privateToOwner);
    if (!Array.isArray(ms.items)) {
      ms.items = [];
    } else {
      ms.items = ms.items
        .filter((it) => it && typeof it === 'object' && String(it.text || '').trim())
        .map((it) => {
          it.id = it.id || uid('bd');
          it.text = String(it.text).trim();
          it.category = BRAIN_DUMP_CATEGORIES[it.category] ? it.category : 'thought';
          it.priority = BRAIN_DUMP_PRIORITIES[it.priority] ? it.priority : 'medium';
          it.wantNeedType = it.wantNeedType === 'need' || it.wantNeedType === 'want' ? it.wantNeedType : 'need';
          it.done = Boolean(it.done);
          it.pinned = Boolean(it.pinned);
          it.reason = String(it.reason || '').trim();
          if (typeof it.dumpId === 'undefined') it.dumpId = null;
          it.createdAt = it.createdAt || new Date().toISOString();
          return it;
        });
    }
    if (!Array.isArray(ms.dumpHistory)) {
      ms.dumpHistory = [];
    } else {
      ms.dumpHistory = ms.dumpHistory
        .filter((d) => d && typeof d === 'object' && String(d.rawText || '').trim())
        .slice(0, 40)
        .map((d) => {
          d.id = d.id || uid('dump');
          d.rawText = String(d.rawText);
          d.createdAt = d.createdAt || new Date().toISOString();
          d.counts = {
            task: Number(d.counts?.task) || 0,
            want_need: Number(d.counts?.want_need) || 0,
            idea: Number(d.counts?.idea) || 0,
            thought: Number(d.counts?.thought) || 0,
          };
          return d;
        });
    }
    if (!ms.notepad || typeof ms.notepad !== 'object') {
      ms.notepad = { freeform: '', updatedAt: null, items: [] };
    }
    if (typeof ms.notepad.freeform !== 'string') ms.notepad.freeform = '';
    if (typeof ms.notepad.updatedAt === 'undefined') ms.notepad.updatedAt = null;
    if (!Array.isArray(ms.notepad.items)) {
      ms.notepad.items = [];
    } else {
      ms.notepad.items = ms.notepad.items
        .filter((it) => it && typeof it === 'object' && String(it.text || '').trim())
        .map((it) => {
          it.id = it.id || uid('np');
          it.text = String(it.text).trim();
          it.kind = it.kind === 'want' ? 'want' : 'need';
          it.timeframe = ['Today', 'This Week', 'Someday'].includes(it.timeframe) ? it.timeframe : 'This Week';
          it.done = Boolean(it.done);
          it.createdAt = it.createdAt || new Date().toISOString();
          return it;
        });
    }
    return ms;
  }

  function ensureBrainDumpSchema(data) {
    if (!data || typeof data !== 'object') return data;
    if (!data.profileMindspaces || typeof data.profileMindspaces !== 'object') {
      data.profileMindspaces = {};
    }
    data.profileMindspaces.admin = normalizeProfileMindspace(data.profileMindspaces.admin);
    if (Array.isArray(data.members)) {
      for (const m of data.members) {
        if (m && m.id) {
          data.profileMindspaces[m.id] = normalizeProfileMindspace(data.profileMindspaces[m.id]);
        }
      }
    }
    return data;
  }

  function getProfileMindspace(profileKey, createIfMissing = true) {
    if (!appState.data || !profileKey) return createDefaultProfileMindspace();
    if (!appState.data.profileMindspaces || typeof appState.data.profileMindspaces !== 'object') {
      appState.data.profileMindspaces = {};
    }
    if (!appState.data.profileMindspaces[profileKey]) {
      if (!createIfMissing) return createDefaultProfileMindspace();
      appState.data.profileMindspaces[profileKey] = createDefaultProfileMindspace();
    }
    return appState.data.profileMindspaces[profileKey];
  }

  function canEditMindspace(profileKey) {
    if (!profileKey) return false;
    if (profileKey === 'admin') return isAdmin();
    return canEditMember(profileKey);
  }

  function canViewMindspace(profileKey) {
    if (!profileKey) return false;
    if (profileKey === 'admin') return isAdmin();
    if (canEditMindspace(profileKey)) return true;
    const ms = getProfileMindspace(profileKey, false);
    return !ms.privateToOwner;
  }

  function guardMindspaceEdit(profileKey) {
    if (canEditMindspace(profileKey)) return true;
    showToast('You can only edit your own Brain Dump & Personal Notepad');
    return false;
  }

  function getMindspaceOwnerMeta(profileKey) {
    if (profileKey === 'admin') {
      return {
        key: 'admin',
        name: getAdminName(),
        role: 'Admin Profile',
        isAdminProfile: true,
        member: null,
      };
    }
    const m = getMemberById(profileKey);
    return {
      key: profileKey,
      name: m ? m.name : 'Member',
      role: m ? m.role : 'Family Member',
      isAdminProfile: false,
      member: m || null,
    };
  }

  function getActiveMindspaceProfileKey() {
    if (isAdmin()) {
      const k = appState.mindspaceProfileKey;
      if (k === 'admin' || (k && getMemberById(k))) return k;
      return 'admin';
    }
    const meId = currentMemberId();
    const k = appState.mindspaceProfileKey;
    if (k && k !== 'admin' && getMemberById(k)) return k;
    return meId || appState.data?.members?.[0]?.id || null;
  }

  function splitBrainDumpIntoItems(rawText) {
    const normalized = String(rawText || '').replace(/\r\n?/g, '\n').trim();
    if (!normalized) return [];

    const ABBREV_RE = /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e|a\.m|p\.m|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\.$/i;
    const rawLines = normalized.split(/\n+/);
    const chunks = [];

    for (const rawLine of rawLines) {
      let line = rawLine.trim();
      if (!line) continue;
      // Strip common list bullets / checkboxes / numbering while keeping explicit markers like "[ ]" hint
      const hadCheckbox = /^\[\s*\]\s+/.test(line);
      line = line
        .replace(/^[-*•·▪▸►—–]+\s+/, '')
        .replace(/^\d+[.)]\s+/, '')
        .replace(/^\[\s*\]\s+/, '')
        .trim();
      if (!line) continue;

      // Split multi-sentence paragraphs carefully without breaking decimals, URLs, or abbreviations
      const sentences = [];
      let buf = '';
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        buf += ch;
        const next = line[i + 1] || '';
        const prev = line[i - 1] || '';
        const isTerminal = (ch === '.' || ch === '!' || ch === '?' || ch === ';');
        if (!isTerminal) continue;
        // Consume repeated punctuation (e.g., "!!" or "...")
        while (i + 1 < line.length && (line[i + 1] === '!' || line[i + 1] === '?' || line[i + 1] === '.')) {
          buf += line[++i];
        }
        const after = line[i + 1] || '';
        if (after && !/\s/.test(after)) continue; // e.g., $12.50 or example.com
        if (ch === '.' && (/\d/.test(prev) || ABBREV_RE.test(buf.trim()))) continue;
        if (buf.trim()) {
          sentences.push(buf.trim());
          buf = '';
        }
      }
      if (buf.trim()) sentences.push(buf.trim());

      for (const s of sentences) {
        const cleaned = s.replace(/^;\s*/, '').replace(/^(also|oh and|and also)\s+/i, '').trim();
        if (cleaned.length >= 2) {
          chunks.push(hadCheckbox ? `task: ${cleaned}` : cleaned);
        }
      }
    }
    return chunks;
  }

  function classifyBrainDumpItem(rawChunk) {
    let text = String(rawChunk || '').trim();
    if (!text) return null;

    // 1. Check explicit user prefixes (e.g. "urgent:", "task:", "need:", "want:", "idea:", "thought:")
    const prefixRules = [
      { re: /^(urgent|asap|p1|critical|high(?:\s+priority)?)\s*[:\-–]\s*/i, category: 'task', priority: 'high', reason: 'Tagged high priority' },
      { re: /^(p2|med(?:ium)?(?:\s+priority)?)\s*[:\-–]\s*/i, category: 'task', priority: 'medium', reason: 'Tagged medium priority' },
      { re: /^(p3|low(?:\s+priority)?|later|someday)\s*[:\-–]\s*/i, category: 'task', priority: 'low', reason: 'Tagged low priority' },
      { re: /^(task|todo|to-do|do|errand|chore)\s*[:\-–]\s*/i, category: 'task', priority: null, reason: 'Tagged as task' },
      { re: /^(need|self[- ]?care|personal need)\s*[:\-–]\s*/i, category: 'want_need', wantNeedType: 'need', reason: 'Tagged as personal need' },
      { re: /^(want|wish|wishlist|craving|treat)\s*[:\-–]\s*/i, category: 'want_need', wantNeedType: 'want', reason: 'Tagged as personal want' },
      { re: /^(idea|cool idea|brainstorm|concept|project)\s*[:\-–]\s*/i, category: 'idea', reason: 'Tagged as cool idea' },
      { re: /^(thought|random|shower thought|note|musing)\s*[:\-–]\s*/i, category: 'thought', reason: 'Tagged as random thought' },
    ];

    let forcedCategory = null;
    let forcedPriority = null;
    let forcedWantNeedType = null;
    let forcedReason = '';

    for (const rule of prefixRules) {
      if (rule.re.test(text)) {
        text = text.replace(rule.re, '').trim();
        forcedCategory = rule.category;
        if (rule.priority) forcedPriority = rule.priority;
        if (rule.wantNeedType) forcedWantNeedType = rule.wantNeedType;
        forcedReason = rule.reason;
        break;
      }
    }

    if (!text) return null;
    const lower = text.toLowerCase();

    // Helper: detect priority for tasks
    const detectTaskPriority = () => {
      if (forcedPriority) return { priority: forcedPriority, prioReason: forcedReason };
      let highScore = 0;
      let lowScore = 0;
      let prioReason = 'Action item';

      const highSignals = [
        { re: /\b(urgent|asap|immediately|right now|emergency|critical|overdue|past due|late)\b/i, w: 5, label: 'Urgent language' },
        { re: /\b(today|tonight|this morning|this afternoon|by tonight|before \d|by \d\s*(am|pm)|deadline|due today|due tomorrow|tomorrow morning)\b/i, w: 4, label: 'Immediate deadline' },
        { re: /\b(must|crucial|essential|top priority|high priority|cannot forget|can't forget)\b/i, w: 3, label: 'High importance' },
        { re: /\b(pay|bill|rent|mortgage|electric|utilities|tax|taxes|insurance|prescription|medication|doctor|hospital|school pickup|pick up kids)\b/i, w: 3, label: 'Essential obligation' },
        { re: /!!+/, w: 3, label: 'Marked urgent (!!)' },
      ];
      const lowSignals = [
        { re: /\b(whenever|eventually|someday|no rush|low priority|if i have time|when i get a chance|at some point|down the road|maybe later|not urgent|sometime)\b/i, w: 5, label: 'Flexible / whenever' },
        { re: /\b(declutter|sort old|organize old|clean out the garage|clean out closet|reorganize)\b/i, w: 2, label: 'Low-urgency tidy-up' },
      ];

      for (const s of highSignals) {
        if (s.re.test(lower)) {
          highScore += s.w;
          if (prioReason === 'Action item') prioReason = s.label;
        }
      }
      if (/!/.test(text) && /\b(before|by|today|friday|monday|tuesday|wednesday|thursday|pay|call|submit|finish|send)\b/i.test(lower)) {
        highScore += 2;
      }
      for (const s of lowSignals) {
        if (s.re.test(lower)) {
          lowScore += s.w;
          if (highScore < 3) prioReason = s.label;
        }
      }

      if (highScore >= 3 && highScore > lowScore) return { priority: 'high', prioReason };
      if (lowScore >= 3 && lowScore > highScore) return { priority: 'low', prioReason };
      if (/\b(tomorrow|this week|weekend|soon|next few days|friday|monday|tuesday|wednesday|thursday|saturday|sunday|schedule|appointment)\b/i.test(lower)) {
        return { priority: 'medium', prioReason: 'Upcoming timeframe' };
      }
      return { priority: 'medium', prioReason: 'Standard priority task' };
    };

    if (forcedCategory) {
      const p = forcedCategory === 'task' ? detectTaskPriority() : { priority: 'medium', prioReason: forcedReason };
      return {
        text: text.charAt(0).toUpperCase() + text.slice(1),
        category: forcedCategory,
        priority: p.priority,
        wantNeedType: forcedWantNeedType || (/\b(want|wish|love to|crav|treat|buy myself)\b/i.test(lower) ? 'want' : 'need'),
        reason: forcedReason || p.prioReason,
      };
    }

    // 2. Multi-signal scoring across the 4 categories
    const scores = { task: 0, want_need: 0, idea: 0, thought: 0 };
    const reasons = { task: '', want_need: '', idea: '', thought: '' };
    const addScore = (cat, pts, reason) => {
      scores[cat] += pts;
      if (!reasons[cat] && reason) reasons[cat] = reason;
    };

    // --- IDEA signals ---
    if (/^(what if|imagine if|wouldn't it be cool|how cool would it be|we could|we should build|we should make|we should start|maybe start|maybe build|maybe make|maybe create|maybe try|could start|could build|could create|could make|let's build|let's create)\b/i.test(lower)) {
      addScore('idea', 7, 'Brainstorm / "what if" phrasing');
    }
    if (/\b(cool idea|great idea|fun idea|project idea|app idea|business idea|gift idea|recipe idea|date idea|theme night|movie projector|movie night|game night|herb garden|backyard|redecorate|makeover|prototype|invention|podcast|youtube channel|tradition|diy|craft project|road trip|surprise party)\b/i.test(lower)) {
      addScore('idea', 5, 'Creative project or idea');
    }
    if (/\b(turn the .+ into|build a|create a|design a|launch a|start a little|start a small|start a|invent)\b/i.test(lower)) {
      addScore('idea', 4, 'Building / creating concept');
    }

    // --- PERSONAL WANT / NEED signals ---
    let detectedWantScore = 0;
    let detectedNeedScore = 0;
    if (/^(i really want|i want to get|i want a|i want some|i want to buy|i want|i'd love|i would love|i wish|craving|treat myself|buy myself|save up for|dreaming of|would love a|would be nice to have)\b/i.test(lower)) {
      addScore('want_need', 6, 'Personal want / desire');
      detectedWantScore += 5;
    }
    if (/\b(i really want|i want a new|i want to get|want to treat myself|buy myself|for myself|treat myself|wishlist|craving|deserve a|deserve some|new running shoes|new shoes|new clothes|new outfit|new jacket|spa day|massage|bubble bath|solo coffee|vacation|getaway)\b/i.test(lower)) {
      addScore('want_need', 5, 'Personal want / treat');
      detectedWantScore += 4;
    }
    if (/\b(i really need|i need more|i need some|i need a break|i need rest|i need sleep|alone time|quiet time|me time|self[- ]?care|recharge|unwind|breather|decompression|peace and quiet|boundaries|emotional support|feeling overwhelmed|burned out|burnt out|exhausted|stressed out|need a hug|need comfort|need to rest|need to sleep|need to relax|need to stretch|need to breathe|need to unwind|take care of myself|for my mental health)\b/i.test(lower)) {
      addScore('want_need', 7, 'Personal / self-care need');
      detectedNeedScore += 6;
    }
    if (/^i need (a|an|some|more|better|new)\b/i.test(lower)) {
      addScore('want_need', 5, 'Personal need statement');
      detectedNeedScore += 4;
    }

    // --- TASK signals ---
    const TASK_START_VERB_RE = /^(pay|call|email|text|reply|respond|schedule|book|buy|pick up|drop off|return|clean|wash|fold|fix|repair|replace|finish|complete|submit|send|prepare|pack|organize|declutter|update|renew|cancel|check|confirm|order|cook|take out|mow|water|vacuum|sweep|mop|file|print|sign|deposit|transfer|review|study|write|draft|edit|install|set up|backup|charge|refill|deliver|wrap|mail|ship|walk|feed|do|make sure|remember to|don't forget|dont forget|get groceries|go to|take|bring|register|apply|contact|follow up|reschedule)\b/i;
    if (TASK_START_VERB_RE.test(lower)) {
      // Avoid misclassifying "buy myself ..." or "make time for myself" as chores/tasks
      if (!/\b(buy myself|treat myself|for myself|alone time|quiet time|me time)\b/i.test(lower)) {
        addScore('task', 6, 'Actionable task verb');
      }
    }
    if (/\b(have to|gotta|must|supposed to|don't forget to|dont forget to|remember to|make sure to|deadline|overdue|due by|due on|before \d|before friday|before monday|urgent|asap)\b/i.test(lower)) {
      addScore('task', 5, 'Obligation / deadline');
    }
    if (/\b(need to|needs to|should)\s+(pay|call|email|text|schedule|book|buy|pick up|drop off|return|clean|wash|fold|fix|repair|finish|submit|send|pack|organize|renew|cancel|check|order|cook|take out|vacuum|mop|file|print|sign|review|study|write|install|refill|mail|walk|feed|do|get|go|bring|reschedule|contact)\b/i.test(lower)) {
      addScore('task', 6, 'Actionable "need to" task');
    }
    if (/\b(bill|electric bill|water bill|rent|mortgage|groceries|milk and eggs|laundry|dishes|trash|dentist|doctor appointment|vet|oil change|car wash|prescription|homework|assignment|permission slip|taxes|cabinet door|leaky|squeaky|errand|dry cleaning)\b/i.test(lower)) {
      addScore('task', 4, 'Household / life errand');
    }

    // --- RANDOM THOUGHT signals ---
    if (/^(why do|why does|why is|why are|i wonder|ever notice|have you noticed|weird how|funny how|isn't it weird|it's funny how|just realized|i just realized|random thought|thinking about|reminds me of|had a dream|dreamt|honestly|shower thought|hmm)\b/i.test(lower)) {
      addScore('thought', 7, 'Musing / reflection');
    }
    if (/\b(lol|lmao|haha|hehe|weird how|funny how|nostalgia|nostalgic|stuck in my head|stuck in your head|shower thought|philosophical|life is weird|time flies|flown by|makes me wonder)\b/i.test(lower)) {
      addScore('thought', 5, 'Casual observation / reflection');
    }
    if (/\?\s*$/.test(text) && scores.idea < 5 && scores.task < 5) {
      addScore('thought', 3, 'Open question / curiosity');
    }

    // Pick winner (with sensible tie-breakers)
    let winner = 'thought';
    let bestScore = scores.thought;
    const order = ['task', 'want_need', 'idea', 'thought'];
    for (const cat of order) {
      if (scores[cat] > bestScore) {
        bestScore = scores[cat];
        winner = cat;
      }
    }
    if (bestScore <= 0) {
      winner = 'thought';
      reasons.thought = 'General thought';
    }

    const prioInfo = winner === 'task'
      ? detectTaskPriority()
      : { priority: 'medium', prioReason: '' };

    const wantNeedType = detectedWantScore > detectedNeedScore
      ? 'want'
      : (detectedNeedScore > 0 ? 'need' : (/\b(want|wish|love|crav|treat|buy myself)\b/i.test(lower) ? 'want' : 'need'));

    return {
      text: text.charAt(0).toUpperCase() + text.slice(1),
      category: winner,
      priority: prioInfo.priority,
      wantNeedType,
      reason: winner === 'task' ? (prioInfo.prioReason || reasons.task) : (reasons[winner] || 'Auto-sorted'),
    };
  }

  function processBrainDump(profileKey, rawText) {
    if (!guardMindspaceEdit(profileKey)) return null;
    const chunks = splitBrainDumpIntoItems(rawText);
    if (chunks.length === 0) {
      showToast('Type or paste at least one thought before sorting');
      return null;
    }
    const ms = getProfileMindspace(profileKey, true);
    const dumpId = uid('dump');
    const now = new Date().toISOString();
    const counts = { task: 0, want_need: 0, idea: 0, thought: 0 };
    const createdItems = [];

    for (const chunk of chunks) {
      const parsed = classifyBrainDumpItem(chunk);
      if (!parsed) continue;
      counts[parsed.category] = (counts[parsed.category] || 0) + 1;
      createdItems.push({
        id: uid('bd'),
        text: parsed.text,
        category: parsed.category,
        priority: parsed.priority,
        wantNeedType: parsed.wantNeedType,
        done: false,
        pinned: false,
        reason: parsed.reason,
        dumpId,
        createdAt: now,
      });
    }

    if (createdItems.length === 0) {
      showToast('Could not detect any thoughts to sort');
      return null;
    }

    ms.items = [...createdItems, ...ms.items];
    ms.dumpHistory.unshift({
      id: dumpId,
      rawText: String(rawText).trim(),
      createdAt: now,
      counts,
    });
    if (ms.dumpHistory.length > 40) ms.dumpHistory = ms.dumpHistory.slice(0, 40);

    appState.mindspaceDrafts[profileKey] = '';
    persistState();
    renderApp();

    const parts = [];
    if (counts.task) parts.push(`${counts.task} task${counts.task === 1 ? '' : 's'}`);
    if (counts.want_need) parts.push(`${counts.want_need} want/need${counts.want_need === 1 ? '' : 's'}`);
    if (counts.idea) parts.push(`${counts.idea} idea${counts.idea === 1 ? '' : 's'}`);
    if (counts.thought) parts.push(`${counts.thought} thought${counts.thought === 1 ? '' : 's'}`);
    showToast(`🧠 Sorted ${createdItems.length} item${createdItems.length === 1 ? '' : 's'}: ${parts.join(', ')}`);
    return { total: createdItems.length, counts };
  }

  function stopBrainDumpVoiceDictation() {
    if (appState.bdSpeechRec) {
      try { appState.bdSpeechRec.stop(); } catch {}
      appState.bdSpeechRec = null;
    }
    appState.bdDictatingKey = null;
  }

  function toggleBrainDumpVoiceDictation(profileKey) {
    if (!guardMindspaceEdit(profileKey)) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showToast('Voice dictation is not supported in this browser');
      return;
    }
    if (appState.bdDictatingKey) {
      stopBrainDumpVoiceDictation();
      renderApp();
      showToast('Voice dictation stopped');
      return;
    }
    try {
      const rec = new SR();
      rec.lang = 'en-US';
      rec.continuous = true;
      rec.interimResults = false;
      appState.bdSpeechRec = rec;
      appState.bdDictatingKey = profileKey;
      renderApp();

      rec.onresult = (event) => {
        let added = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            added += `${event.results[i][0].transcript.trim()}\n`;
          }
        }
        if (added) {
          const prev = appState.mindspaceDrafts[profileKey] || '';
          const next = prev ? `${prev.replace(/\s+$/, '')}\n${added}` : added;
          appState.mindspaceDrafts[profileKey] = next;
          const ta = document.querySelector(`textarea[data-bd-draft-key="${CSS.escape(profileKey)}"]`);
          if (ta) {
            ta.value = next;
            updateBrainDumpLivePreview(profileKey, next);
          }
        }
      };
      rec.onerror = () => {
        stopBrainDumpVoiceDictation();
        renderApp();
      };
      rec.onend = () => {
        if (appState.bdDictatingKey === profileKey) {
          stopBrainDumpVoiceDictation();
          renderApp();
        }
      };
      rec.start();
      showToast('🎤 Listening… speak your brain dump freely');
    } catch {
      stopBrainDumpVoiceDictation();
      showToast('Could not start voice dictation');
    }
  }

  function updateBrainDumpLivePreview(profileKey, rawText) {
    const hint = document.querySelector(`[data-bd-live-preview="${CSS.escape(profileKey)}"]`);
    if (!hint) return;
    const chunks = splitBrainDumpIntoItems(rawText);
    if (chunks.length === 0) {
      hint.innerHTML = 'Write freely — one per line or a full paragraph. We’ll sort everything automatically.';
      return;
    }
    const counts = { task: 0, want_need: 0, idea: 0, thought: 0 };
    for (const c of chunks) {
      const res = classifyBrainDumpItem(c);
      if (res) counts[res.category] += 1;
    }
    const previewBits = [];
    if (counts.task) previewBits.push(`✅ ${counts.task} task${counts.task === 1 ? '' : 's'}`);
    if (counts.want_need) previewBits.push(`💛 ${counts.want_need} want/need${counts.want_need === 1 ? '' : 's'}`);
    if (counts.idea) previewBits.push(`💡 ${counts.idea} idea${counts.idea === 1 ? '' : 's'}`);
    if (counts.thought) previewBits.push(`💭 ${counts.thought} thought${counts.thought === 1 ? '' : 's'}`);
    hint.innerHTML = `<strong>${chunks.length} thought${chunks.length === 1 ? '' : 's'} detected:</strong> ${previewBits.join(' · ')}`;
  }

  function ensureAuthSchema(data) {
    if (!data || typeof data !== 'object') return data;
    if (!data.auth || typeof data.auth !== 'object') {
      data.auth = { admin: { name: 'Household Admin', pinHash: null, avatar: null }, memberPins: {} };
    }
    if (!data.auth.admin || typeof data.auth.admin !== 'object') {
      data.auth.admin = { name: 'Household Admin', pinHash: null, avatar: null };
    }
    if (!data.auth.admin.name) data.auth.admin.name = 'Household Admin';
    if (typeof data.auth.admin.pinHash === 'undefined') data.auth.admin.pinHash = null;
    if (!isValidAvatarDataUrl(data.auth.admin.avatar)) data.auth.admin.avatar = null;
    if (!data.auth.memberPins || typeof data.auth.memberPins !== 'object') {
      data.auth.memberPins = {};
    }
    if (!Array.isArray(data.members)) data.members = [];
    for (const key of ['chores', 'needFulfillments', 'emotionalLogs', 'goals', 'rewards', 'redemptions', 'financialItems']) {
      if (!Array.isArray(data[key])) data[key] = [];
    }
    for (const m of data.members) {
      if (!Array.isArray(m.responsibilities)) m.responsibilities = [];
      if (!Array.isArray(m.obligations)) m.obligations = [];
      if (!Array.isArray(m.needs)) m.needs = [];
      normalizeMemberClassification(m);
    }
    // Validate partnerSelectionId references still point to valid Adult Parent / Guardian members
    const validParentIds = new Set(data.members.filter(isParentGuardian).map((m) => m.id));
    for (const m of data.members) {
      if (m.partnerSelectionId && (!validParentIds.has(m.partnerSelectionId) || m.partnerSelectionId === m.id)) {
        m.partnerSelectionId = null;
      }
    }
    if (!data.partnerSpaces || typeof data.partnerSpaces !== 'object') {
      data.partnerSpaces = {};
    } else {
      for (const [pairKey, sp] of Object.entries(data.partnerSpaces)) {
        if (!sp || typeof sp !== 'object') continue;
        for (const key of ['checkIns', 'logs', 'wishes', 'notes', 'media', 'photoShoots', 'alerts']) {
          if (!Array.isArray(sp[key])) sp[key] = [];
        }
        if (!sp.liveStatus || typeof sp.liveStatus !== 'object') sp.liveStatus = {};
        if (!sp.notificationPrefs || typeof sp.notificationPrefs !== 'object') sp.notificationPrefs = { ntfyTopic: '' };
        if (!sp.avatars || typeof sp.avatars !== 'object') {
          sp.avatars = {};
        } else {
          for (const [mid, val] of Object.entries(sp.avatars)) {
            if (!isValidAvatarDataUrl(val)) delete sp.avatars[mid];
          }
        }
        normalizeDailyQaSchema(sp);
        normalizeSexLifeSchema(sp, pairKey);
      }
    }
    ensureBudgetSchema(data);
    ensureBrainDumpSchema(data);
    if (ensureHouseholdBlueprintSchema(data)) {
      appState._blueprintJustApplied = true;
    }
    return data;
  }

  function getAdminName() {
    return appState.data?.auth?.admin?.name || 'Household Admin';
  }

  function getProfilePinHash(target) {
    if (!appState.data?.auth || !target) return null;
    if (target.type === 'admin') return appState.data.auth.admin.pinHash || null;
    return appState.data.auth.memberPins[target.memberId] || null;
  }

  function setProfilePinHash(target, pinHash) {
    ensureAuthSchema(appState.data);
    if (target.type === 'admin') {
      appState.data.auth.admin.pinHash = pinHash;
    } else if (target.memberId) {
      if (pinHash) appState.data.auth.memberPins[target.memberId] = pinHash;
      else delete appState.data.auth.memberPins[target.memberId];
    }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.type === 'admin' || (parsed.type === 'member' && parsed.memberId))) {
          return parsed;
        }
      }
    } catch {}
    return null;
  }

  function saveSession(session) {
    appState.session = session;
    try {
      if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SESSION_KEY);
    } catch {}
  }

  function validateSession() {
    if (!appState.session) return false;
    if (appState.session.type === 'admin') return true;
    if (appState.session.type === 'member' && getMemberById(appState.session.memberId)) return true;
    saveSession(null);
    return false;
  }

  function isAdmin() {
    return appState.session?.type === 'admin';
  }

  function currentMemberId() {
    return appState.session?.type === 'member' ? appState.session.memberId : null;
  }

  function currentMember() {
    const id = currentMemberId();
    return id ? getMemberById(id) : null;
  }

  function canEditMember(memberId) {
    if (isAdmin()) return true;
    const me = currentMemberId();
    return Boolean(me && memberId && me === memberId);
  }

  function isParentSession() {
    if (isAdmin()) return true;
    const me = currentMember();
    return isParentGuardian(me);
  }

  function canManageParentBudget() {
    return isParentSession();
  }

  function canManageKidBudgetAllowance() {
    return isParentSession();
  }

  function canEditKidBudget(kidId) {
    if (isParentSession()) return true;
    const me = currentMemberId();
    return Boolean(me && kidId && me === kidId);
  }

  function guardParentBudget(actionLabel = 'managing the parents budget') {
    if (canManageParentBudget()) return true;
    showToast(`Parent / Guardian or Admin profile required for ${actionLabel}`);
    return false;
  }

  function guardKidBudgetEdit(kidId) {
    if (canEditKidBudget(kidId)) return true;
    showToast('You can only update your own kid budget plan');
    return false;
  }

  function guardAdmin(actionLabel = 'this action') {
    if (isAdmin()) return true;
    showToast(`Admin profile required for ${actionLabel}`);
    return false;
  }

  function guardMemberEdit(memberId) {
    if (canEditMember(memberId)) return true;
    showToast('You can only update or add to your own profile');
    return false;
  }

  function canDeleteChore(chore) {
    if (!chore) return false;
    if (isAdmin()) return true;
    const me = currentMemberId();
    return Boolean(me && chore.assignedTo === me && chore.assignedBy === me);
  }

  function canToggleChore(chore) {
    if (!chore) return false;
    if (isAdmin()) return true;
    const me = currentMemberId();
    return Boolean(me && chore.assignedTo === me);
  }

  function canDeleteEmotionalLog(log) {
    if (!log) return false;
    if (isAdmin()) return true;
    const me = currentMemberId();
    if (!me) return false;
    return log.createdBy ? log.createdBy === me : log.giverId === me;
  }

  function canDeleteFulfillment(nf) {
    if (!nf) return false;
    if (isAdmin()) return true;
    const me = currentMemberId();
    return Boolean(me && nf.helperId === me);
  }

  function signInAs(target) {
    saveSession(target);
    appState.authMode = 'pick';
    appState.authTarget = null;
    appState.authError = '';
    appState.selectedPartnerPairKey = null;
    if (target.type === 'member') {
      appState.selectedMemberId = target.memberId;
      appState.mindspaceProfileKey = target.memberId;
      appState.focusMemberId = 'all';
      const signedInMember = getMemberById(target.memberId);
      if (isChildMember(signedInMember)) {
        appState.budgetTab = 'kids';
        appState.budgetSelectedKidId = target.memberId;
      } else {
        appState.budgetTab = 'parents';
      }
    } else {
      appState.budgetTab = 'parents';
      appState.mindspaceProfileKey = 'admin';
      if (appState.data.members.length > 0 && !appState.selectedMemberId) {
        appState.selectedMemberId = appState.data.members[0].id;
      }
    }
    if (appState.pendingOpenPartnersView && canAccessPartnerSpace()) {
      appState.currentView = 'partners';
      appState.pendingOpenPartnersView = false;
    } else {
      appState.currentView = target.type === 'member' ? 'members' : 'overview';
    }
    renderApp();
    syncNotificationPermissionState().finally(() => {
      checkIncomingPartnerAlerts({ notify: true });
      renderPartnerAlertBanner();
      if (appState.currentView === 'partners') renderApp();
    });
    const label = target.type === 'admin' ? getAdminName() : (getMemberName(target.memberId) || 'Member');
    showToast(`Signed in as ${label}`);
  }

  function signOut() {
    closeModal();
    closeMobileSidebar();
    unmountAdviceChatHost();
    stopBrainDumpVoiceDictation();
    saveSession(null);
    appState.authMode = 'pick';
    appState.authTarget = null;
    appState.authError = '';
    appState.selectedPartnerPairKey = null;
    renderApp();
    showToast('Signed out — choose a profile to continue');
  }

  /* =========================
     Default & Blank Datasets & Household Blueprint
     ========================= */

  const HOUSEHOLD_BLUEPRINT = {
    version: 1,
    summary: [
      { label: 'Household Team', value: '3 Members', sub: 'Mother, Stepdad & Daughter (11)' },
      { label: 'Fixed Baselines', value: 'Daily', sub: 'Non-negotiable everyday habits' },
      { label: 'Weekday Rotation', value: '3-Week', sub: 'Mon–Fri shared weeknight duties' },
      { label: 'Weekend Reset', value: '60–90 min', sub: 'Power hour + 10-min Sunday huddle' },
    ],
    principlesIntro:
      'A balanced household breakdown for a mother, a stepdad, and an 11-year-old daughter (roughly 6th grade): duties are split by mental load, daily upkeep, and age-appropriate autonomy so clear boundaries prevent friction.',
    principles: [
      {
        title: 'The Stepdad’s Role in Discipline',
        body: 'At age 11, kids are acutely aware of authority boundaries. The smoothest setup has the mother handle major rules, consequences, and heavy emotional conversations, while the stepdad enforces “house rules” (shoes off at the door, dishes in the sink, no screens after 9 PM) neutrally, like a supportive coach rather than a strict enforcer.',
      },
      {
        title: 'Visible vs. Invisible Labor',
        body: 'Often, one adult carries the invisible mental load (remembering spirit week, scheduling checkups, noticing toilet paper is low) while the other does visible tasks (mowing, taking out trash). Trading off or explicitly naming who owns the planning behind a task prevents resentment.',
      },
      {
        title: 'Building Independence at 11',
        body: 'Instead of micromanaging how the 11-year-old cleans her room or packs her bag, shift to natural consequences and checklists—for example, having a simple Sunday evening reset routine so Monday mornings aren’t chaotic.',
        wide: true,
      },
    ],
    dailyBaselines: {
      mother: [
        'Morning coffee / breakfast reset',
        'Checking school communications / forms',
        '10-minute living room clutter sweep before bed',
      ],
      stepdad: [
        'Morning lock-up / pet care',
        'Taking out full trash / recycling bags',
        'Evening kitchen sink / counter wipe-down',
      ],
      daughter: [
        'Making bed & putting dirty clothes in the hamper',
        'Clearing own dishes to the dishwasher',
        'Packing backpack & charging school devices before bed',
      ],
    },
    rotationSchedule: [
      {
        id: 'bp_rot_dinner',
        task: 'Dinner Prep & Cooking',
        subtitle: '',
        effortWeight: 4,
        rewardPoints: 30,
        week1: 'Mother',
        week2: 'Stepdad',
        week3: 'Split (Mon/Wed Mother, Tue/Thu Stepdad, Fri Leftovers/Takeout)',
        weekAssignees: {
          1: { owner: 'mother', note: 'Week 1 Rotation · Mon–Fri Dinner Prep & Cooking' },
          2: { owner: 'stepdad', note: 'Week 2 Rotation · Mon–Fri Dinner Prep & Cooking' },
          3: { owner: 'mother', note: 'Week 3 Rotation · Split: Mon/Wed Mother, Tue/Thu Stepdad, Fri Leftovers/Takeout' },
        },
      },
      {
        id: 'bp_rot_kitchen',
        task: 'After-Dinner Kitchen Reset',
        subtitle: 'Load dishwasher, wipe table, sweep floor',
        effortWeight: 3,
        rewardPoints: 25,
        week1: 'Stepdad (Daughter dries/puts away)',
        week2: 'Mother (Daughter wipes table & sweeps)',
        week3: 'Alternating adult (Daughter loads own & clears table)',
        weekAssignees: {
          1: { owner: 'stepdad', note: 'Week 1 Rotation · Load dishwasher, wipe table, sweep floor (Daughter dries/puts away)' },
          2: { owner: 'mother', note: 'Week 2 Rotation · Load dishwasher, wipe table, sweep floor (Daughter wipes table & sweeps)' },
          3: { owner: 'stepdad', note: 'Week 3 Rotation · Alternating adult (Daughter loads own & clears table)' },
        },
      },
      {
        id: 'bp_rot_living',
        task: 'Main Living Areas',
        subtitle: 'Tidy shoes, pillows, surfaces, quick vacuum',
        effortWeight: 3,
        rewardPoints: 25,
        week1: 'Daughter',
        week2: 'Mother',
        week3: 'Stepdad',
        weekAssignees: {
          1: { owner: 'daughter', note: 'Week 1 Rotation · Tidy shoes, pillows, surfaces, quick vacuum' },
          2: { owner: 'mother', note: 'Week 2 Rotation · Tidy shoes, pillows, surfaces, quick vacuum' },
          3: { owner: 'stepdad', note: 'Week 3 Rotation · Tidy shoes, pillows, surfaces, quick vacuum' },
        },
      },
      {
        id: 'bp_rot_laundry',
        task: 'Laundry',
        subtitle: 'Wash, dry, fold household towels & shared loads',
        effortWeight: 3,
        rewardPoints: 25,
        week1: 'Mother',
        week2: 'Stepdad',
        week3: 'Mother (Daughter washes/folds own clothes)',
        weekAssignees: {
          1: { owner: 'mother', note: 'Week 1 Rotation · Wash, dry, fold household towels & shared loads' },
          2: { owner: 'stepdad', note: 'Week 2 Rotation · Wash, dry, fold household towels & shared loads' },
          3: { owner: 'mother', note: 'Week 3 Rotation · Shared loads by Mother (Daughter washes/folds own clothes)' },
        },
      },
    ],
    weekendReset: {
      mother: [
        'Clean primary / shared bathroom (toilet, shower, sink, mirrors)',
        'Meal plan for the upcoming week and check pantry / fridge inventory',
        'Wash bedsheets (bi-weekly rotation)',
      ],
      stepdad: [
        'Vacuum and mop all main hard floors',
        'Yard work, exterior sweep, and vehicle checks (tires, fluids, trash out)',
        'Grocery run or curbside pickup',
      ],
      daughter: [
        'Clean and vacuum own bedroom',
        'Wipe down own bathroom sink / counter and empty small trash bins',
        'Put away all clean personal laundry and prep Monday outfit',
      ],
    },
    matrix: [
      {
        category: 'Daily Chores & Upkeep',
        mother: [
          'Dinner prep or kitchen reset (alternating with partner)',
          'Daily clutter sweep in main living areas',
          'Laundry rotation (washing / folding household loads)',
        ],
        stepdad: [
          'Dinner prep or kitchen reset (alternating with partner)',
          'Trash, recycling, and compost out to bins',
          'Morning / evening pet care or locking up',
        ],
        daughter: [
          'Making bed and tidying bedroom daily',
          'Putting dirty clothes in hamper & putting away own clean laundry',
          'Clearing own dishes and wiping table after meals',
        ],
      },
      {
        category: 'Weekly & Deep Cleaning',
        mother: [
          'Bathrooms (toilets, sinks, showers)',
          'Vacuuming / mopping main floors (alternating)',
          'Meal planning and pantry / fridge inventory',
        ],
        stepdad: [
          'Yard work, exterior upkeep, and vehicle maintenance',
          'Dusting, baseboards, and heavy lifting / rearranging',
          'Grocery shopping (or split pick-up)',
        ],
        daughter: [
          'Vacuuming / sweeping own bedroom',
          'Wiping down own bathroom sink / counter',
          'Emptying small bedroom / bathroom trash cans',
        ],
      },
      {
        category: 'Logistics & Mental Load',
        mother: [
          'School communications, permission slips, and medical / dental appointments',
          'Tracking clothing sizes, school supplies, and gift buying',
          'Primary discipline and emotional check-ins with daughter',
        ],
        stepdad: [
          'Household bills, budget tracking, and insurance / home repairs',
          'Tech / Wi-Fi troubleshooting and school transport backup',
          'Backing up Mom’s rules without acting as the primary disciplinarian',
        ],
        daughter: [
          'Managing own backpack, homework, and charging school devices',
          'Packing own lunch or snacks (with supervision)',
          'Communicating schedule needs (projects, forms, activities) early',
        ],
      },
      {
        category: 'Personal & Relational Obligations',
        mother: [
          'Carving out 1-on-1 time with daughter and date / connection time with partner',
          'Modeling healthy communication and stress management',
        ],
        stepdad: [
          'Building low-pressure 1-on-1 rapport with daughter (shared hobbies, rides, games)',
          'Supporting Mom as a united front while letting her lead on major parenting calls',
        ],
        daughter: [
          'Following agreed screen-time and bedtime boundaries',
          'Treating both adults with basic respect, even during disagreements',
          'Speaking up respectfully when overwhelmed or needing help',
        ],
      },
    ],
    keepItRunning: [
      {
        title: 'Use a Visual Anchor',
        body: 'Post the weekly rotation on the fridge or a magnetic whiteboard so nobody has to ask, “Whose turn is it to do dishes?”',
      },
      {
        title: 'The “Before Screens” Rule',
        body: 'For the 11-year-old, tie daily non-negotiables and her weekday task to evening screen time or weekend privileges—once her checklist is done, her time is hers.',
      },
      {
        title: 'Sunday 10-Minute Huddle',
        body: 'Every Sunday evening, glance at the upcoming week’s sports, late work shifts, or school events and swap days on the chart in advance if someone has a busy night.',
      },
    ],
  };

  function resolveBlueprintRoles(members) {
    const list = Array.isArray(members) ? members : [];
    const mother =
      list.find((m) => m.id === 'm_kadee') ||
      list.find((m) => isParentGuardian(m) && (m.gender === 'female' || /mother|mom|queen/i.test(m.role || ''))) ||
      list.find((m) => isParentGuardian(m)) ||
      null;
    const stepdad =
      list.find((m) => m.id === 'm_wayne') ||
      list.find((m) => isParentGuardian(m) && m !== mother && (m.gender === 'male' || /step|dad|father/i.test(m.role || ''))) ||
      list.find((m) => isParentGuardian(m) && m !== mother) ||
      null;
    const daughter =
      list.find((m) => m.id === 'm_river') ||
      list.find((m) => m.memberCategory === 'Child' || /daughter|child|kid/i.test(m.role || '')) ||
      null;
    return { mother, stepdad, daughter };
  }

  function buildBlueprintMemberSeed(roleKey) {
    if (roleKey === 'mother') {
      return {
        bio: 'Leads school communications, meal planning, family emotional check-ins, and primary parenting decisions; alternates weeknight cooking/kitchen reset and laundry with Wayne.',
        responsibilities: [
          { id: 'bp_r_m1', title: 'Morning coffee & breakfast reset', frequency: 'Daily', weight: 3, consistency: 90, notes: 'Daily non-negotiable baseline.' },
          { id: 'bp_r_m2', title: 'Check school communications & forms', frequency: 'Daily', weight: 4, consistency: 90, notes: 'Daily baseline · permission slips, calendar updates, and school notices.' },
          { id: 'bp_r_m3', title: '10-minute living room clutter sweep before bed', frequency: 'Daily', weight: 3, consistency: 85, notes: 'Daily baseline to keep main living spaces calm.' },
          { id: 'bp_r_m4', title: 'Clean primary & shared bathroom', frequency: 'Weekly', weight: 4, consistency: 85, notes: 'Weekend Power Hour · toilet, shower, sink, mirrors.' },
          { id: 'bp_r_m5', title: 'Meal plan for upcoming week & check pantry/fridge inventory', frequency: 'Weekly', weight: 4, consistency: 90, notes: 'Weekend reset · plan weeknight meals and check staples.' },
          { id: 'bp_r_m6', title: 'Wash household bedsheets', frequency: 'Biweekly', weight: 3, consistency: 85, notes: 'Weekend bi-weekly rotation.' },
          { id: 'bp_r_m7', title: 'Household laundry rotation', frequency: 'Weekly', weight: 4, consistency: 85, notes: '3-Week Rotation: Weeks 1 & 3 (Week 3: Daughter washes/folds own clothes).' },
          { id: 'bp_r_m8', title: 'Logistics & family mental load', frequency: 'Ongoing', weight: 5, consistency: 90, notes: 'Medical/dental appointments, clothing sizes, school supplies, and gift buying.' },
        ],
        obligations: [
          { id: 'bp_o_m1', title: 'Primary discipline & emotional check-ins with daughter', category: 'Care', hoursPerWeek: 4, notes: 'Handles major rules, consequences, and heavy emotional conversations.' },
          { id: 'bp_o_m2', title: 'School & medical logistics management', category: 'Care', hoursPerWeek: 3, notes: 'School communications, permission slips, medical/dental appointments, and supplies.' },
          { id: 'bp_o_m3', title: '1-on-1 time with daughter & partner date/connection time', category: 'Care', hoursPerWeek: 4, notes: 'Dedicated 1-on-1 time with daughter and date time with partner; modeling healthy communication.' },
        ],
        needs: [
          { id: 'bp_n_m1', title: 'Shared mental load & planning ownership', category: 'Practical', priority: 'High', status: 'Partially Met', notes: 'Trading off who owns the planning behind recurring tasks so invisible labor stays balanced.' },
          { id: 'bp_n_m2', title: 'Dedicated partner date & connection time', category: 'Emotional', priority: 'High', status: 'Partially Met', notes: 'Protected couple connection time outside daily logistics.' },
          { id: 'bp_n_m3', title: 'United front on everyday house rules', category: 'Emotional', priority: 'Medium', status: 'Met', notes: 'Neutral house-rule coaching from stepdad while staying aligned on major parenting calls.' },
        ],
      };
    }
    if (roleKey === 'stepdad') {
      return {
        bio: 'Enforces everyday house rules neutrally like a supportive coach, leads bills/budget/tech/home maintenance, alternates weeknight dinner/kitchen reset, and builds low-pressure 1-on-1 rapport with River.',
        responsibilities: [
          { id: 'bp_r_s1', title: 'Morning lock-up & pet care', frequency: 'Daily', weight: 3, consistency: 90, notes: 'Daily non-negotiable baseline (morning/evening pet care and locking up).' },
          { id: 'bp_r_s2', title: 'Take out full trash, recycling & compost bags', frequency: 'Daily', weight: 3, consistency: 90, notes: 'Daily non-negotiable baseline out to bins.' },
          { id: 'bp_r_s3', title: 'Evening kitchen sink & counter wipe-down', frequency: 'Daily', weight: 3, consistency: 85, notes: 'Daily baseline before bed.' },
          { id: 'bp_r_s4', title: 'Vacuum & mop all main hard floors', frequency: 'Weekly', weight: 4, consistency: 85, notes: 'Weekend Power Hour reset.' },
          { id: 'bp_r_s5', title: 'Yard work, exterior sweep & vehicle checks', frequency: 'Weekly', weight: 4, consistency: 85, notes: 'Weekend reset · exterior upkeep, tires, fluids, and trash out.' },
          { id: 'bp_r_s6', title: 'Grocery run or curbside pickup', frequency: 'Weekly', weight: 4, consistency: 90, notes: 'Weekend reset (or split pickup).' },
          { id: 'bp_r_s7', title: 'Dusting, baseboards & heavy lifting/rearranging', frequency: 'Weekly', weight: 3, consistency: 80, notes: 'Weekly and deep-cleaning upkeep.' },
          { id: 'bp_r_s8', title: 'Household bills, budget, home repairs & Wi-Fi/tech upkeep', frequency: 'Ongoing', weight: 5, consistency: 90, notes: 'Bills, budget tracking, insurance/home repairs, tech troubleshooting, and school transport backup.' },
        ],
        obligations: [
          { id: 'bp_o_s1', title: 'Household bills, budget & maintenance management', category: 'Financial', hoursPerWeek: 3, notes: 'Bills, budget tracking, insurance, home repairs, and tech/Wi-Fi troubleshooting.' },
          { id: 'bp_o_s2', title: 'Neutral house-rule coaching & united front', category: 'Care', hoursPerWeek: 3, notes: 'Enforcing house rules (shoes off, dishes in sink, no screens after 9 PM) neutrally while Mom leads major parenting calls.' },
          { id: 'bp_o_s3', title: 'Low-pressure 1-on-1 rapport with daughter', category: 'Care', hoursPerWeek: 3, notes: 'Building easy connection through shared hobbies, rides, and games.' },
        ],
        needs: [
          { id: 'bp_n_s1', title: 'Clear authority boundaries in blended dynamic', category: 'Emotional', priority: 'High', status: 'Partially Met', notes: 'Clear line between supportive house-rule coaching and Mom leading heavy discipline.' },
          { id: 'bp_n_s2', title: 'Appreciation for visible & maintenance labor', category: 'Emotional', priority: 'Medium', status: 'Partially Met', notes: 'Recognition for yard, vehicle, trash, floors, and household repair work.' },
          { id: 'bp_n_s3', title: 'Advance Sunday huddle rotation swaps', category: 'Practical', priority: 'Medium', status: 'Met', notes: 'Reviewing upcoming shifts or busy nights every Sunday so schedule swaps happen smoothly.' },
        ],
      };
    }
    return {
      bio: 'Age 11 · Building independence through daily non-negotiables, manageable weekday rotation duties, the "Before Screens" checklist rule, and respectful communication.',
      responsibilities: [
        { id: 'bp_r_d1', title: 'Make bed & put dirty clothes in hamper', frequency: 'Daily', weight: 2, consistency: 85, notes: 'Daily non-negotiable baseline before screens.' },
        { id: 'bp_r_d2', title: 'Clear own dishes to dishwasher', frequency: 'Daily', weight: 2, consistency: 85, notes: 'Daily baseline · clear own dishes and help wipe table after meals.' },
        { id: 'bp_r_d3', title: 'Pack backpack & charge school devices before bed', frequency: 'Daily', weight: 3, consistency: 85, notes: 'Daily non-negotiable baseline for calm school mornings.' },
        { id: 'bp_r_d4', title: 'Clean & vacuum own bedroom', frequency: 'Weekly', weight: 3, consistency: 80, notes: 'Weekend Power Hour reset.' },
        { id: 'bp_r_d5', title: 'Wipe own bathroom sink/counter & empty small trash bins', frequency: 'Weekly', weight: 2, consistency: 80, notes: 'Weekend Power Hour · bedroom and bathroom small trash cans.' },
        { id: 'bp_r_d6', title: 'Put away clean personal laundry & prep Monday outfit', frequency: 'Weekly', weight: 3, consistency: 80, notes: 'Weekend reset + Week 3 washes/folds own clothes.' },
      ],
      obligations: [
        { id: 'bp_o_d1', title: 'School, homework & charging school devices', category: 'School', hoursPerWeek: 35, notes: 'Managing own backpack, homework, and devices; communicating projects, forms, and activities early.' },
        { id: 'bp_o_d2', title: 'Pack own school lunch or snacks', category: 'Care', hoursPerWeek: 2, notes: 'Packing own lunch or snacks with supervision.' },
        { id: 'bp_o_d3', title: 'Screen-time, bedtime & respectful communication boundaries', category: 'Care', hoursPerWeek: 3, notes: 'Following Before Screens rule & 9 PM screen cutoff; treating both adults with respect and speaking up respectfully when overwhelmed.' },
      ],
      needs: [
        { id: 'bp_n_d1', title: 'Independence & clear checklists (no micromanaging)', category: 'Time & Space', priority: 'High', status: 'Partially Met', notes: 'Once daily non-negotiables and weekday task are checked off, evening screen time and free time are hers.' },
        { id: 'bp_n_d2', title: '1-on-1 connection time with both adults', category: 'Emotional', priority: 'High', status: 'Partially Met', notes: 'Dedicated 1-on-1 time with Mom and low-pressure fun/hobbies/games with stepdad.' },
        { id: 'bp_n_d3', title: 'Safe space to speak up when overwhelmed', category: 'Emotional', priority: 'High', status: 'Met', notes: 'Natural consequences and supportive check-ins rather than micromanaging.' },
      ],
    };
  }

  function buildBlueprintChores(roles, activeWeek = 1) {
    const due = todayIso();
    const wk = [1, 2, 3].includes(Number(activeWeek)) ? Number(activeWeek) : 1;
    const out = [];
    const pushChore = (member, item) => {
      if (!member) return;
      out.push({
        id: item.id,
        title: item.title,
        assignedTo: member.id,
        assignedBy: 'admin',
        frequency: item.frequency,
        dueDate: due,
        effortWeight: item.effortWeight,
        rewardPoints: item.rewardPoints,
        status: 'Pending',
        completedAt: null,
        notes: item.notes,
        ...(item.blueprintRotationId ? { blueprintRotationId: item.blueprintRotationId } : {}),
      });
    };

    // 9 Daily Non-Negotiables (3 per member)
    pushChore(roles.mother, { id: 'bp_c_d_m1', title: 'Morning coffee & breakfast reset', frequency: 'Daily', effortWeight: 2, rewardPoints: 15, notes: 'Daily Non-Negotiable' });
    pushChore(roles.mother, { id: 'bp_c_d_m2', title: 'Check school communications & forms', frequency: 'Daily', effortWeight: 2, rewardPoints: 15, notes: 'Daily Non-Negotiable' });
    pushChore(roles.mother, { id: 'bp_c_d_m3', title: '10-minute living room clutter sweep before bed', frequency: 'Daily', effortWeight: 2, rewardPoints: 15, notes: 'Daily Non-Negotiable' });

    pushChore(roles.stepdad, { id: 'bp_c_d_s1', title: 'Morning lock-up & pet care', frequency: 'Daily', effortWeight: 2, rewardPoints: 15, notes: 'Daily Non-Negotiable' });
    pushChore(roles.stepdad, { id: 'bp_c_d_s2', title: 'Take out full trash & recycling bags', frequency: 'Daily', effortWeight: 2, rewardPoints: 15, notes: 'Daily Non-Negotiable' });
    pushChore(roles.stepdad, { id: 'bp_c_d_s3', title: 'Evening kitchen sink & counter wipe-down', frequency: 'Daily', effortWeight: 2, rewardPoints: 15, notes: 'Daily Non-Negotiable' });

    pushChore(roles.daughter, { id: 'bp_c_d_d1', title: 'Make bed & put dirty clothes in hamper', frequency: 'Daily', effortWeight: 1, rewardPoints: 10, notes: 'Daily Non-Negotiable · Before Screens' });
    pushChore(roles.daughter, { id: 'bp_c_d_d2', title: 'Clear own dishes to dishwasher', frequency: 'Daily', effortWeight: 1, rewardPoints: 10, notes: 'Daily Non-Negotiable · Before Screens' });
    pushChore(roles.daughter, { id: 'bp_c_d_d3', title: 'Pack backpack & charge school devices before bed', frequency: 'Daily', effortWeight: 2, rewardPoints: 15, notes: 'Daily Non-Negotiable · Before Screens' });

    // 4 Active-Week Weekday Rotating Chores
    for (const rot of HOUSEHOLD_BLUEPRINT.rotationSchedule) {
      const slot = rot.weekAssignees[wk] || rot.weekAssignees[1];
      const assignee = roles[slot.owner] || roles.mother || roles.stepdad || roles.daughter;
      pushChore(assignee, {
        id: rot.id,
        blueprintRotationId: rot.id,
        title: rot.task,
        frequency: 'Weekly',
        effortWeight: rot.effortWeight,
        rewardPoints: rot.rewardPoints,
        notes: slot.note,
      });
    }

    // 9 Weekend Power Hour Chores (Saturday Morning 60–90 min)
    pushChore(roles.mother, { id: 'bp_c_w_m1', title: 'Clean primary/shared bathroom (toilet, shower, sink, mirrors)', frequency: 'Weekly', effortWeight: 4, rewardPoints: 35, notes: 'Weekend Power Hour (60–90 min)' });
    pushChore(roles.mother, { id: 'bp_c_w_m2', title: 'Meal plan for upcoming week & check pantry/fridge inventory', frequency: 'Weekly', effortWeight: 3, rewardPoints: 25, notes: 'Weekend Power Hour (60–90 min)' });
    pushChore(roles.mother, { id: 'bp_c_w_m3', title: 'Wash bedsheets (bi-weekly rotation)', frequency: 'Biweekly', effortWeight: 3, rewardPoints: 25, notes: 'Weekend Power Hour (bi-weekly)' });

    pushChore(roles.stepdad, { id: 'bp_c_w_s1', title: 'Vacuum & mop all main hard floors', frequency: 'Weekly', effortWeight: 4, rewardPoints: 35, notes: 'Weekend Power Hour (60–90 min)' });
    pushChore(roles.stepdad, { id: 'bp_c_w_s2', title: 'Yard work, exterior sweep & vehicle checks (tires, fluids, trash)', frequency: 'Weekly', effortWeight: 4, rewardPoints: 35, notes: 'Weekend Power Hour (60–90 min)' });
    pushChore(roles.stepdad, { id: 'bp_c_w_s3', title: 'Grocery run or curbside pickup', frequency: 'Weekly', effortWeight: 3, rewardPoints: 30, notes: 'Weekend Power Hour (60–90 min)' });

    pushChore(roles.daughter, { id: 'bp_c_w_d1', title: 'Clean & vacuum own bedroom', frequency: 'Weekly', effortWeight: 3, rewardPoints: 25, notes: 'Weekend Power Hour (60–90 min)' });
    pushChore(roles.daughter, { id: 'bp_c_w_d2', title: 'Wipe own bathroom sink/counter & empty small trash bins', frequency: 'Weekly', effortWeight: 2, rewardPoints: 20, notes: 'Weekend Power Hour (60–90 min)' });
    pushChore(roles.daughter, { id: 'bp_c_w_d3', title: 'Put away clean personal laundry & prep Monday outfit', frequency: 'Weekly', effortWeight: 2, rewardPoints: 20, notes: 'Weekend Power Hour · calm Monday morning' });

    return out;
  }

  function buildBlueprintGoals(roles) {
    const due = todayIso();
    const goals = [];
    if (roles.mother) {
      goals.push({
        id: 'bp_g_huddle',
        memberId: roles.mother.id,
        title: 'Sunday 10-Minute Family Huddle',
        category: 'Family',
        progress: 25,
        rewardPoints: 50,
        targetDate: due,
        status: 'Active',
        completedAt: null,
        notes: 'Every Sunday evening, review sports, work shifts, and school events and swap weekday rotation days in advance.',
      });
    }
    if (roles.stepdad) {
      goals.push({
        id: 'bp_g_rotation',
        memberId: roles.stepdad.id,
        title: '3-Week Weekday Rotation Streak',
        category: 'Family',
        progress: 30,
        rewardPoints: 75,
        targetDate: due,
        status: 'Active',
        completedAt: null,
        notes: 'Complete Weeks 1–3 of shared dinner, kitchen reset, living areas, and laundry rotation smoothly.',
      });
    }
    if (roles.daughter) {
      goals.push({
        id: 'bp_g_monday',
        memberId: roles.daughter.id,
        title: 'Calm Monday Mornings (Before Screens & Sunday Reset)',
        category: 'Personal',
        progress: 40,
        rewardPoints: 60,
        targetDate: due,
        status: 'Active',
        completedAt: null,
        notes: 'Finish daily non-negotiables before screens, prep Monday outfit, and charge school devices every night.',
      });
    }
    return goals;
  }

  function buildBlueprintRewards() {
    return [
      { id: 'bp_rw_1', title: 'Evening Screen Time Unlocked ("Before Screens")', category: 'Privilege', costPoints: 25, description: 'Checklist complete — evening screen time and free time are yours.' },
      { id: 'bp_rw_2', title: 'Weekend Privilege Bonus', category: 'Privilege', costPoints: 50, description: 'Extra weekend hangout, gaming, or movie night choice after Saturday Power Hour.' },
      { id: 'bp_rw_3', title: 'Pick Friday Night Takeout', category: 'Treat', costPoints: 80, description: 'Choose Friday’s family dinner or takeout spot on Week 3 split week.' },
      { id: 'bp_rw_4', title: 'Single-Night Kitchen Reset Pass', category: 'Chore Pass', costPoints: 90, description: 'Trade in for a single-night pass on your after-dinner kitchen reset.' },
      { id: 'bp_rw_5', title: '1-on-1 Special Outing or Hobby Session', category: 'Outing', costPoints: 120, description: 'Dedicated 1-on-1 outing, hobby session, or coffee/treat trip.' },
    ];
  }

  function syncRotationChoresForWeek(data, weekNum) {
    if (!data || typeof data !== 'object') return 0;
    const wk = [1, 2, 3].includes(Number(weekNum)) ? Number(weekNum) : 1;
    if (!data.householdBlueprint || typeof data.householdBlueprint !== 'object') {
      data.householdBlueprint = { activeRotationWeek: wk, appliedVersion: 1 };
    } else {
      data.householdBlueprint.activeRotationWeek = wk;
    }
    if (!Array.isArray(data.chores)) data.chores = [];
    const roles = resolveBlueprintRoles(data.members);
    let touched = 0;

    for (const rot of HOUSEHOLD_BLUEPRINT.rotationSchedule) {
      const slot = rot.weekAssignees[wk] || rot.weekAssignees[1];
      const assignee = roles[slot.owner] || roles.mother || roles.stepdad || roles.daughter;
      if (!assignee) continue;
      const existing = data.chores.find((c) => c.blueprintRotationId === rot.id || c.id === rot.id);
      if (existing) {
        existing.assignedTo = assignee.id;
        existing.notes = slot.note;
        existing.blueprintRotationId = rot.id;
        touched += 1;
      } else {
        data.chores.unshift({
          id: rot.id,
          blueprintRotationId: rot.id,
          title: rot.task,
          assignedTo: assignee.id,
          assignedBy: 'admin',
          frequency: 'Weekly',
          dueDate: todayIso(),
          effortWeight: rot.effortWeight,
          rewardPoints: rot.rewardPoints,
          status: 'Pending',
          completedAt: null,
          notes: slot.note,
        });
        touched += 1;
      }
    }
    return touched;
  }

  function mergeUniqueByIdOrTitle(targetList, seedItems) {
    let added = 0;
    const existingIds = new Set(targetList.map((x) => x.id));
    const existingTitles = new Set(targetList.map((x) => String(x.title || '').trim().toLowerCase()));
    for (const item of seedItems) {
      const normTitle = String(item.title || '').trim().toLowerCase();
      if (existingIds.has(item.id) || (normTitle && existingTitles.has(normTitle))) continue;
      targetList.push({ ...item });
      existingIds.add(item.id);
      if (normTitle) existingTitles.add(normTitle);
      added += 1;
    }
    return added;
  }

  function applyHouseholdBlueprintToData(data, { onlyIfEmpty = true } = {}) {
    if (!data || typeof data !== 'object' || !Array.isArray(data.members) || data.members.length === 0) {
      return false;
    }
    if (!data.householdBlueprint || typeof data.householdBlueprint !== 'object') {
      data.householdBlueprint = { activeRotationWeek: 1, appliedVersion: 0 };
    }
    const wk = [1, 2, 3].includes(Number(data.householdBlueprint.activeRotationWeek))
      ? Number(data.householdBlueprint.activeRotationWeek)
      : 1;
    data.householdBlueprint.activeRotationWeek = wk;

    const roles = resolveBlueprintRoles(data.members);
    let changed = false;

    for (const [roleKey, member] of Object.entries(roles)) {
      if (!member) continue;
      const seed = buildBlueprintMemberSeed(roleKey);
      if (!member.bio) {
        member.bio = seed.bio;
        changed = true;
      }
      if (!Array.isArray(member.responsibilities)) member.responsibilities = [];
      if (!Array.isArray(member.obligations)) member.obligations = [];
      if (!Array.isArray(member.needs)) member.needs = [];

      if (onlyIfEmpty) {
        if (member.responsibilities.length === 0) {
          member.responsibilities.push(...seed.responsibilities.map((x) => ({ ...x })));
          changed = true;
        }
        if (member.obligations.length === 0) {
          member.obligations.push(...seed.obligations.map((x) => ({ ...x })));
          changed = true;
        }
        if (member.needs.length === 0) {
          member.needs.push(...seed.needs.map((x) => ({ ...x })));
          changed = true;
        }
      } else {
        if (mergeUniqueByIdOrTitle(member.responsibilities, seed.responsibilities) > 0) changed = true;
        if (mergeUniqueByIdOrTitle(member.obligations, seed.obligations) > 0) changed = true;
        if (mergeUniqueByIdOrTitle(member.needs, seed.needs) > 0) changed = true;
      }
    }

    if (!Array.isArray(data.chores)) data.chores = [];
    if (!Array.isArray(data.goals)) data.goals = [];
    if (!Array.isArray(data.rewards)) data.rewards = [];

    const seedChores = buildBlueprintChores(roles, wk);
    const seedGoals = buildBlueprintGoals(roles);
    const seedRewards = buildBlueprintRewards();

    if (onlyIfEmpty) {
      if (data.chores.length === 0 && seedChores.length > 0) {
        data.chores.push(...seedChores);
        changed = true;
      }
      if (data.goals.length === 0 && seedGoals.length > 0) {
        data.goals.push(...seedGoals);
        changed = true;
      }
      if (data.rewards.length === 0 && seedRewards.length > 0) {
        data.rewards.push(...seedRewards);
        changed = true;
      }
    } else {
      if (mergeUniqueByIdOrTitle(data.chores, seedChores) > 0) changed = true;
      if (mergeUniqueByIdOrTitle(data.goals, seedGoals) > 0) changed = true;
      if (mergeUniqueByIdOrTitle(data.rewards, seedRewards) > 0) changed = true;
    }

    if (data.householdBlueprint.appliedVersion !== HOUSEHOLD_BLUEPRINT.version) {
      data.householdBlueprint.appliedVersion = HOUSEHOLD_BLUEPRINT.version;
      changed = true;
    }
    return changed;
  }

  function ensureHouseholdBlueprintSchema(data) {
    if (!data || typeof data !== 'object') return false;
    if (!data.householdBlueprint || typeof data.householdBlueprint !== 'object') {
      data.householdBlueprint = { activeRotationWeek: 1, appliedVersion: 0 };
    }
    const wk = Number(data.householdBlueprint.activeRotationWeek);
    if (![1, 2, 3].includes(wk)) {
      data.householdBlueprint.activeRotationWeek = 1;
    }
    if (data.members && data.members.length > 0 && Number(data.householdBlueprint.appliedVersion || 0) < HOUSEHOLD_BLUEPRINT.version) {
      return applyHouseholdBlueprintToData(data, { onlyIfEmpty: true });
    }
    return false;
  }

  function createDefaultHouseholdData() {
    const data = {
      version: 5,
      familyName: 'Anderson-Sorrell Household',
      currency: '$',
      includeHouseholdLaborInValue: false,
      hourlyHouseholdRate: 20,
      updatedAt: new Date().toISOString(),
      auth: {
        admin: {
          name: 'Household Admin',
          pinHash: null,
          avatar: null,
        },
        memberPins: {},
      },
      members: [
        {
          id: 'm_kadee',
          name: 'Kadee Anderson',
          role: 'Mother/Queen of household/Main Boss',
          gender: 'female',
          memberCategory: 'Adult',
          memberSubcategory: 'Parent / Guardian',
          ageGroup: 'Adult',
          partnerSelectionId: null,
          color: '#2c6e63',
          avatar: null,
          bio: '',
          responsibilities: [],
          obligations: [],
          needs: [],
        },
        {
          id: 'm_river',
          name: 'River Sorrell',
          role: 'Daughter/Successor',
          gender: 'female',
          memberCategory: 'Child',
          memberSubcategory: 'Daughter',
          ageGroup: 'Child',
          partnerSelectionId: null,
          color: '#c46247',
          avatar: null,
          bio: '',
          responsibilities: [],
          obligations: [],
          needs: [],
        },
        {
          id: 'm_wayne',
          name: 'Wayne',
          role: 'Step-Wayne/Human in training/Final Boss',
          gender: 'male',
          memberCategory: 'Adult',
          memberSubcategory: 'Parent / Guardian',
          ageGroup: 'Adult',
          partnerSelectionId: null,
          color: '#3b5b8a',
          avatar: null,
          bio: '',
          responsibilities: [],
          obligations: [],
          needs: [],
        },
      ],
      chores: [],
      needFulfillments: [],
      emotionalLogs: [],
      goals: [],
      rewards: [],
      redemptions: [],
      financialItems: [],
      budgetPlanner: createDefaultBudgetPlanner([
        { id: 'm_kadee', memberCategory: 'Adult' },
        { id: 'm_river', memberCategory: 'Child' },
        { id: 'm_wayne', memberCategory: 'Adult' },
      ]),
      partnerSpaces: {},
      profileMindspaces: {},
      householdBlueprint: { activeRotationWeek: 1, appliedVersion: 0 },
    };
    applyHouseholdBlueprintToData(data, { onlyIfEmpty: true });
    return data;
  }

  function createBlankData(familyName = 'Our Family', preserveAdminAuth = null) {
    return {
      version: 5,
      familyName,
      currency: '$',
      includeHouseholdLaborInValue: false,
      hourlyHouseholdRate: 20,
      updatedAt: new Date().toISOString(),
      auth: {
        admin: preserveAdminAuth
          ? { name: preserveAdminAuth.name || 'Household Admin', pinHash: preserveAdminAuth.pinHash || null, avatar: preserveAdminAuth.avatar || null }
          : { name: 'Household Admin', pinHash: null, avatar: null },
        memberPins: {},
      },
      members: [],
      chores: [],
      needFulfillments: [],
      emotionalLogs: [],
      goals: [],
      rewards: [],
      redemptions: [],
      financialItems: [],
      budgetPlanner: createDefaultBudgetPlanner([]),
      partnerSpaces: {},
      profileMindspaces: {},
      householdBlueprint: { activeRotationWeek: 1, appliedVersion: 0 },
    };
  }

  /* =========================
     Storage & LAN Sync Engine
     ========================= */

  function saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.data));
    } catch (err) {
      console.warn('localStorage save failed:', err);
    }
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (err) {
      console.warn('localStorage load failed:', err);
    }
    return null;
  }

  /* =========================
     Cloud Sync Engine (Firebase Realtime Database REST + Live SSE)
     ========================= */

  function sanitizeRoomKey(raw) {
    return String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64);
  }

  function normalizeFirebaseDbUrl(raw) {
    let s = String(raw || '').trim();
    if (!s) return '';
    if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
    s = s.replace(/\/+$/, '');
    // Strip accidental path suffix like /.json
    s = s.replace(/\/\.json$/i, '');
    try {
      const u = new URL(s);
      return `${u.protocol}//${u.host}`;
    } catch {
      return '';
    }
  }

  function generateRoomKey() {
    const slug = sanitizeRoomKey(appState.data?.familyName || 'family').slice(0, 18) || 'hearth';
    const rand = Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 6);
    return `${slug}-${rand}`;
  }

  function getDefaultCloudConfig() {
    return {
      dbUrl: DEFAULT_CLOUD_CONFIG.dbUrl,
      roomKey: DEFAULT_CLOUD_CONFIG.roomKey,
      authToken: DEFAULT_CLOUD_CONFIG.authToken,
    };
  }

  function isUsingDefaultCloudConfig(cfg) {
    return Boolean(
      cfg &&
      normalizeFirebaseDbUrl(cfg.dbUrl) === DEFAULT_CLOUD_CONFIG.dbUrl &&
      sanitizeRoomKey(cfg.roomKey) === DEFAULT_CLOUD_CONFIG.roomKey
    );
  }

  function isValidRemoteCloudSnapshot(remote) {
    return Boolean(
      remote &&
      typeof remote === 'object' &&
      remote.state &&
      typeof remote.state === 'object' &&
      (Array.isArray(remote.state.members) || typeof remote.state.familyName === 'string')
    );
  }

  function loadCloudConfig() {
    try {
      const raw = localStorage.getItem(CLOUD_CONFIG_KEY);
      if (!raw) return getDefaultCloudConfig();
      const parsed = JSON.parse(raw);
      if (parsed?.disabled === true) return null;
      const dbUrl = normalizeFirebaseDbUrl(parsed?.dbUrl);
      const roomKey = sanitizeRoomKey(parsed?.roomKey);
      if (!dbUrl || roomKey.length < 3) return getDefaultCloudConfig();
      return {
        dbUrl,
        roomKey,
        authToken: String(parsed?.authToken || '').trim(),
      };
    } catch {
      return getDefaultCloudConfig();
    }
  }

  function saveCloudConfig(cfg) {
    try {
      if (cfg && cfg.disabled === true) {
        localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify({ disabled: true }));
      } else if (cfg && cfg.dbUrl && cfg.roomKey) {
        localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify({
          dbUrl: normalizeFirebaseDbUrl(cfg.dbUrl),
          roomKey: sanitizeRoomKey(cfg.roomKey),
          authToken: String(cfg.authToken || '').trim(),
        }));
      } else {
        localStorage.removeItem(CLOUD_CONFIG_KEY);
      }
    } catch {}
  }

  function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(b64) {
    const norm = String(b64 || '').replace(/-/g, '+').replace(/_/g, '/');
    const pad = norm.length % 4 ? '='.repeat(4 - (norm.length % 4)) : '';
    const bin = atob(norm + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function encodeCloudSyncCode(cfg) {
    if (!cfg || !cfg.dbUrl || !cfg.roomKey) return '';
    const payload = { d: cfg.dbUrl, r: cfg.roomKey };
    if (cfg.authToken) payload.t = cfg.authToken;
    return `HS-SYNC:${toBase64Url(JSON.stringify(payload))}`;
  }

  function decodeCloudSyncCode(input) {
    const raw = String(input || '').trim();
    if (!raw) return null;
    let token = raw;
    const hashMatch = raw.match(/[#?&]cloud=([A-Za-z0-9_-]+)/);
    if (hashMatch) token = hashMatch[1];
    else if (raw.toUpperCase().startsWith('HS-SYNC:')) token = raw.slice(8).trim();

    try {
      const jsonStr = token.startsWith('{') ? token : fromBase64Url(token);
      const obj = JSON.parse(jsonStr);
      const dbUrl = normalizeFirebaseDbUrl(obj.d || obj.dbUrl || obj.databaseURL);
      const roomKey = sanitizeRoomKey(obj.r || obj.roomKey || obj.household);
      const authToken = String(obj.t || obj.authToken || '').trim();
      if (!dbUrl || roomKey.length < 3) return null;
      return { dbUrl, roomKey, authToken };
    } catch {
      return null;
    }
  }

  function buildCloudInviteUrl(cfg) {
    if (!cfg || !cfg.dbUrl || !cfg.roomKey) return LIVE_WEB_APP_URL;
    const code = encodeCloudSyncCode(cfg).replace(/^HS-SYNC:/, '');
    const isHostedHttp = typeof window !== 'undefined' &&
      /^https?:\/\//i.test(window.location.href) &&
      !/^https?:\/\/localhost\b/i.test(window.location.href);
    const base = isHostedHttp ? window.location.href.split('#')[0].split('?')[0] : LIVE_WEB_APP_URL;
    return `${base}#cloud=${code}`;
  }

  function buildCloudUrl(cfg, subPath = '') {
    const base = `${cfg.dbUrl}/hearthscale/${encodeURIComponent(cfg.roomKey)}${subPath}.json`;
    return cfg.authToken ? `${base}?auth=${encodeURIComponent(cfg.authToken)}` : base;
  }

  async function cloudFetchSnapshot(cfg) {
    const res = await fetch(buildCloudUrl(cfg, '/state'), { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(res.status === 401 || res.status === 403
        ? 'Firebase permission denied — check your Realtime Database rules or auth token'
        : `Cloud server returned HTTP ${res.status}`);
    }
    return res.json();
  }

  async function cloudPushSnapshot(cfg, stateObj) {
    const payload = {
      state: stateObj,
      updatedAt: stateObj.updatedAt || new Date().toISOString(),
      clientId: CLIENT_ID,
    };
    const res = await fetch(buildCloudUrl(cfg, '/state'), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(res.status === 401 || res.status === 403
        ? 'Firebase write denied — verify your Realtime Database rules'
        : `Cloud save failed (HTTP ${res.status})`);
    }
    appState.cloudLastSyncedAt = new Date().toISOString();
    appState.cloudStatus = 'connected';
    appState.cloudError = '';
    appState.pendingCloudPush = false;
    updateSyncBadge();
    return true;
  }

  function applyRemoteCloudPayload(payload, silent = false, { force = false } = {}) {
    if (!payload || typeof payload !== 'object' || !payload.state) return false;
    if (payload.clientId === CLIENT_ID) return false;
    const incomingTs = payload.updatedAt || payload.state.updatedAt || '';
    if (!force && incomingTs && appState.data?.updatedAt) {
      if (appState.pendingCloudPush && incomingTs <= appState.data.updatedAt) {
        return false;
      }
      if (incomingTs === appState.data.updatedAt) {
        return false;
      }
    }
    appState.data = ensureAuthSchema(payload.state);
    appState.cloudLastSyncedAt = new Date().toISOString();
    appState.cloudStatus = 'connected';
    appState.cloudError = '';
    appState.pendingCloudPush = false;
    saveLocal();
    validateSession();
    checkIncomingPartnerAlerts({ notify: true });
    renderApp();
    if (!silent) showToast('☁️ Synced live update from family member');
    return true;
  }

  async function syncCloudState({ silent = true, forcePull = false } = {}) {
    if (appState.networkMode !== 'cloud' || !appState.cloudConfig) return false;
    const cfg = appState.cloudConfig;
    if (appState.pendingCloudPush && !forcePull) {
      try {
        const res = await fetch(buildCloudUrl(cfg, '/state/updatedAt'), { cache: 'no-store' });
        if (res.ok) {
          const remoteTs = await res.json();
          if (remoteTs && typeof remoteTs === 'string' && (!appState.data?.updatedAt || remoteTs > appState.data.updatedAt)) {
            const snap = await cloudFetchSnapshot(cfg);
            return applyRemoteCloudPayload(snap, silent, { force: true });
          }
        }
        await cloudPushSnapshot(cfg, appState.data);
        return true;
      } catch {
        return false;
      }
    }
    try {
      const res = await fetch(buildCloudUrl(cfg, '/state/updatedAt'), { cache: 'no-store' });
      if (!res.ok) return false;
      const remoteTs = await res.json();
      if (remoteTs && typeof remoteTs === 'string' && remoteTs !== appState.data?.updatedAt) {
        const snap = await cloudFetchSnapshot(cfg);
        return applyRemoteCloudPayload(snap, silent, { force: forcePull || !appState.pendingCloudPush });
      }
      if (remoteTs === null && appState.data) {
        await cloudPushSnapshot(cfg, appState.data);
        return true;
      }
      appState.cloudStatus = 'connected';
      appState.cloudError = '';
      updateSyncBadge();
      return false;
    } catch {
      return false;
    }
  }

  function disconnectCloudStreams() {
    if (appState.eventSource) {
      try { appState.eventSource.close(); } catch {}
      appState.eventSource = null;
    }
    if (appState.cloudPollTimer) {
      clearInterval(appState.cloudPollTimer);
      appState.cloudPollTimer = null;
    }
  }

  function startCloudLiveStream(cfg) {
    disconnectCloudStreams();
    if (!cfg) return;

    if (typeof EventSource !== 'undefined') {
      try {
        const es = new EventSource(buildCloudUrl(cfg, '/state'));
        appState.eventSource = es;

        const handleFirebaseEvent = (ev) => {
          try {
            const msg = JSON.parse(ev.data);
            if (!msg) return;
            appState.cloudStatus = 'connected';
            appState.cloudError = '';
            updateSyncBadge();
            if (msg.path === '/' && msg.data && msg.data.state) {
              applyRemoteCloudPayload(msg.data, false);
            } else if (msg.path && msg.path !== '/') {
              // Partial update — pull full consistent snapshot
              cloudFetchSnapshot(cfg).then((snap) => applyRemoteCloudPayload(snap, false)).catch(() => {});
            }
          } catch {}
        };

        es.addEventListener('put', handleFirebaseEvent);
        es.addEventListener('patch', handleFirebaseEvent);
        es.onerror = () => {
          // Keep polling fallback running seamlessly on mobile networks
          if (appState.networkMode === 'cloud' && appState.cloudStatus !== 'connected') {
            appState.cloudStatus = 'connecting';
            updateSyncBadge();
          }
        };
      } catch {}
    }

    // Lightweight periodic poll fallback for mobile WebViews / background resume
    appState.cloudPollTimer = setInterval(() => {
      if (appState.networkMode !== 'cloud' || !appState.cloudConfig) return;
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      syncCloudState({ silent: false });
    }, 10000);
  }

  async function connectToCloudSync(cfg, { pushIfEmpty = true, silent = false } = {}) {
    const cleanCfg = {
      dbUrl: normalizeFirebaseDbUrl(cfg?.dbUrl),
      roomKey: sanitizeRoomKey(cfg?.roomKey),
      authToken: String(cfg?.authToken || '').trim(),
    };
    if (!cleanCfg.dbUrl || cleanCfg.roomKey.length < 3) {
      throw new Error('Enter a valid Firebase Realtime Database URL and a Household Room Code (at least 3 characters).');
    }

    appState.cloudStatus = 'connecting';
    appState.cloudError = '';
    updateSyncBadge();

    const remote = await cloudFetchSnapshot(cleanCfg);

    appState.cloudConfig = cleanCfg;
    appState.networkMode = 'cloud';
    saveCloudConfig(cleanCfg);

    if (isValidRemoteCloudSnapshot(remote)) {
      appState.data = ensureAuthSchema(remote.state);
      appState.pendingCloudPush = false;
      saveLocal();
      validateSession();
    } else if (pushIfEmpty) {
      if (!appState.data) {
        appState.data = ensureAuthSchema(loadLocal() || createDefaultHouseholdData());
      }
      appState.data.updatedAt = new Date().toISOString();
      await cloudPushSnapshot(cleanCfg, appState.data);
      saveLocal();
    }

    appState.cloudStatus = 'connected';
    appState.cloudError = '';
    appState.cloudLastSyncedAt = new Date().toISOString();
    startCloudLiveStream(cleanCfg);
    updateSyncBadge();
    renderApp();
    if (!silent) {
      showToast(
        isUsingDefaultCloudConfig(cleanCfg)
          ? '☁️ Family Auto-Sync connected!'
          : `☁️ Connected to Family Cloud Sync (${cleanCfg.roomKey})`
      );
    }
    return true;
  }

  function disconnectFromCloudSync() {
    disconnectCloudStreams();
    appState.cloudConfig = null;
    appState.cloudStatus = 'idle';
    appState.cloudError = '';
    appState.cloudLastSyncedAt = null;
    appState.pendingCloudPush = false;
    appState.networkMode = 'local';
    saveCloudConfig({ disabled: true });
    updateSyncBadge();
    renderApp();
    showToast('Disconnected from Cloud Sync — switched to Local Device Mode');
  }

  function openJoinCloudSyncModal() {
    const cfg = appState.cloudConfig;
    openModal(
      '☁️ Connect to Family Cloud Sync',
      `
        <form id="join-cloud-modal-form" class="form-grid">
          <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">
            Paste the <strong>Family Sync Code</strong> (<code>HS-SYNC:…</code>) or invite link sent by your Household Admin to sync all family profiles, scales, chores, and Knot & Weave live across phones.
          </p>
          <div class="field">
            <label for="jc-sync-code">Family Sync Code or Invite Link</label>
            <textarea id="jc-sync-code" class="textarea" rows="3" placeholder="Paste HS-SYNC:… code or invite link here">${esc(cfg ? encodeCloudSyncCode(cfg) : '')}</textarea>
          </div>
          <details style="font-size:0.84rem;color:var(--text-secondary);">
            <summary style="cursor:pointer;font-weight:600;color:var(--pine);">Or enter Firebase Realtime Database details manually</summary>
            <div class="form-grid" style="margin-top:10px;">
              <div class="field">
                <label for="jc-db-url">Firebase Realtime Database URL</label>
                <input id="jc-db-url" class="input" placeholder="https://your-project-default-rtdb.firebaseio.com" value="${esc(cfg?.dbUrl || '')}" />
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label for="jc-room-key">Household Room Code</label>
                  <input id="jc-room-key" class="input" placeholder="e.g. anderson-sorrell-7f3a" value="${esc(cfg?.roomKey || '')}" />
                </div>
                <div class="field">
                  <label for="jc-auth-token">Auth Token (Optional)</label>
                  <input id="jc-auth-token" class="input" placeholder="Optional" value="${esc(cfg?.authToken || '')}" />
                </div>
              </div>
            </div>
          </details>
          <div id="jc-status" class="qa-parse-status hidden"></div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary" id="jc-submit-btn">☁️ Connect &amp; Sync</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#join-cloud-modal-form')?.addEventListener('submit', async (e) => {
          e.preventDefault();
          const codeStr = body.querySelector('#jc-sync-code')?.value.trim() || '';
          const statusEl = body.querySelector('#jc-status');
          const btn = body.querySelector('#jc-submit-btn');

          let nextCfg = decodeCloudSyncCode(codeStr);
          if (!nextCfg) {
            const dbUrl = body.querySelector('#jc-db-url')?.value.trim() || '';
            const roomKey = body.querySelector('#jc-room-key')?.value.trim() || '';
            const authToken = body.querySelector('#jc-auth-token')?.value.trim() || '';
            if (dbUrl && roomKey) nextCfg = { dbUrl, roomKey, authToken };
          }
          if (!nextCfg) {
            statusEl.className = 'qa-parse-status warn';
            statusEl.textContent = '⚠️ Paste a valid HS-SYNC code / invite link, or enter your Firebase URL and Room Code.';
            return;
          }

          btn.disabled = true;
          btn.textContent = 'Connecting…';
          statusEl.className = 'qa-parse-status neutral';
          statusEl.textContent = 'Connecting to Family Cloud Sync…';
          try {
            await connectToCloudSync(nextCfg, { pushIfEmpty: true });
            closeModal();
          } catch (err) {
            btn.disabled = false;
            btn.textContent = '☁️ Connect & Sync';
            statusEl.className = 'qa-parse-status warn';
            statusEl.textContent = `⚠️ ${err?.message || 'Could not connect to Cloud Sync.'}`;
          }
        });
      }
    );
  }

  async function persistState(broadcast = true) {
    appState.data.updatedAt = new Date().toISOString();
    saveLocal();
    if (broadcast && appState.broadcastChannel) {
      appState.broadcastChannel.postMessage({ type: 'state-updated', clientId: CLIENT_ID, data: appState.data });
    }
    if (appState.networkMode === 'cloud' && appState.cloudConfig) {
      appState.pendingCloudPush = true;
      clearTimeout(appState.syncTimer);
      appState.syncTimer = setTimeout(async () => {
        try {
          await cloudPushSnapshot(appState.cloudConfig, appState.data);
        } catch (err) {
          console.warn('Cloud sync PUT failed:', err);
          appState.cloudStatus = 'error';
          appState.cloudError = err?.message || 'Cloud sync failed';
          updateSyncBadge();
        }
      }, 180);
    } else if (appState.networkMode === 'lan') {
      clearTimeout(appState.syncTimer);
      appState.syncTimer = setTimeout(async () => {
        try {
          await fetch('/api/state', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ state: appState.data, clientId: CLIENT_ID }),
          });
        } catch (err) {
          console.warn('LAN sync PUT failed:', err);
        }
      }, 120);
    }
  }

  function updateSyncBadge() {
    const card = document.getElementById('sync-status-card');
    const modeLabel = document.getElementById('sync-mode-label');
    const subLabel = document.getElementById('sync-sub-label');
    if (!card || !modeLabel || !subLabel) return;

    if (appState.networkMode === 'cloud' && appState.cloudConfig) {
      card.classList.remove('local');
      card.classList.add('lan');
      const isDefault = isUsingDefaultCloudConfig(appState.cloudConfig);
      modeLabel.textContent = appState.cloudStatus === 'error'
        ? 'Cloud Sync Retrying'
        : (isDefault ? 'Family Auto-Sync' : 'Cloud Live Sync');
      subLabel.textContent = appState.cloudLastSyncedAt
        ? `Synced ${fmtShortTime(appState.cloudLastSyncedAt)}${isDefault ? '' : ` · ${appState.cloudConfig.roomKey}`}`
        : (isDefault ? 'Live across devices' : `Room: ${appState.cloudConfig.roomKey}`);
    } else if (appState.networkMode === 'lan') {
      card.classList.remove('local');
      card.classList.add('lan');
      const count = Math.max(1, appState.networkInfo?.connectedDevices || 1);
      modeLabel.textContent = 'LAN Live Sync';
      subLabel.textContent = `${count} device${count === 1 ? '' : 's'} connected`;
    } else {
      card.classList.remove('lan');
      card.classList.add('local');
      modeLabel.textContent = 'Local Device Mode';
      subLabel.textContent = 'Tap Cloud Sync to share';
    }
  }

  async function initSyncAndData() {
    appState._blueprintJustApplied = false;
    // 1. Check for auto-join Family Cloud Sync link (#cloud=... or ?cloud=...)
    let inviteCloudCfg = null;
    try {
      const hashOrSearch = `${window.location.hash || ''}&${window.location.search || ''}`;
      if (hashOrSearch.includes('cloud=')) {
        inviteCloudCfg = decodeCloudSyncCode(hashOrSearch);
        if (inviteCloudCfg) {
          saveCloudConfig(inviteCloudCfg);
          if (window.history?.replaceState) {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }
      }
    } catch {}

    const savedCloudCfg = inviteCloudCfg || loadCloudConfig();
    let cloudConnected = false;

    if (savedCloudCfg) {
      appState.cloudConfig = savedCloudCfg;
      appState.networkMode = 'cloud';
      appState.cloudStatus = 'connecting';
      try {
        const remote = await cloudFetchSnapshot(savedCloudCfg);
        if (isValidRemoteCloudSnapshot(remote)) {
          appState.data = ensureAuthSchema(remote.state);
          appState.pendingCloudPush = false;
          saveLocal();
        } else {
          appState.data = ensureAuthSchema(loadLocal() || createDefaultHouseholdData());
          await cloudPushSnapshot(savedCloudCfg, appState.data);
        }
        appState.cloudStatus = 'connected';
        appState.cloudLastSyncedAt = new Date().toISOString();
        startCloudLiveStream(savedCloudCfg);
        cloudConnected = true;
      } catch (err) {
        console.warn('Cloud sync initial connect failed, falling back to cached state:', err);
        appState.cloudStatus = 'error';
        appState.cloudError = err?.message || 'Offline — using cached household data';
        const localData = loadLocal();
        appState.pendingCloudPush = Boolean(localData);
        appState.data = ensureAuthSchema(localData || createDefaultHouseholdData());
        startCloudLiveStream(savedCloudCfg);
        cloudConnected = true;
      }
    }

    // 2. If Cloud Sync is not configured, check for HearthScale LAN Server
    if (!cloudConnected) {
      let serverDetected = false;
      if (window.location.protocol.startsWith('http')) {
        try {
          const res = await fetch('/api/health', { cache: 'no-store' });
          if (res.ok) {
            const info = await res.json();
            if (info && info.mode === 'lan-server') {
              serverDetected = true;
              appState.networkMode = 'lan';
              appState.networkInfo = info;
            }
          }
        } catch {
          serverDetected = false;
        }
      }

      if (serverDetected) {
        try {
          const res = await fetch('/api/state', { cache: 'no-store' });
          const payload = await res.json();
          if (payload.exists && payload.state) {
            appState.data = ensureAuthSchema(payload.state);
            saveLocal();
          } else {
            appState.data = ensureAuthSchema(loadLocal() || createDefaultHouseholdData());
            await fetch('/api/state', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ state: appState.data, clientId: CLIENT_ID }),
            });
          }
        } catch {
          appState.data = ensureAuthSchema(loadLocal() || createDefaultHouseholdData());
        }
        connectSse();
      } else {
        appState.networkMode = 'local';
        appState.data = ensureAuthSchema(loadLocal() || createDefaultHouseholdData());
        saveLocal();
      }
    }

    appState.session = loadSession();
    validateSession();
    seedExistingOldAlertsSeen();
    await syncNotificationPermissionState();
    if ((window.location.hash || '').includes('view=partners')) {
      if (canAccessPartnerSpace()) {
        appState.currentView = 'partners';
      } else {
        appState.pendingOpenPartnersView = true;
      }
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }

    if (appState.broadcastChannel) {
      appState.broadcastChannel.onmessage = (event) => {
        if (event.data?.type === 'state-updated' && event.data.clientId !== CLIENT_ID && event.data.data) {
          appState.data = ensureAuthSchema(event.data.data);
          appState._blueprintJustApplied = false;
          validateSession();
          checkIncomingPartnerAlerts({ notify: true });
          renderApp();
        }
      };
    }

    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue);
          if (parsed && parsed.updatedAt !== appState.data?.updatedAt) {
            appState.data = ensureAuthSchema(parsed);
            appState._blueprintJustApplied = false;
            validateSession();
            checkIncomingPartnerAlerts({ notify: true });
            renderApp();
          }
        } catch {}
      }
    });

    // Pull latest cloud state immediately when returning to the app on a phone
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && appState.networkMode === 'cloud' && appState.cloudConfig) {
        syncCloudState({ silent: true });
      }
    });
    window.addEventListener('online', () => {
      if (appState.networkMode === 'cloud' && appState.cloudConfig) {
        syncCloudState({ silent: true });
      }
    });

    if (currentMemberId()) {
      appState.selectedMemberId = currentMemberId();
    } else if (appState.data.members.length > 0 && !appState.selectedMemberId) {
      appState.selectedMemberId = appState.data.members[0].id;
    }

    updateSyncBadge();
    if (appState._blueprintJustApplied) {
      appState._blueprintJustApplied = false;
      persistState();
    }
    checkIncomingPartnerAlerts({ notify: true });
    renderApp();
    if (inviteCloudCfg) {
      showToast(`☁️ Joined Family Cloud Sync (${inviteCloudCfg.roomKey})!`);
    }
  }

  function connectSse() {
    if (appState.eventSource) appState.eventSource.close();
    const es = new EventSource('/api/events');
    appState.eventSource = es;

    es.addEventListener('connected', (e) => {
      try {
        const info = JSON.parse(e.data);
        if (appState.networkInfo) appState.networkInfo.connectedDevices = info.connectedDevices;
        updateSyncBadge();
      } catch {}
    });

    es.addEventListener('state-updated', async (e) => {
      try {
        const info = JSON.parse(e.data);
        if (info.clientId === 'presence') {
          const h = await fetch('/api/health', { cache: 'no-store' }).then((r) => r.json());
          appState.networkInfo = h;
          updateSyncBadge();
          return;
        }
        if (info.clientId === CLIENT_ID) return;
        const res = await fetch('/api/state', { cache: 'no-store' });
        const payload = await res.json();
        if (payload.exists && payload.state) {
          appState.data = ensureAuthSchema(payload.state);
          validateSession();
          saveLocal();
          checkIncomingPartnerAlerts({ notify: true });
          renderApp();
          showToast('Synced update from another family device');
        }
      } catch {}
    });
  }

  /* =========================
     Family Scale Calculations
     ========================= */

  function getMemberById(id) {
    return appState.data.members.find((m) => m.id === id) || null;
  }

  function getMemberName(id) {
    if (id === 'family') return 'Whole Family';
    if (id === 'admin') return getAdminName();
    return getMemberById(id)?.name || 'Unknown';
  }

  function computeMemberMetrics(member) {
    const data = appState.data;
    const id = member.id;

    // 1. Emotional Given vs Taken
    const emotionalGiven = data.emotionalLogs
      .filter((e) => e.giverId === id)
      .reduce((sum, e) => sum + (Number(e.weight) || 0), 0);
    const emotionalTaken = data.emotionalLogs
      .filter((e) => e.receiverId === id)
      .reduce((sum, e) => sum + (Number(e.weight) || 0), 0);
    const emotionalNet = emotionalGiven - emotionalTaken;
    const emotionalTotal = emotionalGiven + emotionalTaken;
    const emotionalRatio = emotionalTotal > 0 ? emotionalGiven / emotionalTotal : 0.5;

    let emotionalStatus = 'Balanced Exchange';
    let emotionalBadge = 'badge-sage';
    if (emotionalTotal === 0) {
      emotionalStatus = 'No Logs Yet';
      emotionalBadge = 'badge-neutral';
    } else if (emotionalNet >= 3) {
      emotionalStatus = 'High Giver · Check In';
      emotionalBadge = 'badge-terracotta';
    } else if (emotionalNet <= -3) {
      emotionalStatus = 'Receiving Extra Care';
      emotionalBadge = 'badge-ochre';
    }

    // 2. Chores, Responsibilities, Obligations & Fulfilling Others' Needs
    const memberChores = data.chores.filter((c) => c.assignedTo === id);
    const completedChores = memberChores.filter((c) => c.status === 'Completed');
    const choreEffortTotal = memberChores.reduce((s, c) => s + (Number(c.effortWeight) || 1), 0);
    const choreEffortDone = completedChores.reduce((s, c) => s + (Number(c.effortWeight) || 1), 0);
    const choreRate = choreEffortTotal > 0 ? Math.round((choreEffortDone / choreEffortTotal) * 100) : 0;

    const respWeightTotal = member.responsibilities.reduce((s, r) => s + (Number(r.weight) || 1), 0);
    const respWeightedSum = member.responsibilities.reduce(
      (s, r) => s + (Number(r.weight) || 1) * (Number(r.consistency) || 0),
      0
    );
    const respConsistency = respWeightTotal > 0 ? Math.round(respWeightedSum / respWeightTotal) : 0;
    const respEffectivePoints = member.responsibilities.reduce(
      (s, r) => s + (Number(r.weight) || 1) * ((Number(r.consistency) || 0) / 100) * 3,
      0
    );

    const obligationHours = member.obligations.reduce((s, o) => s + (Number(o.hoursPerWeek) || 0), 0);

    const othersFulfilled = data.needFulfillments.filter((nf) => nf.helperId === id);
    const othersFulfilledImpact = othersFulfilled.reduce((s, nf) => s + (Number(nf.impact) || 1), 0);
    const othersCareScore = Math.min(100, Math.round((othersFulfilledImpact / 8) * 100));

    const hasFulfillmentData = choreEffortTotal > 0 || respWeightTotal > 0 || othersFulfilledImpact > 0;
    let fulfillmentScore = 0;
    if (hasFulfillmentData) {
      const wChore = choreEffortTotal > 0 ? 0.4 : 0;
      const wResp = respWeightTotal > 0 ? 0.4 : 0;
      const wCare = othersFulfilledImpact > 0 ? 0.2 : 0;
      const wTotal = wChore + wResp + wCare;
      fulfillmentScore = wTotal > 0
        ? Math.round((choreRate * wChore + respConsistency * wResp + othersCareScore * wCare) / wTotal)
        : 0;
    }
    const fulfillmentOutputPoints = Math.round(choreEffortDone * 4 + respEffectivePoints * 2 + othersFulfilledImpact * 3);

    const needsTotal = member.needs.length;
    const needsMet = member.needs.filter((n) => n.status === 'Met').length;
    const needsPartial = member.needs.filter((n) => n.status === 'Partially Met').length;
    const needsUnmet = member.needs.filter((n) => n.status === 'Unmet').length;

    // 3. Goals, Achievements & Reward Points
    const memberGoals = data.goals.filter((g) => g.memberId === id);
    const completedGoals = memberGoals.filter((g) => g.status === 'Completed');
    const earnedFromChores = completedChores.reduce((s, c) => s + (Number(c.rewardPoints) || 0), 0);
    const earnedFromGoals = completedGoals.reduce((s, g) => s + (Number(g.rewardPoints) || 0), 0);
    const pointsSpent = data.redemptions
      .filter((r) => r.memberId === id)
      .reduce((s, r) => s + (Number(r.costPoints) || 0), 0);
    const lifetimePoints = earnedFromChores + earnedFromGoals;
    const availablePoints = Math.max(0, lifetimePoints - pointsSpent);

    // 4. Budget Summary (Parents Real-Life Budget vs Kids Budget Planner)
    const bp = ensureBudgetSchema(data).budgetPlanner;
    let incomeTotal = 0;
    let resourceTotal = 0;
    let budgetMode = isChildMember(member) ? 'kid' : 'parent';
    if (budgetMode === 'kid') {
      const kb = getKidBudget(id);
      const ks = computeKidBudgetSummary(id);
      incomeTotal = kb ? ks.allowance : 0;
      resourceTotal = kb ? ks.totalSpent : 0;
    } else {
      const mData = getParentMonthData(appState.budgetMonth, false);
      if (mData) {
        incomeTotal = roundMoney(
          mData.incomes
            .filter((inc) => inc.memberId === id)
            .reduce((s, inc) => s + (Number(inc.monthlyAmount ?? inc.amount) || 0), 0)
        );
        resourceTotal = roundMoney(
          mData.expenses
            .filter((exp) => exp.memberId === id)
            .reduce((s, exp) => s + (Number(exp.amount) || 0), 0)
        );
      }
    }
    const estLaborHoursMonthly = Math.round((choreEffortDone * 0.75 + respEffectivePoints * 1.1 + othersFulfilledImpact * 0.5) * 4);
    const estLaborValue = Math.round(estLaborHoursMonthly * (Number(data.hourlyHouseholdRate) || 20));
    const effectiveValueIn = incomeTotal;
    const netValue = roundMoney(effectiveValueIn - resourceTotal);
    const coverageRatio = incomeTotal > 0 ? Math.round((resourceTotal / incomeTotal) * 100) : 0;

    return {
      member,
      emotionalGiven,
      emotionalTaken,
      emotionalTotal,
      emotionalNet,
      emotionalRatio,
      emotionalStatus,
      emotionalBadge,
      hasFulfillmentData,
      choresTotal: memberChores.length,
      choresDone: completedChores.length,
      choreEffortDone,
      choreEffortTotal,
      choreRate,
      respConsistency,
      respCount: member.responsibilities.length,
      obligationHours,
      othersFulfilledCount: othersFulfilled.length,
      othersFulfilledImpact,
      fulfillmentScore,
      fulfillmentOutputPoints,
      needsTotal,
      needsMet,
      needsPartial,
      needsUnmet,
      goalsTotal: memberGoals.length,
      goalsDone: completedGoals.length,
      lifetimePoints,
      pointsSpent,
      availablePoints,
      budgetMode,
      incomeTotal,
      resourceTotal,
      estLaborHoursMonthly,
      estLaborValue,
      effectiveValueIn,
      netValue,
      coverageRatio,
    };
  }

  function toMonthlyEquivalent(amount, frequency = 'monthly') {
    const num = Math.max(0, roundMoney(amount));
    if (frequency === 'weekly') return roundMoney((num * 52) / 12);
    if (frequency === 'biweekly') return roundMoney((num * 26) / 12);
    return num;
  }

  function getPeriodLabel(periodType) {
    if (periodType === 'weekly') return 'Weekly';
    if (periodType === 'biweekly') return 'Bi-Weekly';
    return 'Monthly';
  }

  function getParentMonthData(monthKey = appState.budgetMonth, createIfMissing = true) {
    ensureBudgetSchema(appState.data);
    const bp = appState.data.budgetPlanner;
    const key = String(monthKey || localCurrentMonthIso());
    if (!bp.parent.months[key]) {
      if (!createIfMissing) return null;
      const defaults = {};
      for (const cat of bp.parent.categories) {
        defaults[cat.id] = Math.max(0, roundMoney(cat.defaultMonthlyLimit));
      }
      bp.parent.months[key] = {
        incomes: [],
        categoryBudgets: defaults,
        expenses: [],
        bills: [],
      };
    }
    const mObj = bp.parent.months[key];
    if (!Array.isArray(mObj.incomes)) mObj.incomes = [];
    if (!mObj.categoryBudgets || typeof mObj.categoryBudgets !== 'object') mObj.categoryBudgets = {};
    if (!Array.isArray(mObj.expenses)) mObj.expenses = [];
    if (!Array.isArray(mObj.bills)) mObj.bills = [];
    return mObj;
  }

  function getKidBudget(kidId, createIfMissing = true) {
    if (!kidId || !appState.data) return null;
    ensureBudgetSchema(appState.data);
    const bp = appState.data.budgetPlanner;
    if (!bp.kids[kidId]) {
      if (!createIfMissing) return null;
      bp.kids[kidId] = createDefaultKidBudget();
    }
    return bp.kids[kidId];
  }

  function getKidsMonthlyAllowanceTotal() {
    ensureBudgetSchema(appState.data);
    const kids = getChildMembers();
    let total = 0;
    for (const k of kids) {
      const kb = getKidBudget(k.id, false);
      if (!kb) continue;
      total += toMonthlyEquivalent(kb.allowanceAmount, kb.periodType);
    }
    return roundMoney(total);
  }

  function computeParentBudgetSummary(monthKey = appState.budgetMonth) {
    ensureBudgetSchema(appState.data);
    const bp = appState.data.budgetPlanner;
    const mData = getParentMonthData(monthKey, false) || {
      incomes: [],
      categoryBudgets: {},
      expenses: [],
      bills: [],
    };
    const categories = bp.parent.categories;

    const totalIncome = roundMoney(
      mData.incomes.reduce((s, inc) => s + (Number(inc.monthlyAmount ?? inc.amount) || 0), 0)
    );
    const receivedIncome = roundMoney(
      mData.incomes
        .filter((inc) => inc.received)
        .reduce((s, inc) => s + (Number(inc.monthlyAmount ?? inc.amount) || 0), 0)
    );

    // Map category spending from expenses + paid bills
    const spentByCat = {};
    for (const exp of mData.expenses) {
      const cid = exp.categoryId || 'uncategorized';
      spentByCat[cid] = roundMoney((spentByCat[cid] || 0) + (Number(exp.amount) || 0));
    }
    const billsTotal = roundMoney(mData.bills.reduce((s, b) => s + (Number(b.amount) || 0), 0));
    const billsPaidTotal = roundMoney(
      mData.bills.filter((b) => b.paid).reduce((s, b) => s + (Number(b.amount) || 0), 0)
    );
    const billsPaidCount = mData.bills.filter((b) => b.paid).length;
    for (const b of mData.bills) {
      if (b.paid) {
        const cid = b.categoryId || 'uncategorized';
        spentByCat[cid] = roundMoney((spentByCat[cid] || 0) + (Number(b.amount) || 0));
      }
    }

    const categoryRows = categories.map((cat) => {
      const hasOverride = Object.prototype.hasOwnProperty.call(mData.categoryBudgets, cat.id);
      const planned = roundMoney(hasOverride ? mData.categoryBudgets[cat.id] : cat.defaultMonthlyLimit);
      const spent = roundMoney(spentByCat[cat.id] || 0);
      const remaining = roundMoney(planned - spent);
      const pct = planned > 0 ? Math.round((spent / planned) * 100) : (spent > 0 ? 100 : 0);
      const overBudget = spent > planned && (planned > 0 || spent > 0);
      return { ...cat, planned, spent, remaining, pct, overBudget };
    });

    const knownCatIds = new Set(categories.map((c) => c.id));
    let uncategorizedSpent = 0;
    for (const [cid, amt] of Object.entries(spentByCat)) {
      if (!knownCatIds.has(cid)) uncategorizedSpent = roundMoney(uncategorizedSpent + amt);
    }

    const kidsAllowanceMonthly = getKidsMonthlyAllowanceTotal();
    const includeKids = Boolean(bp.includeKidsAllowanceInParentBudget);
    const kidsLineAmount = includeKids ? kidsAllowanceMonthly : 0;

    const categoryPlannedTotal = roundMoney(categoryRows.reduce((s, c) => s + c.planned, 0));
    const categorySpentTotal = roundMoney(categoryRows.reduce((s, c) => s + c.spent, 0) + uncategorizedSpent);

    const totalPlanned = roundMoney(categoryPlannedTotal + kidsLineAmount);
    const totalSpent = roundMoney(categorySpentTotal + kidsLineAmount);
    const leftToBudget = roundMoney(totalIncome - totalPlanned);
    const netCashFlow = roundMoney(totalIncome - totalSpent);
    const spentPctOfIncome = totalIncome > 0 ? Math.round((totalSpent / totalIncome) * 100) : 0;
    const plannedPctOfIncome = totalIncome > 0 ? Math.round((totalPlanned / totalIncome) * 100) : 0;

    const groups = {
      needs: { label: 'Needs', targetPct: 50, planned: kidsLineAmount, spent: kidsLineAmount, color: 'pine' },
      wants: { label: 'Wants', targetPct: 30, planned: 0, spent: 0, color: 'ochre' },
      savings: { label: 'Savings & Debt', targetPct: 20, planned: 0, spent: 0, color: 'indigo' },
    };
    for (const row of categoryRows) {
      const g = groups[row.group] || groups.needs;
      g.planned = roundMoney(g.planned + row.planned);
      g.spent = roundMoney(g.spent + row.spent);
    }
    for (const g of Object.values(groups)) {
      g.plannedPct = totalIncome > 0 ? Math.round((g.planned / totalIncome) * 100) : 0;
      g.spentPct = totalIncome > 0 ? Math.round((g.spent / totalIncome) * 100) : 0;
    }

    const savingsGoals = bp.parent.savingsGoals || [];
    const totalSavingsSaved = roundMoney(savingsGoals.reduce((s, g) => s + (Number(g.currentAmount) || 0), 0));
    const totalSavingsTarget = roundMoney(savingsGoals.reduce((s, g) => s + (Number(g.targetAmount) || 0), 0));

    return {
      monthKey,
      mData,
      totalIncome,
      receivedIncome,
      totalPlanned,
      totalSpent,
      leftToBudget,
      netCashFlow,
      spentPctOfIncome,
      plannedPctOfIncome,
      categoryRows,
      uncategorizedSpent,
      kidsAllowanceMonthly,
      includeKids,
      billsTotal,
      billsPaidTotal,
      billsPaidCount,
      billsCount: mData.bills.length,
      groups,
      savingsGoals,
      totalSavingsSaved,
      totalSavingsTarget,
    };
  }

  function computeKidBudgetSummary(kidId) {
    const kb = getKidBudget(kidId, false) || createDefaultKidBudget();
    const allowance = Math.max(0, roundMoney(kb.allowanceAmount));
    const rolloverSavings = Math.max(0, roundMoney(kb.rolloverSavings));
    const monthlyEquivalent = toMonthlyEquivalent(allowance, kb.periodType);

    const spentByCat = {};
    let needsSpent = 0;
    let wantsSpent = 0;
    for (const p of kb.purchases) {
      const amt = Math.max(0, roundMoney(p.amount));
      const cid = p.categoryId || 'other';
      spentByCat[cid] = roundMoney((spentByCat[cid] || 0) + amt);
      if (p.needOrWant === 'want') wantsSpent = roundMoney(wantsSpent + amt);
      else needsSpent = roundMoney(needsSpent + amt);
    }

    const movedToGoalsThisPeriod = roundMoney(
      kb.savingsTransfers.reduce((s, tr) => s + Math.max(0, roundMoney(tr.amount)), 0)
    );

    const totalPlanned = roundMoney(
      kb.categories.reduce((s, c) => s + Math.max(0, roundMoney(c.plannedAmount)), 0)
    );
    const unassignedToPlan = roundMoney(allowance - totalPlanned);
    const overPlanned = unassignedToPlan < 0 ? roundMoney(Math.abs(unassignedToPlan)) : 0;

    const savingsCat = kb.categories.find((c) => c.kind === 'savings');
    const savingsPlanned = savingsCat ? Math.max(0, roundMoney(savingsCat.plannedAmount)) : 0;
    const totalSavingsPool = roundMoney(savingsPlanned + rolloverSavings);
    const availableSavingsToAssign = Math.max(0, roundMoney(totalSavingsPool - movedToGoalsThisPeriod));

    const categoryRows = kb.categories.map((cat) => {
      const planned = Math.max(0, roundMoney(cat.plannedAmount));
      if (cat.kind === 'savings') {
        const pool = roundMoney(planned + rolloverSavings);
        const used = movedToGoalsThisPeriod;
        const remaining = roundMoney(pool - used);
        const pct = pool > 0 ? Math.min(100, Math.round((used / pool) * 100)) : 0;
        return {
          ...cat,
          planned,
          pool,
          spent: used,
          remaining,
          pct,
          overBudget: false,
        };
      }
      const spent = roundMoney(spentByCat[cat.id] || 0);
      const remaining = roundMoney(planned - spent);
      const pct = planned > 0 ? Math.round((spent / planned) * 100) : (spent > 0 ? 100 : 0);
      const overBudget = spent > planned && spent > 0;
      return {
        ...cat,
        planned,
        pool: planned,
        spent,
        remaining,
        pct,
        overBudget,
      };
    });

    const totalSpent = roundMoney(needsSpent + wantsSpent);
    const totalCashOut = roundMoney(totalSpent + movedToGoalsThisPeriod);
    const cashRemaining = roundMoney(allowance + rolloverSavings - totalCashOut);
    const spendableRemaining = roundMoney(allowance - totalSpent - savingsPlanned);

    const totalSavedInGoals = roundMoney(
      kb.savingsGoals
        .filter((g) => !g.purchased)
        .reduce((s, g) => s + Math.max(0, roundMoney(g.savedAmount)), 0)
    );
    const savingsRatePct = allowance > 0 ? Math.round((savingsPlanned / allowance) * 100) : 0;

    // Educational Coach Checklist & Tips
    const hasAllowance = allowance > 0;
    const stepPlannedAll = hasAllowance && overPlanned === 0 && unassignedToPlan === 0;
    const needCats = categoryRows.filter((c) => c.kind === 'need');
    const stepCoveredNeeds = hasAllowance && needCats.length > 0 && needCats.every((c) => c.planned > 0);
    const stepSavingForWants = hasAllowance && savingsPlanned > 0;
    const overBuckets = categoryRows.filter((c) => c.overBudget);
    const stepStayedOnBudget = hasAllowance && overBuckets.length === 0;

    const coachSteps = [
      { title: '1. Give Every Dollar a Job', done: stepPlannedAll, detail: stepPlannedAll ? 'Every dollar is planned!' : (overPlanned > 0 ? `Over-planned by ${fmtMoney(overPlanned)}` : `${fmtMoney(Math.max(0, unassignedToPlan))} still unassigned`) },
      { title: '2. Cover Needs First', done: stepCoveredNeeds, detail: stepCoveredNeeds ? 'Groceries, hygiene & clothes funded' : 'Plan dollars for each essential bucket' },
      { title: '3. Save for Things I Want', done: stepSavingForWants, detail: stepSavingForWants ? `Saving ${savingsRatePct}% (${fmtMoney(savingsPlanned)})` : 'Set aside money in your Savings bucket' },
      { title: '4. Stay Inside Buckets', done: stepStayedOnBudget, detail: stepStayedOnBudget ? 'All spending buckets on track' : `${overBuckets.length} bucket${overBuckets.length === 1 ? '' : 's'} over plan` },
    ];
    const completedSteps = coachSteps.filter((s) => s.done).length;

    const tips = [];
    if (!hasAllowance) {
      tips.push({
        tone: 'info',
        text: 'Ask a parent to enter your budget amount above to kick off your budgeting plan!',
      });
    } else {
      if (overPlanned > 0) {
        tips.push({
          tone: 'warn',
          text: `You planned ${fmtMoney(overPlanned)} more than your ${fmtMoney(allowance)} budget. Lower one or more buckets until Unassigned is $0 — in real life you can only spend what you have!`,
        });
      } else if (unassignedToPlan > 0) {
        tips.push({
          tone: 'info',
          text: `You have ${fmtMoney(unassignedToPlan)} without a job yet. Try assigning it to Groceries, Personal Hygiene, Clothes, or Saving for Things I Want (or click "Smart Split" to see an example!).`,
        });
      }
      if (!stepCoveredNeeds) {
        const emptyNeedNames = needCats.filter((c) => c.planned <= 0).map((c) => c.name);
        if (emptyNeedNames.length > 0) {
          tips.push({
            tone: 'info',
            text: `Needs come first! Don’t forget to plan a little money for ${emptyNeedNames.join(' & ')} before spending on extras.`,
          });
        }
      }
      if (overBuckets.length > 0) {
        tips.push({
          tone: 'warn',
          text: `Heads up: ${overBuckets.map((b) => b.name).join(', ')} went over budget. That’s a great budgeting lesson — either pause buying there or shift planned dollars from another bucket to stay balanced.`,
        });
      }
      if (stepPlannedAll && stepCoveredNeeds && stepSavingForWants && stepStayedOnBudget) {
        tips.push({
          tone: 'good',
          text: `Awesome budgeting! You covered your needs, stayed inside every bucket, and set aside ${fmtMoney(savingsPlanned)} (${savingsRatePct}%) for things you want.`,
        });
      }
      if (availableSavingsToAssign > 0 && kb.savingsGoals.filter((g) => !g.purchased).length === 0) {
        tips.push({
          tone: 'info',
          text: `You have ${fmtMoney(availableSavingsToAssign)} ready in your Savings bucket! Add something you want below so you can watch your progress grow.`,
        });
      }
    }

    return {
      kb,
      allowance,
      rolloverSavings,
      monthlyEquivalent,
      totalPlanned,
      unassignedToPlan,
      overPlanned,
      savingsPlanned,
      totalSavingsPool,
      movedToGoalsThisPeriod,
      availableSavingsToAssign,
      categoryRows,
      needsSpent,
      wantsSpent,
      totalSpent,
      totalCashOut,
      cashRemaining,
      spendableRemaining,
      totalSavedInGoals,
      savingsRatePct,
      coachSteps,
      completedSteps,
      tips,
      overBuckets,
    };
  }

  function computeFamilySummary() {
    const metrics = appState.data.members.map(computeMemberMetrics);
    const totalFulfillmentOutput = metrics.reduce((s, m) => s + m.fulfillmentOutputPoints, 0);
    for (const m of metrics) {
      m.fulfillmentSharePct = totalFulfillmentOutput > 0 ? Math.round((m.fulfillmentOutputPoints / totalFulfillmentOutput) * 100) : 0;
    }

    const totalEmotionalGiven = metrics.reduce((s, m) => s + m.emotionalGiven, 0);
    const totalEmotionalTaken = metrics.reduce((s, m) => s + m.emotionalTaken, 0);
    const hasEmotionalData = totalEmotionalGiven > 0 || totalEmotionalTaken > 0;
    // Measure emotional equity across members (100% = every member's given equals their taken)
    const totalImbalance = metrics.reduce((s, m) => s + Math.abs(m.emotionalNet), 0);
    const emotionalEquityPct = hasEmotionalData
      ? Math.max(0, Math.round(100 - (totalImbalance / (totalEmotionalGiven * 2)) * 100))
      : 0;

    const activeFulfillmentMetrics = metrics.filter((m) => m.hasFulfillmentData);
    const hasFulfillmentData = activeFulfillmentMetrics.length > 0;
    const avgFulfillmentScore = hasFulfillmentData
      ? Math.round(activeFulfillmentMetrics.reduce((s, m) => s + m.fulfillmentScore, 0) / activeFulfillmentMetrics.length)
      : 0;

    const totalChores = appState.data.chores.length;
    const completedChores = appState.data.chores.filter((c) => c.status === 'Completed').length;

    const totalNeeds = metrics.reduce((s, m) => s + m.needsTotal, 0);
    const metNeeds = metrics.reduce((s, m) => s + m.needsMet, 0);
    const partialNeeds = metrics.reduce((s, m) => s + m.needsPartial, 0);

    const parentBudget = computeParentBudgetSummary(appState.budgetMonth);
    const totalIncome = parentBudget.totalIncome;
    const totalEffectiveValueIn = parentBudget.totalIncome;
    const totalResources = parentBudget.totalSpent;
    const netFamilyValue = parentBudget.netCashFlow;
    const familyCoverageRatio = parentBudget.spentPctOfIncome;

    return {
      metrics,
      totalFulfillmentOutput,
      totalEmotionalGiven,
      totalEmotionalTaken,
      hasEmotionalData,
      emotionalEquityPct,
      hasFulfillmentData,
      avgFulfillmentScore,
      totalChores,
      completedChores,
      totalNeeds,
      metNeeds,
      partialNeeds,
      parentBudget,
      totalIncome,
      totalEffectiveValueIn,
      totalResources,
      netFamilyValue,
      familyCoverageRatio,
    };
  }

  function computePartnerSpaceMetrics(pairKey, memberA, memberB) {
    const space = ensurePartnerSpace(pairKey);
    const logs = space.logs || [];
    const checkIns = space.checkIns || [];
    const wishes = space.wishes || [];
    const notes = space.notes || [];
    const media = space.media || [];
    const photoShoots = space.photoShoots || [];

    const enjoyedWishes = wishes.filter((w) => w.status === 'Enjoyed');

    function getNoteRecipientId(nt) {
      if (nt.recipientId) return nt.recipientId;
      return nt.authorId === memberA.id ? memberB.id : memberA.id;
    }

    let tokensAvailableA = 0;
    let tokensAvailableB = 0;
    let tokensPendingA = 0;
    let tokensPendingB = 0;
    let tokensFulfilledCount = 0;

    for (const nt of notes) {
      if (!nt.token) continue;
      const recip = getNoteRecipientId(nt);
      const rem = Number(nt.token.usesRemaining) || 0;
      const reds = Array.isArray(nt.token.redemptions) ? nt.token.redemptions : [];
      const pending = reds.filter((r) => r.status !== 'Fulfilled').length;
      const fulfilled = reds.filter((r) => r.status === 'Fulfilled').length;
      tokensFulfilledCount += fulfilled;
      if (recip === memberA.id) {
        tokensAvailableA += rem;
        tokensPendingA += pending;
      } else if (recip === memberB.id) {
        tokensAvailableB += rem;
        tokensPendingB += pending;
      }
    }

    function avg(arr) {
      if (!arr.length) return null;
      return arr.reduce((s, v) => s + v, 0) / arr.length;
    }

    function computeForMember(mem) {
      const memCheckIns = checkIns.filter((c) => c.memberId === mem.id);
      const latestCheckIn = memCheckIns[0] || null;
      const notesReceived = notes.filter((n) => getNoteRecipientId(n) === mem.id);
      const wishesEnjoyedForMem = enjoyedWishes.filter((w) => w.authorId === mem.id);

      const trustSamples = [];
      const happinessSamples = [];
      const loveSamples = [];
      const intimacySamples = [];

      // Pulse check-ins (1-10 -> 10-100) weighted strongly (x2) for personal perception
      for (const ci of memCheckIns.slice(0, 6)) {
        trustSamples.push((Number(ci.trust) || 0) * 10, (Number(ci.trust) || 0) * 10);
        happinessSamples.push((Number(ci.happiness) || 0) * 10, (Number(ci.happiness) || 0) * 10);
        loveSamples.push((Number(ci.love) || 0) * 10, (Number(ci.love) || 0) * 10);
        intimacySamples.push((Number(ci.intimacy) || 0) * 10, (Number(ci.intimacy) || 0) * 10);
      }

      // Shared intimate/romantic moments (1-5 -> 20-100)
      for (const lg of logs.slice(0, 12)) {
        trustSamples.push((Number(lg.trustImpact) || 3) * 20);
        happinessSamples.push((Number(lg.happinessImpact) || 3) * 20);
        loveSamples.push((Number(lg.loveImpact) || 3) * 20);
        intimacySamples.push((Number(lg.satisfaction) || 3) * 20);
      }

      // Enjoyed wishes lift happiness & love
      for (let i = 0; i < Math.min(4, wishesEnjoyedForMem.length); i++) {
        happinessSamples.push(95);
        loveSamples.push(95);
      }

      // Received private notes & fulfilled action tokens lift trust, happiness & love
      for (const nt of notesReceived.slice(0, 6)) {
        loveSamples.push(92);
        if (nt.tag === 'Trust') trustSamples.push(95);
        if (nt.tag === 'Desire') intimacySamples.push(92);
        if (nt.token) {
          loveSamples.push(95);
          const fulfilledReds = (nt.token.redemptions || []).filter((r) => r.status === 'Fulfilled').length;
          for (let k = 0; k < Math.min(3, fulfilledReds); k++) {
            trustSamples.push(98);
            happinessSamples.push(98);
            loveSamples.push(98);
          }
        }
      }

      // Media shared for this partner or created together lifts intimacy & love
      const mediaForMem = media.filter((m) => m.forPartnerId === mem.id || m.collection === 'together-videos');
      for (let i = 0; i < Math.min(4, mediaForMem.length); i++) {
        intimacySamples.push(92);
        loveSamples.push(90);
      }
      for (let i = 0; i < Math.min(3, photoShoots.length); i++) {
        intimacySamples.push(94);
        happinessSamples.push(92);
      }

      // Daily Random Q&A answers deepen trust, happiness & love
      const qaDays = Object.values(space.dailyQA?.days || {});
      const partnerMemId = mem.id === memberA.id ? memberB.id : memberA.id;
      const recentQaBoth = qaDays.filter((d) => d?.answers?.[mem.id] && d?.answers?.[partnerMemId]).slice(0, 5);
      for (let i = 0; i < recentQaBoth.length; i++) {
        trustSamples.push(94);
        loveSamples.push(94);
        happinessSamples.push(92);
      }

      const trust = trustSamples.length ? Math.min(100, Math.round(avg(trustSamples))) : null;
      const happiness = happinessSamples.length ? Math.min(100, Math.round(avg(happinessSamples))) : null;
      const love = loveSamples.length ? Math.min(100, Math.round(avg(loveSamples))) : null;
      const intimacy = intimacySamples.length ? Math.min(100, Math.round(avg(intimacySamples))) : null;

      const present = [trust, happiness, love, intimacy].filter((v) => v !== null);
      const overall = present.length ? Math.round(avg(present)) : null;

      return {
        member: mem,
        trust,
        happiness,
        love,
        intimacy,
        overall,
        checkInCount: memCheckIns.length,
        latestCheckIn,
      };
    }

    const a = computeForMember(memberA);
    const b = computeForMember(memberB);

    function combine(vA, vB) {
      const vals = [vA, vB].filter((v) => v !== null);
      return vals.length ? Math.round(avg(vals)) : null;
    }

    // Initiation & Care Balance between Partner A and Partner B
    let aCarePoints = 0;
    let bCarePoints = 0;
    for (const lg of logs) {
      if (lg.initiator === memberA.id) aCarePoints += 2;
      else if (lg.initiator === memberB.id) bCarePoints += 2;
      else {
        aCarePoints += 1;
        bCarePoints += 1;
      }
    }
    for (const nt of notes) {
      const bonus = nt.token ? 1.5 : 1;
      if (nt.authorId === memberA.id) aCarePoints += bonus;
      else if (nt.authorId === memberB.id) bCarePoints += bonus;
      if (nt.token) {
        const fulfilledReds = (nt.token.redemptions || []).filter((r) => r.status === 'Fulfilled').length;
        if (nt.authorId === memberA.id) aCarePoints += fulfilledReds * 1.5;
        else if (nt.authorId === memberB.id) bCarePoints += fulfilledReds * 1.5;
      }
    }
    for (const m of media) {
      if (m.uploadedBy === memberA.id) aCarePoints += 1;
      else if (m.uploadedBy === memberB.id) bCarePoints += 1;
    }
    for (const sh of photoShoots) {
      aCarePoints += 0.75;
      bCarePoints += 0.75;
    }
    for (const w of enjoyedWishes) {
      if (w.authorId === memberB.id) aCarePoints += 1.5;
      else if (w.authorId === memberA.id) bCarePoints += 1.5;
    }
    const qaDaysAll = Object.values(space.dailyQA?.days || {});
    for (const d of qaDaysAll) {
      if (d?.answers?.[memberA.id]?.answer) aCarePoints += 0.75;
      if (d?.answers?.[memberB.id]?.answer) bCarePoints += 0.75;
    }

    const shootPhotosCount = photoShoots.reduce((s, sh) => s + (sh.photos?.length || 0), 0);
    const qaAnsweredDaysCount = getQaAnsweredDaysCount(space);
    const slPlayers = space.sexLifeGame?.players || {};
    const sexLifeAchievementsCount = Object.values(slPlayers).reduce(
      (s, pl) => s + (Array.isArray(pl?.achievements) ? pl.achievements.length : 0),
      0
    );

    return {
      space,
      memberA: a,
      memberB: b,
      trust: combine(a.trust, b.trust),
      happiness: combine(a.happiness, b.happiness),
      love: combine(a.love, b.love),
      intimacy: combine(a.intimacy, b.intimacy),
      overall: combine(a.overall, b.overall),
      hasData: logs.length > 0 || checkIns.length > 0 || wishes.length > 0 || notes.length > 0 || media.length > 0 || photoShoots.length > 0 || qaAnsweredDaysCount > 0 || sexLifeAchievementsCount > 0,
      logsCount: logs.length,
      checkInsCount: checkIns.length,
      wishesOpen: wishes.filter((w) => w.status !== 'Enjoyed').length,
      wishesEnjoyed: enjoyedWishes.length,
      notesCount: notes.length,
      tokensAvailableA,
      tokensAvailableB,
      tokensPendingA,
      tokensPendingB,
      tokensAvailableTotal: tokensAvailableA + tokensAvailableB,
      tokensFulfilledCount,
      mediaCount: media.length,
      shootsCount: photoShoots.length,
      shootPhotosCount,
      vaultTotalCount: media.length + photoShoots.length,
      sexLifeAchievementsCount,
      aCarePoints: Math.round(aCarePoints * 10) / 10,
      bCarePoints: Math.round(bCarePoints * 10) / 10,
    };
  }

  /* =========================
     SVG Balance Scale Renderer
     ========================= */

  function renderBalanceScaleSvg({ leftLabel, leftDisplay, rightLabel, rightDisplay, leftValue, rightValue, leftColor, rightColor }) {
    const l = Math.max(0, Number(leftValue) || 0);
    const r = Math.max(0, Number(rightValue) || 0);
    const total = l + r;
    // Negative angle tilts left pan down (heavier left); positive tilts right pan down (heavier right)
    const ratio = total > 0 ? (r - l) / total : 0;
    const angle = Math.max(-17, Math.min(17, ratio * 24));

    return `
      <svg class="balance-scale-svg" viewBox="0 0 300 145" role="img" aria-label="${esc(leftLabel)} ${esc(leftDisplay)} vs ${esc(rightLabel)} ${esc(rightDisplay)}">
        <!-- Base & Pillar -->
        <path d="M108 134 H192" stroke="#5c3d1e" stroke-width="5" stroke-linecap="round" />
        <path d="M126 134 L150 120 L174 134 Z" fill="#5c3d1e" />
        <line x1="150" y1="36" x2="150" y2="124" stroke="#5c3d1e" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="150" cy="34" r="5" fill="#c89434" />

        <!-- Tilting Beam & Hanging Pans -->
        <g class="scale-beam-group" style="transform: rotate(${angle.toFixed(2)}deg);">
          <line x1="48" y1="52" x2="252" y2="52" stroke="#5c3d1e" stroke-width="4.5" stroke-linecap="round" />
          <circle cx="150" cy="52" r="6" fill="#fbf5e8" stroke="#5c3d1e" stroke-width="3" />

          <!-- Left Pan (counter-rotated slightly for natural hang) -->
          <g transform="translate(56, 52) rotate(${(-angle * 0.85).toFixed(2)})">
            <line x1="0" y1="0" x2="-22" y2="42" stroke="#9e7b44" stroke-width="1.6" />
            <line x1="0" y1="0" x2="22" y2="42" stroke="#9e7b44" stroke-width="1.6" />
            <path d="M-28 42 Q0 58 28 42 Z" fill="${leftColor}" />
            <circle cx="0" cy="0" r="3.2" fill="${leftColor}" />
          </g>

          <!-- Right Pan -->
          <g transform="translate(244, 52) rotate(${(-angle * 0.85).toFixed(2)})">
            <line x1="0" y1="0" x2="-22" y2="42" stroke="#9e7b44" stroke-width="1.6" />
            <line x1="0" y1="0" x2="22" y2="42" stroke="#9e7b44" stroke-width="1.6" />
            <path d="M-28 42 Q0 58 28 42 Z" fill="${rightColor}" />
            <circle cx="0" cy="0" r="3.2" fill="${rightColor}" />
          </g>
        </g>
      </svg>
      <div class="scale-readout-row">
        <div class="scale-side">
          <div class="scale-side-label" style="color:${leftColor};">${esc(leftLabel)}</div>
          <div class="scale-side-val tabular">${esc(leftDisplay)}</div>
        </div>
        <div class="scale-divider"></div>
        <div class="scale-side">
          <div class="scale-side-label" style="color:${rightColor};">${esc(rightLabel)}</div>
          <div class="scale-side-val tabular">${esc(rightDisplay)}</div>
        </div>
      </div>
    `;
  }

  /* =========================
     Modal Infrastructure
     ========================= */

  function openModal(title, htmlContent, onBind, opts = {}) {
    const backdrop = document.getElementById('modal-backdrop');
    const card = backdrop.querySelector('.modal-card');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    if (card) card.classList.toggle('modal-wide', Boolean(opts.wide));
    titleEl.textContent = title;
    bodyEl.innerHTML = htmlContent;
    backdrop.classList.remove('hidden');
    if (onBind) onBind(bodyEl);
  }

  function closeModal() {
    const backdrop = document.getElementById('modal-backdrop');
    if (!backdrop) return;
    backdrop.querySelectorAll('video').forEach((v) => { try { v.pause(); } catch {} });
    const card = backdrop.querySelector('.modal-card');
    if (card) card.classList.remove('modal-wide');
    backdrop.classList.add('hidden');
  }

  function memberOptionsHtml(selectedId = '', includeFamily = false, includeAdmin = false) {
    const opts = [];
    if (includeAdmin) {
      opts.push(`<option value="admin" ${selectedId === 'admin' ? 'selected' : ''}>${esc(getAdminName())} (Admin)</option>`);
    }
    if (includeFamily) {
      opts.push(`<option value="family" ${selectedId === 'family' ? 'selected' : ''}>Whole Family</option>`);
    }
    for (const m of appState.data.members) {
      opts.push(`<option value="${esc(m.id)}" ${selectedId === m.id ? 'selected' : ''}>${esc(m.name)} (${esc(m.role)})</option>`);
    }
    return opts.join('');
  }

  /* =========================
     Sign-In Gate & PIN Modals
     ========================= */

  function renderCategoryPickerHtml({ prefix, selectedCategory = 'Adult', selectedSubcategory = 'Parent / Guardian', selectedPartnerId = '', excludeMemberId = null }) {
    const cat = selectedCategory === 'Child' ? 'Child' : 'Adult';
    const subs = getSubcategoriesFor(cat);
    const sub = subs.includes(selectedSubcategory) ? selectedSubcategory : subs[0];
    const showPartner = cat === 'Adult' && sub === 'Parent / Guardian';
    const eligiblePartners = getEligiblePartnersFor(excludeMemberId);

    return `
      <div class="field">
        <label>Member Type</label>
        <input type="hidden" id="${prefix}-category" value="${esc(cat)}" />
        <div class="category-choice-grid" data-cat-group="${prefix}">
          <button type="button" class="category-choice-card ${cat === 'Adult' ? 'selected' : ''}" data-cat-choice="${prefix}|Adult">
            <span class="category-choice-icon" aria-hidden="true">🧑</span>
            <div>
              <div class="category-choice-title">Adult</div>
              <div class="category-choice-sub">Parent/Guardian, Grandparent, Uncle, Aunt…</div>
            </div>
          </button>
          <button type="button" class="category-choice-card ${cat === 'Child' ? 'selected' : ''}" data-cat-choice="${prefix}|Child">
            <span class="category-choice-icon" aria-hidden="true">🧒</span>
            <div>
              <div class="category-choice-title">Child</div>
              <div class="category-choice-sub">Daughter, Son, Stepchild, Grandchild…</div>
            </div>
          </button>
        </div>
      </div>

      <div class="field">
        <label for="${prefix}-subcategory">Subcategory</label>
        <select id="${prefix}-subcategory" class="select-input" data-subcat-select="${prefix}">
          ${subs.map((s) => `<option value="${esc(s)}" ${s === sub ? 'selected' : ''}>${esc(s)}</option>`).join('')}
        </select>
      </div>

      <div id="${prefix}-partner-wrap" class="partner-field-box ${showPartner ? '' : 'hidden'}">
        <div class="partner-box-title">💞 Partner Selection <span class="badge badge-rose">Parent / Guardian Only</span></div>
        <div class="field" style="margin:0;">
          <label for="${prefix}-partner">Add / Select Partner (Optional)</label>
          <select id="${prefix}-partner" class="select-input">
            <option value="">None / Select Later</option>
            ${eligiblePartners.map((p) => `<option value="${esc(p.id)}" ${selectedPartnerId === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.role)})</option>`).join('')}
          </select>
        </div>
        <p class="partner-box-hint">
          ${eligiblePartners.length === 0
            ? 'No other Adult · Parent / Guardian profiles exist yet. Once your partner signs up as Parent / Guardian, you can select one another.'
            : 'When you and another Parent / Guardian both select one another, a private Knot & Weave space unlocks for the two of you and the Admin.'
          }
        </p>
      </div>
    `;
  }

  function wireCategoryPicker(container, prefix) {
    if (!container) return;
    const catInput = container.querySelector(`#${prefix}-category`);
    const subSelect = container.querySelector(`#${prefix}-subcategory`);
    const partnerWrap = container.querySelector(`#${prefix}-partner-wrap`);
    const partnerSelect = container.querySelector(`#${prefix}-partner`);
    const roleInput = container.querySelector(`#${prefix}-role`);

    function syncPartnerVisibility() {
      const cat = catInput?.value || 'Adult';
      const sub = subSelect?.value || '';
      const eligible = cat === 'Adult' && sub === 'Parent / Guardian';
      if (partnerWrap) partnerWrap.classList.toggle('hidden', !eligible);
      if (!eligible && partnerSelect) partnerSelect.value = '';
    }

    container.querySelectorAll(`[data-cat-choice^="${prefix}|"]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCat = btn.dataset.catChoice.split('|')[1];
        if (catInput) catInput.value = nextCat;
        container.querySelectorAll(`[data-cat-choice^="${prefix}|"]`).forEach((b) => {
          b.classList.toggle('selected', b === btn);
        });
        const subs = getSubcategoriesFor(nextCat);
        if (subSelect) {
          subSelect.innerHTML = subs.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
        }
        if (roleInput && !roleInput.value.trim()) {
          roleInput.placeholder = nextCat === 'Adult' ? 'e.g., Mom, Dad, Guardian, Grandma, Uncle' : 'e.g., Daughter, Son, Older Sister';
        }
        syncPartnerVisibility();
      });
    });

    if (subSelect) {
      subSelect.addEventListener('change', syncPartnerVisibility);
    }
    syncPartnerVisibility();
  }

  function renderAvatarUploadField({
    prefix,
    currentAvatar = null,
    fallbackText = '?',
    bgColor = '#2c6e63',
    textColor = '',
    title = 'Profile Avatar Image',
    hint = 'Shown on your main household profile. Automatically cropped to a crisp square.',
    sanctuary = false,
  }) {
    const hasPhoto = isValidAvatarDataUrl(currentAvatar);
    return `
      <div class="avatar-upload-field ${sanctuary ? 'sanctuary-theme' : ''}" data-avatar-field="${esc(prefix)}">
        <div id="${esc(prefix)}-avatar-preview">
          ${renderAvatarHtml({
            src: currentAvatar,
            fallbackText,
            bgColor,
            textColor,
            size: 'lg',
            sanctuary,
          })}
        </div>
        <div class="avatar-upload-meta">
          <div class="avatar-upload-title">${esc(title)}</div>
          <div class="avatar-upload-hint">${esc(hint)}</div>
          <div class="row" style="gap:8px;margin-top:2px;">
            <label class="btn btn-sm ${sanctuary ? 'btn-rose' : 'btn-secondary'}" style="cursor:pointer;">
              📷 ${hasPhoto ? 'Change Photo' : 'Upload Photo'}
              <input id="${esc(prefix)}-avatar-file" type="file" accept="image/*" style="display:none;" />
            </label>
            <button type="button" id="${esc(prefix)}-avatar-clear" class="btn btn-sm btn-ghost ${hasPhoto ? '' : 'hidden'}">Remove</button>
          </div>
          <input type="hidden" id="${esc(prefix)}-avatar-data" value="${hasPhoto ? esc(currentAvatar) : ''}" />
        </div>
      </div>
    `;
  }

  function wireAvatarUploadField(container, {
    prefix,
    getFallbackText,
    getBgColor,
    textColor = '',
    sanctuary = false,
    onChange = null,
  }) {
    if (!container) return;
    const fileInput = container.querySelector(`#${prefix}-avatar-file`);
    const hiddenInput = container.querySelector(`#${prefix}-avatar-data`);
    const previewEl = container.querySelector(`#${prefix}-avatar-preview`);
    const clearBtn = container.querySelector(`#${prefix}-avatar-clear`);
    const labelEl = fileInput?.closest('label');

    function refreshPreview() {
      const val = hiddenInput?.value || '';
      const valid = isValidAvatarDataUrl(val) ? val : null;
      if (previewEl) {
        previewEl.innerHTML = renderAvatarHtml({
          src: valid,
          fallbackText: typeof getFallbackText === 'function' ? getFallbackText() : '?',
          bgColor: typeof getBgColor === 'function' ? getBgColor() : '#2c6e63',
          textColor,
          size: 'lg',
          sanctuary,
        });
      }
      if (clearBtn) clearBtn.classList.toggle('hidden', !valid);
      if (labelEl) {
        const textNode = Array.from(labelEl.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
        if (textNode) textNode.textContent = valid ? ' 📷 Change Photo ' : ' 📷 Upload Photo ';
      }
      if (typeof onChange === 'function') onChange(valid);
    }

    if (fileInput) {
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await processAvatarImageFile(file);
          if (hiddenInput) hiddenInput.value = dataUrl;
          refreshPreview();
        } catch (err) {
          showToast(err?.message || 'Could not process that image');
        } finally {
          fileInput.value = '';
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (hiddenInput) hiddenInput.value = '';
        refreshPreview();
      });
    }

    return { refreshPreview };
  }

  function openMainAvatarModal(target) {
    if (!target) return;
    const isTargetAdmin = target.type === 'admin';
    if (isTargetAdmin) {
      if (!guardAdmin('updating the Admin avatar')) return;
    } else {
      if (!guardMemberEdit(target.memberId)) return;
    }

    const member = isTargetAdmin ? null : getMemberById(target.memberId);
    if (!isTargetAdmin && !member) return;

    const displayName = isTargetAdmin ? getAdminName() : member.name;
    const currentAvatar = isTargetAdmin ? (appState.data.auth?.admin?.avatar || null) : (member.avatar || null);
    const bgColor = isTargetAdmin ? '#1f2b2a' : (member.color || '#2c6e63');
    const textColor = isTargetAdmin ? '#f2d08b' : '';
    const fallbackText = isTargetAdmin ? '🛡️' : initials(displayName);
    const hasPartnerSanctuary = !isTargetAdmin && Boolean(getMutualPartnerFor(member.id));

    let draftAvatar = currentAvatar;

    openModal(
      `Main Profile Avatar — ${displayName}`,
      `
        <form id="main-avatar-form" class="form-grid">
          <div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 0 4px;">
            <div id="mav-preview">
              ${renderAvatarHtml({
                src: draftAvatar,
                fallbackText,
                bgColor,
                textColor,
                size: 'xl',
                alt: `${displayName} main avatar`,
              })}
            </div>
            <div style="text-align:center;">
              <div style="font-family:var(--font-serif);font-size:1.1rem;font-weight:700;">${esc(displayName)}</div>
              <div style="font-size:0.8rem;color:var(--text-secondary);">Main household profile avatar · visible across family views &amp; sign-in</div>
            </div>
          </div>

          ${hasPartnerSanctuary ? `
            <div style="padding:10px 12px;border-radius:var(--radius-md);background:var(--rose-soft);border:1px solid #e7cfd5;font-size:0.81rem;color:#6e2d3b;">
              💞 <strong>Separate from Knot &amp; Weave:</strong> This image is only for your main family profile. Knot &amp; Weave has its own separate private avatar.
            </div>
          ` : ''}

          <label class="upload-dropzone" style="border-color:var(--border-strong);background:var(--bg-subtle);">
            <div style="font-size:1.35rem;">📷</div>
            <div style="font-weight:700;font-size:0.9rem;">Choose an Avatar Photo</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">PNG, JPG, WebP, or GIF · Center-cropped automatically</div>
            <input id="mav-file" type="file" accept="image/*" style="display:none;" />
          </label>

          <div class="form-actions" style="justify-content:space-between;">
            <button type="button" id="mav-remove-btn" class="btn btn-danger ${draftAvatar ? '' : 'hidden'}">Remove Photo</button>
            <div class="row" style="margin-left:auto;">
              <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
              <button type="submit" class="btn btn-primary">Save Main Avatar</button>
            </div>
          </div>
        </form>
      `,
      (body) => {
        const previewEl = body.querySelector('#mav-preview');
        const fileInput = body.querySelector('#mav-file');
        const removeBtn = body.querySelector('#mav-remove-btn');

        function renderPreview() {
          previewEl.innerHTML = renderAvatarHtml({
            src: draftAvatar,
            fallbackText,
            bgColor,
            textColor,
            size: 'xl',
            alt: `${displayName} main avatar`,
          });
          removeBtn.classList.toggle('hidden', !draftAvatar);
        }

        fileInput.addEventListener('change', async () => {
          const file = fileInput.files?.[0];
          if (!file) return;
          try {
            const nextUrl = await processAvatarImageFile(file);
            if (!isTargetAdmin && member && nextUrl === getActiveSanctuaryAvatarForMember(member.id)) {
              showToast('Your main profile avatar must be different from your Knot & Weave avatar — please choose another photo.');
              return;
            }
            draftAvatar = nextUrl;
            renderPreview();
          } catch (err) {
            showToast(err?.message || 'Could not process avatar image');
          } finally {
            fileInput.value = '';
          }
        });

        removeBtn.addEventListener('click', () => {
          draftAvatar = null;
          renderPreview();
        });

        body.querySelector('#main-avatar-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (isTargetAdmin) {
            ensureAuthSchema(appState.data);
            appState.data.auth.admin.avatar = draftAvatar;
          } else {
            member.avatar = draftAvatar;
          }
          persistState();
          closeModal();
          renderApp();
          showToast(draftAvatar ? `Updated main profile avatar for ${displayName}` : `Removed avatar photo for ${displayName}`);
        });
      }
    );
  }

  function renderAuthGate() {
    const gate = document.getElementById('auth-gate');
    if (!gate || !appState.data) return;

    const adminName = getAdminName();
    const adminHasPin = Boolean(appState.data.auth?.admin?.pinHash);
    const target = appState.authTarget;

    let bodyHtml = '';

    if (appState.authMode === 'signup') {
      const defaultColor = MEMBER_COLORS[appState.data.members.length % MEMBER_COLORS.length];
      bodyHtml = `
        <div class="auth-signup-card">
          <div class="row-between" style="margin-bottom:14px;">
            <div>
              <div style="font-family:var(--font-serif);font-size:1.3rem;font-weight:700;">Sign Up New Family Profile</div>
              <div style="font-size:0.84rem;color:var(--text-secondary);">Choose Adult or Child, pick your subcategory, and set your personal sign-in PIN.</div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" data-auth-back>← Back</button>
          </div>

          ${appState.authError ? `<div class="auth-error" style="margin-bottom:14px;">${esc(appState.authError)}</div>` : ''}

          <form id="auth-signup-form" class="form-grid">
            ${renderAvatarUploadField({
              prefix: 'su',
              currentAvatar: null,
              fallbackText: '?',
              bgColor: defaultColor,
              title: 'Profile Avatar (Optional)',
              hint: 'Upload a photo for your main family profile. You can change it anytime.',
            })}

            <div class="field">
              <label for="su-name">Full Name</label>
              <input id="su-name" class="input" required placeholder="e.g., Jordan Anderson" />
            </div>

            ${renderCategoryPickerHtml({
              prefix: 'su',
              selectedCategory: 'Adult',
              selectedSubcategory: 'Parent / Guardian',
              selectedPartnerId: '',
              excludeMemberId: null,
            })}

            <div class="form-row-2">
              <div class="field">
                <label for="su-role">Custom Family Role / Title (Optional)</label>
                <input id="su-role" class="input" placeholder="Defaults to your subcategory if left blank" />
              </div>
              <div class="field">
                <label for="su-gender">Gender (sets Poke / Purr in Knot &amp; Weave)</label>
                <select id="su-gender" class="select-input">
                  <option value="">Select gender…</option>
                  <option value="female">Female (Purr 🐱)</option>
                  <option value="male">Male (Poke 👉)</option>
                </select>
              </div>
            </div>

            <div class="field">
              <label for="su-color">Badge Color</label>
              <select id="su-color" class="select-input">
                ${MEMBER_COLORS.map((c, idx) => `<option value="${c}" ${defaultColor === c ? 'selected' : ''}>Palette ${idx + 1} (${c})</option>`).join('')}
              </select>
            </div>

            <div class="form-row-2">
              <div class="field">
                <label for="su-pin-1">Create Personal PIN (min 4 chars)</label>
                <input id="su-pin-1" type="password" class="input" minlength="4" maxlength="24" required autocomplete="new-password" placeholder="At least 4 digits or chars" />
              </div>
              <div class="field">
                <label for="su-pin-2">Confirm PIN</label>
                <input id="su-pin-2" type="password" class="input" minlength="4" maxlength="24" required autocomplete="new-password" placeholder="Re-enter PIN" />
              </div>
            </div>

            <div class="form-actions" style="justify-content:space-between;">
              <button type="button" class="btn btn-secondary" data-auth-back>← Profiles</button>
              <button type="submit" class="btn btn-primary">Create Profile &amp; Sign In</button>
            </div>
          </form>
        </div>
      `;
    } else if (!target) {
      bodyHtml = `
        <div>
          <div class="auth-section-label">Household Administration</div>
          <button type="button" class="profile-pick-card admin-card" data-auth-pick="admin">
            <div class="row" style="flex-wrap:nowrap;">
              ${renderAdminAvatar()}
              <div style="min-width:0;flex:1;">
                <div class="profile-pick-name">${esc(adminName)}</div>
                <div class="profile-pick-role">Full control over all members, chores, rewards, finances &amp; access</div>
              </div>
            </div>
            <div class="profile-pick-footer">
              <span class="badge badge-ochre">Admin · Full Control</span>
              <span style="color:#f2d08b;font-weight:600;">${adminHasPin ? '🔒 PIN Protected' : '✨ Set PIN to Activate'}</span>
            </div>
          </button>
        </div>

        <div>
          <div class="auth-section-header">
            <div class="auth-section-label">Personal Member Profiles (Edit Own Profile Only)</div>
            <button type="button" class="btn btn-sm btn-primary" data-auth-signup>+ Sign Up New Profile</button>
          </div>
          ${appState.data.members.length === 0
            ? `<div class="card empty-state">
                No member profiles yet. Click <strong>Sign Up New Profile</strong> above or sign in as <strong>${esc(adminName)}</strong> to add household members.
                <div style="margin-top:12px;">
                  <button type="button" class="btn btn-primary" data-auth-signup>+ Sign Up New Profile</button>
                </div>
              </div>`
            : `<div class="profile-pick-grid">
                ${appState.data.members.map((m) => {
                  const hasPin = Boolean(appState.data.auth?.memberPins?.[m.id]);
                  const catBadgeClass = m.memberCategory === 'Child' ? 'badge-terracotta' : 'badge-pine';
                  return `
                    <button type="button" class="profile-pick-card" data-auth-pick="member|${esc(m.id)}">
                      <div class="row" style="flex-wrap:nowrap;">
                        ${renderMemberAvatar(m)}
                        <div style="min-width:0;flex:1;">
                          <div class="profile-pick-name">${esc(m.name)}</div>
                          <div class="profile-pick-role">${esc(m.role)}</div>
                        </div>
                      </div>
                      <div class="profile-pick-footer">
                        <span class="badge ${catBadgeClass}">${esc(getMemberCategoryBadge(m))}</span>
                        <span style="color:var(--text-secondary);font-weight:600;">${hasPin ? '🔒 PIN Set' : '✨ First-Time Setup'}</span>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>`
          }
        </div>
      `;
    } else {
      const isTargetAdmin = target.type === 'admin';
      const mem = isTargetAdmin ? null : getMemberById(target.memberId);
      const displayName = isTargetAdmin ? adminName : (mem?.name || 'Member');
      const displayRole = isTargetAdmin ? 'Full Household Control' : (mem?.role || 'Personal Profile');
      const existingHash = getProfilePinHash(target);
      const needsSetup = !existingHash;

      bodyHtml = `
        <div class="auth-pin-card">
          <div class="row" style="margin-bottom:16px;flex-wrap:nowrap;">
            ${isTargetAdmin
              ? renderAdminAvatar({ size: 'lg', dark: true })
              : renderMemberAvatar(mem, { size: 'lg', fallbackName: displayName })
            }
            <div style="min-width:0;">
              <div style="font-family:var(--font-serif);font-size:1.25rem;font-weight:700;">${esc(displayName)}</div>
              <div style="font-size:0.84rem;color:var(--text-secondary);">${esc(displayRole)}</div>
              <div style="margin-top:4px;display:flex;gap:6px;flex-wrap:wrap;">
                <span class="badge ${isTargetAdmin ? 'badge-ochre' : 'badge-pine'}">
                  ${isTargetAdmin ? 'Admin · All Household Data' : esc(getMemberCategoryBadge(mem))}
                </span>
              </div>
            </div>
          </div>

          ${appState.authError ? `<div class="auth-error" style="margin-bottom:14px;">${esc(appState.authError)}</div>` : ''}

          <form id="auth-pin-form" class="form-grid">
            ${needsSetup ? `
              <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">
                ${isTargetAdmin
                  ? 'Create an Admin PIN (at least 4 characters or digits) to protect full household controls.'
                  : 'Create your personal PIN (at least 4 characters or digits) so only you and the Household Admin can update your profile.'
                }
              </p>
              <div class="field">
                <label for="auth-pin-1">${isTargetAdmin ? 'New Admin PIN' : 'Create Personal PIN'}</label>
                <input id="auth-pin-1" type="password" class="input" minlength="4" maxlength="24" required autocomplete="new-password" placeholder="At least 4 digits or characters" />
              </div>
              <div class="field">
                <label for="auth-pin-2">Confirm PIN</label>
                <input id="auth-pin-2" type="password" class="input" minlength="4" maxlength="24" required autocomplete="new-password" placeholder="Re-enter PIN" />
              </div>
              <div class="form-actions" style="justify-content:space-between;">
                <button type="button" class="btn btn-secondary" data-auth-back>← Profiles</button>
                <button type="submit" class="btn btn-primary">Set PIN &amp; Sign In</button>
              </div>
            ` : `
              <div class="field">
                <label for="auth-pin-login">Enter PIN</label>
                <input id="auth-pin-login" type="password" class="input" required autocomplete="current-password" placeholder="Enter your PIN" />
              </div>
              ${!isTargetAdmin
                ? `<p style="margin:0;font-size:0.8rem;color:var(--text-muted);">Forgot your PIN? Ask <strong>${esc(adminName)}</strong> to reset it under Profiles &amp; Access.</p>`
                : ''
              }
              <div class="form-actions" style="justify-content:space-between;">
                <button type="button" class="btn btn-secondary" data-auth-back>← Profiles</button>
                <button type="submit" class="btn btn-primary">Sign In</button>
              </div>
            `}
          </form>
        </div>
      `;
    }

    gate.innerHTML = `
      <div class="auth-container">
        <div class="auth-header">
          <div class="auth-logo-wrap">
            <img src="icons/logo.jpg" alt="HearthScale" class="auth-logo-img" />
          </div>
          <h1 class="auth-title">${esc(appState.data.familyName)}</h1>
          <p class="auth-subtitle">HearthScale · ${appState.authMode === 'signup' ? 'Create your family member profile' : 'Choose your profile to sign in or sign up'}</p>
        </div>
        ${bodyHtml}
        <div class="auth-cloud-strip">
          ${appState.networkMode === 'cloud' && appState.cloudConfig ? `
            <div class="row" style="gap:8px;">
              <span class="badge badge-sage">${appState.cloudStatus === 'error' ? '☁️ Auto-Sync Cached' : '☁️ Auto-Sync Active'}</span>
              <span style="font-size:0.8rem;color:var(--text-secondary);">
                ${isUsingDefaultCloudConfig(appState.cloudConfig)
                  ? 'All profiles &amp; updates sync automatically across phones — no family code needed.'
                  : `Room: <strong>${esc(appState.cloudConfig.roomKey)}</strong>`
                }
              </span>
            </div>
            <div class="row" style="gap:6px;">
              ${!window.Capacitor ? `<a href="download.html" class="btn btn-sm btn-secondary">📲 Get APK</a>` : ''}
              <button type="button" class="btn btn-sm btn-secondary" data-auth-join-cloud>${isUsingDefaultCloudConfig(appState.cloudConfig) ? 'Advanced' : 'Switch Sync Room'}</button>
            </div>
          ` : `
            <div style="font-size:0.81rem;color:var(--text-secondary);">
              <strong>Cloud Sync is currently paused on this device.</strong> Reconnect anytime with one tap — no family code needed.
            </div>
            <div class="row" style="gap:6px;">
              ${!window.Capacitor ? `<a href="download.html" class="btn btn-sm btn-secondary">📲 Get APK</a>` : ''}
              <button type="button" class="btn btn-sm btn-primary" data-auth-reconnect-default>☁️ Enable Family Auto-Sync</button>
              <button type="button" class="btn btn-sm btn-secondary" data-auth-join-cloud>Custom Room</button>
            </div>
          `}
        </div>
      </div>
    `;

    if (appState.authMode === 'signup') {
      wireCategoryPicker(gate, 'su');
      const suNameInput = gate.querySelector('#su-name');
      const suColorSelect = gate.querySelector('#su-color');
      const suAvatarCtl = wireAvatarUploadField(gate, {
        prefix: 'su',
        getFallbackText: () => initials(suNameInput?.value || '?'),
        getBgColor: () => suColorSelect?.value || MEMBER_COLORS[0],
      });
      suNameInput?.addEventListener('input', () => suAvatarCtl?.refreshPreview());
      suColorSelect?.addEventListener('change', () => suAvatarCtl?.refreshPreview());
    }

    const focusInput = gate.querySelector('#su-name, #auth-pin-login, #auth-pin-1');
    if (focusInput) setTimeout(() => focusInput.focus(), 10);
  }

  function openChangePinModal() {
    if (!appState.session) return;
    const target = appState.session;
    const profileKey = target.type === 'admin' ? 'admin' : target.memberId;
    const existingHash = getProfilePinHash(target);
    const label = target.type === 'admin' ? getAdminName() : getMemberName(target.memberId);

    openModal(
      `Change PIN — ${label}`,
      `
        <form id="change-pin-form" class="form-grid">
          ${existingHash ? `
            <div class="field">
              <label for="cp-current">Current PIN</label>
              <input id="cp-current" type="password" class="input" required autocomplete="current-password" />
            </div>
          ` : ''}
          <div class="field">
            <label for="cp-new">New PIN (min 4 characters)</label>
            <input id="cp-new" type="password" class="input" minlength="4" maxlength="24" required autocomplete="new-password" />
          </div>
          <div class="field">
            <label for="cp-confirm">Confirm New PIN</label>
            <input id="cp-confirm" type="password" class="input" minlength="4" maxlength="24" required autocomplete="new-password" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Update PIN</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#change-pin-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (existingHash) {
            const cur = body.querySelector('#cp-current').value;
            if (hashPin(profileKey, cur) !== existingHash) {
              showToast('Current PIN is incorrect');
              return;
            }
          }
          const nextPin = body.querySelector('#cp-new').value;
          const confirmPin = body.querySelector('#cp-confirm').value;
          if (nextPin.length < 4) {
            showToast('PIN must be at least 4 characters');
            return;
          }
          if (nextPin !== confirmPin) {
            showToast('New PIN entries do not match');
            return;
          }
          setProfilePinHash(target, hashPin(profileKey, nextPin));
          persistState();
          closeModal();
          renderApp();
          showToast('PIN updated successfully');
        });
      }
    );
  }

  function openAdminSetPinModal(memberId) {
    if (!guardAdmin('setting member PINs')) return;
    const member = getMemberById(memberId);
    if (!member) return;

    openModal(
      `Set Personal PIN — ${member.name}`,
      `
        <form id="admin-pin-form" class="form-grid">
          <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">
            Set a new personal sign-in PIN for <strong>${esc(member.name)}</strong>. They can change it later from their own profile.
          </p>
          <div class="field">
            <label for="ap-new">New PIN (min 4 characters)</label>
            <input id="ap-new" type="password" class="input" minlength="4" maxlength="24" required autocomplete="new-password" />
          </div>
          <div class="field">
            <label for="ap-confirm">Confirm PIN</label>
            <input id="ap-confirm" type="password" class="input" minlength="4" maxlength="24" required autocomplete="new-password" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Save Member PIN</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#admin-pin-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const nextPin = body.querySelector('#ap-new').value;
          const confirmPin = body.querySelector('#ap-confirm').value;
          if (nextPin.length < 4) return showToast('PIN must be at least 4 characters');
          if (nextPin !== confirmPin) return showToast('PIN entries do not match');
          setProfilePinHash({ type: 'member', memberId: member.id }, hashPin(member.id, nextPin));
          persistState();
          closeModal();
          renderApp();
          showToast(`Updated personal PIN for ${member.name}`);
        });
      }
    );
  }

  /* =========================
     Entity Creation / Edit Modals
     ========================= */

  function openMemberModal(existingMember = null) {
    const isEdit = Boolean(existingMember);
    if (isEdit) {
      if (!guardMemberEdit(existingMember.id)) return;
    } else {
      if (!guardAdmin('adding family members')) return;
    }
    const defaultColor = existingMember?.color || MEMBER_COLORS[appState.data.members.length % MEMBER_COLORS.length];
    const initCat = existingMember?.memberCategory || 'Adult';
    const initSub = existingMember?.memberSubcategory || getSubcategoriesFor(initCat)[0];
    const initPartnerId = existingMember?.partnerSelectionId || '';

    openModal(
      isEdit ? `Edit ${existingMember.name}` : 'Add Family Member',
      `
        <form id="member-form" class="form-grid">
          ${renderAvatarUploadField({
            prefix: 'mf',
            currentAvatar: existingMember?.avatar || null,
            fallbackText: initials(existingMember?.name || '?'),
            bgColor: defaultColor,
            title: 'Main Profile Avatar',
            hint: isEdit && getMutualPartnerFor(existingMember.id)
              ? 'Shown across your family profile & sign-in. Knot & Weave has its own separate private avatar.'
              : 'Shown on your main family profile across the household.',
          })}

          <div class="field">
            <label for="mf-name">Full Name</label>
            <input id="mf-name" class="input" required value="${esc(existingMember?.name || '')}" placeholder="e.g., Alex Anderson" />
          </div>

          ${renderCategoryPickerHtml({
            prefix: 'mf',
            selectedCategory: initCat,
            selectedSubcategory: initSub,
            selectedPartnerId: initPartnerId,
            excludeMemberId: existingMember?.id || null,
          })}

          <div class="form-row-2">
            <div class="field">
              <label for="mf-role">Family Role / Title</label>
              <input id="mf-role" class="input" value="${esc(existingMember?.role || '')}" placeholder="Defaults to subcategory if left blank" />
            </div>
            <div class="field">
              <label for="mf-gender">Gender (sets Poke / Purr in Knot &amp; Weave)</label>
              <select id="mf-gender" class="select-input">
                <option value="" ${!existingMember?.gender ? 'selected' : ''}>Not specified</option>
                <option value="female" ${existingMember?.gender === 'female' ? 'selected' : ''}>Female (Purr 🐱)</option>
                <option value="male" ${existingMember?.gender === 'male' ? 'selected' : ''}>Male (Poke 👉)</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="mf-color">Badge Color</label>
            <select id="mf-color" class="select-input">
              ${MEMBER_COLORS.map((c, idx) => `<option value="${c}" ${defaultColor === c ? 'selected' : ''}>Palette ${idx + 1} (${c})</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="mf-bio">Role Description &amp; Context</label>
            <textarea id="mf-bio" class="textarea" placeholder="Key ways this person contributes, daily context, or notes...">${esc(existingMember?.bio || '')}</textarea>
          </div>
          ${!isEdit ? `
            <div class="field">
              <label for="mf-pin">Initial Personal Sign-In PIN (Optional)</label>
              <input id="mf-pin" type="password" class="input" minlength="4" maxlength="24" autocomplete="new-password" placeholder="Leave blank so they can create their own PIN on first sign-in" />
            </div>
          ` : ''}
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Add Member'}</button>
          </div>
        </form>
      `,
      (body) => {
        wireCategoryPicker(body, 'mf');
        const mfNameInput = body.querySelector('#mf-name');
        const mfColorSelect = body.querySelector('#mf-color');
        const mfAvatarCtl = wireAvatarUploadField(body, {
          prefix: 'mf',
          getFallbackText: () => initials(mfNameInput?.value || '?'),
          getBgColor: () => mfColorSelect?.value || defaultColor,
        });
        mfNameInput?.addEventListener('input', () => mfAvatarCtl?.refreshPreview());
        mfColorSelect?.addEventListener('change', () => mfAvatarCtl?.refreshPreview());

        body.querySelector('#member-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const name = body.querySelector('#mf-name').value.trim();
          const memberCategory = body.querySelector('#mf-category').value === 'Child' ? 'Child' : 'Adult';
          const memberSubcategory = body.querySelector('#mf-subcategory').value || getSubcategoriesFor(memberCategory)[0];
          const roleRaw = body.querySelector('#mf-role').value.trim();
          const role = roleRaw || memberSubcategory;
          const genderRaw = body.querySelector('#mf-gender')?.value || '';
          const gender = genderRaw === 'female' || genderRaw === 'male' ? genderRaw : '';
          const color = body.querySelector('#mf-color').value;
          const bio = body.querySelector('#mf-bio').value.trim();
          const rawAvatar = body.querySelector('#mf-avatar-data')?.value || '';
          const avatar = isValidAvatarDataUrl(rawAvatar) ? rawAvatar : null;
          const partnerSelectionId = (memberCategory === 'Adult' && memberSubcategory === 'Parent / Guardian')
            ? (body.querySelector('#mf-partner')?.value || null)
            : null;
          if (!name) return;

          let unlockedPartnerName = null;

          if (isEdit) {
            if (!guardMemberEdit(existingMember.id)) return;
            if (avatar && avatar === getActiveSanctuaryAvatarForMember(existingMember.id)) {
              showToast('Your main profile avatar must be different from your Knot & Weave avatar — please choose another photo.');
              return;
            }
            existingMember.name = name;
            existingMember.role = role;
            existingMember.gender = gender;
            existingMember.memberCategory = memberCategory;
            existingMember.memberSubcategory = memberSubcategory;
            existingMember.ageGroup = memberCategory;
            existingMember.color = color;
            existingMember.avatar = avatar;
            existingMember.bio = bio;
            if (!isParentGuardian(existingMember)) {
              existingMember.partnerSelectionId = null;
              clearStalePartnerReferences(existingMember.id);
            } else {
              const res = setMemberPartnerSelection(existingMember, partnerSelectionId);
              if (res.mutualUnlocked && res.partner) unlockedPartnerName = res.partner.name;
            }
            if (unlockedPartnerName) {
              showToast(`💞 Partner link confirmed with ${unlockedPartnerName}! Knot & Weave unlocked.`);
            } else {
              showToast(`Updated ${name}`);
            }
          } else {
            if (!guardAdmin('adding family members')) return;
            const initialPin = body.querySelector('#mf-pin')?.value || '';
            if (initialPin && initialPin.length < 4) {
              showToast('Initial PIN must be at least 4 characters (or leave blank)');
              return;
            }
            const created = {
              id: uid('m'),
              name,
              role,
              gender,
              memberCategory,
              memberSubcategory,
              ageGroup: memberCategory,
              partnerSelectionId: null,
              color,
              avatar,
              bio,
              responsibilities: [],
              obligations: [],
              needs: [],
            };
            appState.data.members.push(created);
            if (isParentGuardian(created) && partnerSelectionId) {
              const res = setMemberPartnerSelection(created, partnerSelectionId);
              if (res.mutualUnlocked && res.partner) unlockedPartnerName = res.partner.name;
            }
            if (initialPin) {
              setProfilePinHash({ type: 'member', memberId: created.id }, hashPin(created.id, initialPin));
            }
            appState.selectedMemberId = created.id;
            if (unlockedPartnerName) {
              showToast(`Added ${name} & unlocked Knot & Weave with ${unlockedPartnerName}!`);
            } else {
              showToast(`Added ${name} to the family`);
            }
          }
          persistState();
          closeModal();
          renderApp();
        });
      }
    );
  }

  function openResponsibilityModal(memberId) {
    if (!guardMemberEdit(memberId)) return;
    const member = getMemberById(memberId);
    if (!member) return;
    openModal(
      `Add Responsibility — ${member.name}`,
      `
        <form id="resp-form" class="form-grid">
          <div class="field">
            <label for="rf-title">Ongoing Responsibility</label>
            <input id="rf-title" class="input" required placeholder="e.g., Cook weeknight dinners, Manage bill payments" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="rf-freq">Frequency</label>
              <select id="rf-freq" class="select-input">
                <option>Daily</option>
                <option selected>Weekly</option>
                <option>Biweekly</option>
                <option>Monthly</option>
                <option>Ongoing</option>
              </select>
            </div>
            <div class="field">
              <label for="rf-weight">Household Impact Weight (1–5)</label>
              <input id="rf-weight" type="number" min="1" max="5" value="3" class="input" required />
            </div>
          </div>
          <div class="field">
            <label for="rf-consistency">Current Consistency (<span id="rf-cons-val">90</span>%)</label>
            <input id="rf-consistency" type="range" min="0" max="100" step="5" value="90" style="width:100%;" />
          </div>
          <div class="field">
            <label for="rf-notes">Notes</label>
            <input id="rf-notes" class="input" placeholder="Schedule or shared details" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Add Responsibility</button>
          </div>
        </form>
      `,
      (body) => {
        const range = body.querySelector('#rf-consistency');
        const out = body.querySelector('#rf-cons-val');
        range.addEventListener('input', () => { out.textContent = range.value; });
        body.querySelector('#resp-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardMemberEdit(member.id)) return;
          member.responsibilities.push({
            id: uid('r'),
            title: body.querySelector('#rf-title').value.trim(),
            frequency: body.querySelector('#rf-freq').value,
            weight: Number(body.querySelector('#rf-weight').value) || 3,
            consistency: Number(range.value) || 0,
            notes: body.querySelector('#rf-notes').value.trim(),
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Responsibility added');
        });
      }
    );
  }

  function openObligationModal(memberId) {
    if (!guardMemberEdit(memberId)) return;
    const member = getMemberById(memberId);
    if (!member) return;
    openModal(
      `Add Obligation — ${member.name}`,
      `
        <form id="ob-form" class="form-grid">
          <div class="field">
            <label for="of-title">Obligation / Fixed Commitment</label>
            <input id="of-title" class="input" required placeholder="e.g., Full-time job, High school & homework, Elder care" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="of-cat">Category</label>
              <select id="of-cat" class="select-input">
                <option>Work</option>
                <option>School</option>
                <option>Care</option>
                <option>Financial</option>
                <option>Medical</option>
                <option>Community</option>
              </select>
            </div>
            <div class="field">
              <label for="of-hours">Hours per Week</label>
              <input id="of-hours" type="number" min="1" max="100" value="10" class="input" required />
            </div>
          </div>
          <div class="field">
            <label for="of-notes">Notes</label>
            <input id="of-notes" class="input" placeholder="Schedule or context" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Add Obligation</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#ob-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardMemberEdit(member.id)) return;
          member.obligations.push({
            id: uid('o'),
            title: body.querySelector('#of-title').value.trim(),
            category: body.querySelector('#of-cat').value,
            hoursPerWeek: Number(body.querySelector('#of-hours').value) || 0,
            notes: body.querySelector('#of-notes').value.trim(),
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Obligation added');
        });
      }
    );
  }

  function openNeedModal(defaultMemberId = null) {
    if (appState.data.members.length === 0) return showToast('Add a family member first');
    const me = currentMemberId();
    const chosenId = isAdmin()
      ? (defaultMemberId || (appState.focusMemberId !== 'all' ? appState.focusMemberId : appState.data.members[0].id))
      : me;
    if (!guardMemberEdit(chosenId)) return;

    openModal(
      isAdmin() ? 'Add Member Need' : 'Add Personal Need',
      `
        <form id="need-form" class="form-grid">
          <div class="field">
            <label for="nf-member">Whose Need Is This?</label>
            ${isAdmin()
              ? `<select id="nf-member" class="select-input">${memberOptionsHtml(chosenId)}</select>`
              : `<input class="input" value="${esc(getMemberName(me))} (Your Profile)" disabled /><input id="nf-member" type="hidden" value="${esc(me)}" />`
            }
          </div>
          <div class="field">
            <label for="nf-title">Need Description</label>
            <input id="nf-title" class="input" required placeholder="e.g., Quiet study time, Help with bedtime routine, Weekly encouragement" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="nf-cat">Category</label>
              <select id="nf-cat" class="select-input">
                <option>Emotional</option>
                <option>Practical</option>
                <option>Time &amp; Space</option>
                <option>Physical</option>
                <option>Financial</option>
              </select>
            </div>
            <div class="field">
              <label for="nf-prio">Priority</label>
              <select id="nf-prio" class="select-input">
                <option>High</option>
                <option selected>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="nf-status">Current Fulfillment Status</label>
            <select id="nf-status" class="select-input">
              <option>Unmet</option>
              <option selected>Partially Met</option>
              <option>Met</option>
            </select>
          </div>
          <div class="field">
            <label for="nf-notes">Helpful Context</label>
            <input id="nf-notes" class="input" placeholder="How can other family members help fulfill this?" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Save Need</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#need-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const targetId = isAdmin() ? body.querySelector('#nf-member').value : currentMemberId();
          if (!guardMemberEdit(targetId)) return;
          const member = getMemberById(targetId);
          if (!member) return;
          member.needs.push({
            id: uid('n'),
            title: body.querySelector('#nf-title').value.trim(),
            category: body.querySelector('#nf-cat').value,
            priority: body.querySelector('#nf-prio').value,
            status: body.querySelector('#nf-status').value,
            notes: body.querySelector('#nf-notes').value.trim(),
          });
          persistState();
          closeModal();
          renderApp();
          showToast(`Added need for ${member.name}`);
        });
      }
    );
  }

  function openFulfillNeedModal({ helperId = null, recipientId = null, needId = null } = {}) {
    if (appState.data.members.length === 0) return showToast('Add a family member first');
    const me = currentMemberId();
    const defaultHelper = isAdmin()
      ? (helperId || (appState.focusMemberId !== 'all' ? appState.focusMemberId : appState.data.members[0].id))
      : me;
    const otherMember = appState.data.members.find((m) => m.id !== defaultHelper) || appState.data.members[0];
    const defaultRecipient = recipientId || otherMember.id;

    openModal(
      'Log Fulfilling Another Member’s Need',
      `
        <form id="fulfill-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="ff-helper">Who Fulfilled the Need?</label>
              ${isAdmin()
                ? `<select id="ff-helper" class="select-input">${memberOptionsHtml(defaultHelper)}</select>`
                : `<input class="input" value="${esc(getMemberName(me))} (You)" disabled /><input id="ff-helper" type="hidden" value="${esc(me)}" />`
              }
            </div>
            <div class="field">
              <label for="ff-recipient">Whose Need Was Fulfilled?</label>
              <select id="ff-recipient" class="select-input">${memberOptionsHtml(defaultRecipient, true)}</select>
            </div>
          </div>
          <div class="field">
            <label for="ff-need">Link to Specific Listed Need (Optional)</label>
            <select id="ff-need" class="select-input"></select>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="ff-cat">Support Category</label>
              <select id="ff-cat" class="select-input">
                <option>Practical</option>
                <option>Emotional</option>
                <option>Care</option>
                <option>Quality Time</option>
                <option>Financial</option>
              </select>
            </div>
            <div class="field">
              <label for="ff-impact">Impact Weight (1–5)</label>
              <input id="ff-impact" type="number" min="1" max="5" value="3" class="input" required />
            </div>
          </div>
          <div class="field">
            <label for="ff-desc">What Did They Do?</label>
            <textarea id="ff-desc" class="textarea" required placeholder="e.g., Covered dinner dishes so they could rest, drove to practice, listened through a tough day..."></textarea>
          </div>
          <label id="ff-mark-met-wrap" class="toggle-label">
            <input id="ff-mark-met" type="checkbox" ${isAdmin() ? 'checked' : ''} />
            <span>Mark the linked need as "Met"</span>
          </label>
          <label class="toggle-label">
            <input id="ff-also-emotional" type="checkbox" />
            <span>Also count on the Emotional Given / Taken scale</span>
          </label>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Record Fulfillment</button>
          </div>
        </form>
      `,
      (body) => {
        const recipSel = body.querySelector('#ff-recipient');
        const needSel = body.querySelector('#ff-need');
        const catSel = body.querySelector('#ff-cat');
        const alsoEmot = body.querySelector('#ff-also-emotional');
        const markMetWrap = body.querySelector('#ff-mark-met-wrap');
        const markMetInput = body.querySelector('#ff-mark-met');

        function refreshNeeds() {
          const m = getMemberById(recipSel.value);
          const opts = ['<option value="">— General / Unlisted Need —</option>'];
          if (m) {
            for (const n of m.needs) {
              opts.push(`<option value="${esc(n.id)}" ${n.id === needId ? 'selected' : ''}>${esc(n.title)} [${esc(n.status)}]</option>`);
            }
          }
          needSel.innerHTML = opts.join('');
          const allowMarkMet = canEditMember(recipSel.value);
          markMetWrap.classList.toggle('hidden', !allowMarkMet);
          if (!allowMarkMet) markMetInput.checked = false;
          if (needId && m) {
            const matched = m.needs.find((n) => n.id === needId);
            if (matched && matched.category === 'Emotional') {
              catSel.value = 'Emotional';
              alsoEmot.checked = true;
            }
          }
        }

        recipSel.addEventListener('change', refreshNeeds);
        catSel.addEventListener('change', () => {
          if (catSel.value === 'Emotional') alsoEmot.checked = true;
        });
        refreshNeeds();

        body.querySelector('#fulfill-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const helper = isAdmin() ? body.querySelector('#ff-helper').value : currentMemberId();
          const recipient = recipSel.value;
          const linkedNeedId = needSel.value || null;
          const category = catSel.value;
          const impact = Number(body.querySelector('#ff-impact').value) || 3;
          const description = body.querySelector('#ff-desc').value.trim();

          appState.data.needFulfillments.unshift({
            id: uid('nf'),
            helperId: helper,
            recipientId: recipient,
            needId: linkedNeedId,
            category,
            description,
            impact,
            date: todayIso(),
          });

          if (linkedNeedId && markMetInput.checked && canEditMember(recipient)) {
            const rm = getMemberById(recipient);
            const targetNeed = rm?.needs.find((n) => n.id === linkedNeedId);
            if (targetNeed) targetNeed.status = 'Met';
          }

          if (alsoEmot.checked && recipient !== 'family' && helper !== recipient) {
            appState.data.emotionalLogs.unshift({
              id: uid('el'),
              giverId: helper,
              receiverId: recipient,
              category: 'Comfort & Care',
              weight: impact,
              note: description,
              date: todayIso(),
              createdBy: isAdmin() ? 'admin' : helper,
            });
          }

          persistState();
          closeModal();
          renderApp();
          showToast('Need fulfillment recorded!');
        });
      }
    );
  }

  function openEmotionalLogModal(defaultGiverId = null) {
    if (appState.data.members.length < 2) return showToast('Add at least 2 family members to log emotional exchanges');
    const me = currentMemberId();
    const giver = isAdmin()
      ? (defaultGiverId || (appState.focusMemberId !== 'all' ? appState.focusMemberId : appState.data.members[0].id))
      : me;
    const otherMembers = appState.data.members.filter((m) => m.id !== giver);
    const receiver = (otherMembers[0] || appState.data.members[0]).id;

    openModal(
      'Log Emotional Support (Given / Taken)',
      `
        <form id="emot-form" class="form-grid">
          ${isAdmin() ? `
            <div class="form-row-2">
              <div class="field">
                <label for="ef-giver">Emotional Support Given By</label>
                <select id="ef-giver" class="select-input">${memberOptionsHtml(giver)}</select>
              </div>
              <div class="field">
                <label for="ef-receiver">Received (Taken) By</label>
                <select id="ef-receiver" class="select-input">${memberOptionsHtml(receiver)}</select>
              </div>
            </div>
          ` : `
            <div class="form-row-2">
              <div class="field">
                <label for="ef-direction">Your Role (${esc(getMemberName(me))})</label>
                <select id="ef-direction" class="select-input">
                  <option value="gave">I gave emotional support to...</option>
                  <option value="received">I received emotional support from...</option>
                </select>
              </div>
              <div class="field">
                <label for="ef-other">Family Member</label>
                <select id="ef-other" class="select-input">
                  ${otherMembers.map((m) => `<option value="${esc(m.id)}">${esc(m.name)} (${esc(m.role)})</option>`).join('')}
                </select>
              </div>
            </div>
          `}
          <div class="form-row-2">
            <div class="field">
              <label for="ef-cat">Type of Emotional Support</label>
              <select id="ef-cat" class="select-input">
                <option>Listening &amp; Empathy</option>
                <option>Encouragement</option>
                <option>Patience &amp; Grace</option>
                <option>Comfort &amp; Care</option>
                <option>Conflict Resolution</option>
                <option>Quality Presence</option>
              </select>
            </div>
            <div class="field">
              <label for="ef-weight">Emotional Weight (1–5)</label>
              <input id="ef-weight" type="number" min="1" max="5" value="3" class="input" required />
            </div>
          </div>
          <div class="field">
            <label for="ef-note">What Happened?</label>
            <textarea id="ef-note" class="textarea" required placeholder="e.g., Listened patiently after a rough day, mediated an argument calmly..."></textarea>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Log Exchange</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#emot-form').addEventListener('submit', (e) => {
          e.preventDefault();
          let giverId;
          let receiverId;
          if (isAdmin()) {
            giverId = body.querySelector('#ef-giver').value;
            receiverId = body.querySelector('#ef-receiver').value;
          } else {
            const dir = body.querySelector('#ef-direction').value;
            const otherId = body.querySelector('#ef-other').value;
            giverId = dir === 'gave' ? me : otherId;
            receiverId = dir === 'gave' ? otherId : me;
          }
          if (giverId === receiverId) {
            showToast('Giver and receiver should be two different members');
            return;
          }
          appState.data.emotionalLogs.unshift({
            id: uid('el'),
            giverId,
            receiverId,
            category: body.querySelector('#ef-cat').value,
            weight: Number(body.querySelector('#ef-weight').value) || 3,
            note: body.querySelector('#ef-note').value.trim(),
            date: todayIso(),
            createdBy: isAdmin() ? 'admin' : me,
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Emotional scale updated');
        });
      }
    );
  }

  function openChoreModal(defaultMemberId = null) {
    if (appState.data.members.length === 0) return showToast('Add a family member first');
    const me = currentMemberId();
    const assigned = isAdmin()
      ? (defaultMemberId || (appState.focusMemberId !== 'all' ? appState.focusMemberId : appState.data.members[0].id))
      : me;
    if (!guardMemberEdit(assigned)) return;

    openModal(
      isAdmin() ? 'Assign Chore or Household Work' : 'Add Personal Chore or Work Task',
      `
        <form id="chore-form" class="form-grid">
          <div class="field">
            <label for="cf-title">Chore / Work Task</label>
            <input id="cf-title" class="input" required placeholder="e.g., Unload dishwasher, Mow front yard, Organize pantry" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="cf-assigned">Assigned To</label>
              ${isAdmin()
                ? `<select id="cf-assigned" class="select-input">${memberOptionsHtml(assigned)}</select>`
                : `<input class="input" value="${esc(getMemberName(me))} (Your Profile)" disabled /><input id="cf-assigned" type="hidden" value="${esc(me)}" />`
              }
            </div>
            <div class="field">
              <label for="cf-by">Assigned By</label>
              ${isAdmin()
                ? `<select id="cf-by" class="select-input">${memberOptionsHtml('admin', false, true)}</select>`
                : `<input class="input" value="${esc(getMemberName(me))} (Self)" disabled /><input id="cf-by" type="hidden" value="${esc(me)}" />`
              }
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="cf-freq">Frequency</label>
              <select id="cf-freq" class="select-input">
                <option>Daily</option>
                <option selected>Weekly</option>
                <option>Biweekly</option>
                <option>One-time</option>
              </select>
            </div>
            <div class="field">
              <label for="cf-due">Due Date</label>
              <input id="cf-due" type="date" class="input" value="${todayIso()}" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="cf-effort">Effort Weight (1–5)</label>
              <input id="cf-effort" type="number" min="1" max="5" value="3" class="input" required />
            </div>
            <div class="field">
              <label for="cf-points">Completion Reward Points</label>
              <input id="cf-points" type="number" min="0" max="500" value="25" class="input" required />
            </div>
          </div>
          <div class="field">
            <label for="cf-notes">Instructions / Notes</label>
            <input id="cf-notes" class="input" placeholder="Any helpful details" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isAdmin() ? 'Assign Chore' : 'Add Task'}</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#chore-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const assignedTo = isAdmin() ? body.querySelector('#cf-assigned').value : currentMemberId();
          const assignedBy = isAdmin() ? body.querySelector('#cf-by').value : currentMemberId();
          if (!guardMemberEdit(assignedTo)) return;
          appState.data.chores.unshift({
            id: uid('c'),
            title: body.querySelector('#cf-title').value.trim(),
            assignedTo,
            assignedBy,
            frequency: body.querySelector('#cf-freq').value,
            dueDate: body.querySelector('#cf-due').value || todayIso(),
            effortWeight: Number(body.querySelector('#cf-effort').value) || 2,
            rewardPoints: Number(body.querySelector('#cf-points').value) || 0,
            status: 'Pending',
            completedAt: null,
            notes: body.querySelector('#cf-notes').value.trim(),
          });
          persistState();
          closeModal();
          renderApp();
          showToast(isAdmin() ? 'Chore assigned' : 'Task added to your profile');
        });
      }
    );
  }

  function openGoalModal(defaultMemberId = null) {
    if (appState.data.members.length === 0) return showToast('Add a family member first');
    const me = currentMemberId();
    const chosenId = isAdmin()
      ? (defaultMemberId || (appState.focusMemberId !== 'all' ? appState.focusMemberId : appState.data.members[0].id))
      : me;
    if (!guardMemberEdit(chosenId)) return;

    openModal(
      isAdmin() ? 'Add Goal or Achievement' : 'Add Personal Goal',
      `
        <form id="goal-form" class="form-grid">
          <div class="field">
            <label for="gf-member">Family Member</label>
            ${isAdmin()
              ? `<select id="gf-member" class="select-input">${memberOptionsHtml(chosenId)}</select>`
              : `<input class="input" value="${esc(getMemberName(me))} (Your Profile)" disabled /><input id="gf-member" type="hidden" value="${esc(me)}" />`
            }
          </div>
          <div class="field">
            <label for="gf-title">Goal Title</label>
            <input id="gf-title" class="input" required placeholder="e.g., Save $500 emergency buffer, Finish reading challenge" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="gf-cat">Category</label>
              <select id="gf-cat" class="select-input">
                <option>Personal</option>
                <option>Family</option>
                <option>Academic &amp; Work</option>
                <option>Health</option>
                <option>Financial</option>
              </select>
            </div>
            <div class="field">
              <label for="gf-points">Completion Reward Points</label>
              <input id="gf-points" type="number" min="0" max="1000" value="60" class="input" required />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="gf-progress">Initial Progress (%)</label>
              <input id="gf-progress" type="number" min="0" max="100" value="0" class="input" />
            </div>
            <div class="field">
              <label for="gf-date">Target Date</label>
              <input id="gf-date" type="date" class="input" value="${todayIso()}" />
            </div>
          </div>
          <div class="field">
            <label for="gf-notes">Milestone Notes</label>
            <input id="gf-notes" class="input" placeholder="How will completion be celebrated?" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Create Goal</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#goal-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const targetId = isAdmin() ? body.querySelector('#gf-member').value : currentMemberId();
          if (!guardMemberEdit(targetId)) return;
          const progress = Math.min(100, Math.max(0, Number(body.querySelector('#gf-progress').value) || 0));
          appState.data.goals.unshift({
            id: uid('g'),
            memberId: targetId,
            title: body.querySelector('#gf-title').value.trim(),
            category: body.querySelector('#gf-cat').value,
            progress,
            rewardPoints: Number(body.querySelector('#gf-points').value) || 0,
            targetDate: body.querySelector('#gf-date').value || todayIso(),
            status: progress >= 100 ? 'Completed' : 'Active',
            completedAt: progress >= 100 ? todayIso() : null,
            notes: body.querySelector('#gf-notes').value.trim(),
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Goal added');
        });
      }
    );
  }

  function openRewardModal() {
    if (!guardAdmin('adding household rewards')) return;
    openModal(
      'Add Family Reward',
      `
        <form id="reward-form" class="form-grid">
          <div class="field">
            <label for="rwf-title">Reward Title</label>
            <input id="rwf-title" class="input" required placeholder="e.g., Choose Sunday Brunch, Extra Allowance, Night Off Dishes" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="rwf-cat">Reward Type</label>
              <select id="rwf-cat" class="select-input">
                <option>Privilege</option>
                <option>Chore Pass</option>
                <option>Outing</option>
                <option>Treat</option>
                <option>Allowance</option>
              </select>
            </div>
            <div class="field">
              <label for="rwf-cost">Points Cost</label>
              <input id="rwf-cost" type="number" min="5" max="5000" value="50" class="input" required />
            </div>
          </div>
          <div class="field">
            <label for="rwf-desc">Description</label>
            <input id="rwf-desc" class="input" placeholder="Details about how this reward works" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Add Reward</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#reward-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardAdmin('adding household rewards')) return;
          appState.data.rewards.push({
            id: uid('rw'),
            title: body.querySelector('#rwf-title').value.trim(),
            category: body.querySelector('#rwf-cat').value,
            costPoints: Number(body.querySelector('#rwf-cost').value) || 25,
            description: body.querySelector('#rwf-desc').value.trim(),
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Added to Reward Catalog');
        });
      }
    );
  }

  /* =========================
     Budget Planner Modals (Parents & Kids)
     ========================= */

  function parentEarnerOptionsHtml(selectedId = 'shared') {
    const adults = getAdultMembers();
    const opts = [`<option value="shared" ${selectedId === 'shared' ? 'selected' : ''}>Shared Household</option>`];
    for (const m of adults) {
      opts.push(`<option value="${esc(m.id)}" ${selectedId === m.id ? 'selected' : ''}>${esc(m.name)}</option>`);
    }
    return opts.join('');
  }

  function openParentIncomeModal(existing = null) {
    if (!guardParentBudget('adding or editing household income')) return;
    const cur = appState.data.currency || '$';
    const isEdit = Boolean(existing);
    const defaultMember = existing?.memberId || (currentMemberId() && !isChildMember(currentMember()) ? currentMemberId() : 'shared');
    const freq = existing?.frequency || 'monthly';

    openModal(
      isEdit ? 'Edit Monthly Income Source' : `Add Income — ${fmtMonthLabel(appState.budgetMonth)}`,
      `
        <form id="p-inc-form" class="form-grid">
          <div class="field">
            <label for="pi-title">Income Source</label>
            <input id="pi-title" class="input" required value="${esc(existing?.title || '')}" placeholder="e.g., Paycheck, Side Work, Child Tax Credit, Bonus" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pi-member">Earner / Account</label>
              <select id="pi-member" class="select-input">${parentEarnerOptionsHtml(defaultMember)}</select>
            </div>
            <div class="field">
              <label for="pi-freq">Pay Frequency</label>
              <select id="pi-freq" class="select-input">
                <option value="monthly" ${freq === 'monthly' ? 'selected' : ''}>Monthly (Exact for month)</option>
                <option value="biweekly" ${freq === 'biweekly' ? 'selected' : ''}>Bi-Weekly (Every 2 weeks)</option>
                <option value="weekly" ${freq === 'weekly' ? 'selected' : ''}>Weekly</option>
                <option value="onetime" ${freq === 'onetime' ? 'selected' : ''}>One-Time This Month</option>
              </select>
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pi-amount" id="pi-amount-label">Amount per Pay (${esc(cur)})</label>
              <input id="pi-amount" type="number" min="0" step="0.01" class="input" required value="${existing ? roundMoney(existing.amount) : ''}" placeholder="e.g., 2400" />
            </div>
            <div class="field">
              <label for="pi-monthly-preview">Monthly Budget Credit</label>
              <input id="pi-monthly-preview" class="input tabular" disabled value="${existing ? fmtMoney(existing.monthlyAmount ?? existing.amount) : fmtMoney(0)}" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pi-date">Pay Date</label>
              <input id="pi-date" type="date" class="input" value="${esc(existing?.date || localTodayIso())}" />
            </div>
            <div class="field" style="justify-content:flex-end;">
              <label class="toggle-label" style="padding:10px 0;">
                <input id="pi-received" type="checkbox" ${existing ? (existing.received ? 'checked' : '') : 'checked'} />
                <span>Already received this month</span>
              </label>
            </div>
          </div>
          <div class="field">
            <label for="pi-notes">Notes (optional)</label>
            <input id="pi-notes" class="input" value="${esc(existing?.notes || '')}" placeholder="e.g., Net take-home after taxes" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Save Income'}</button>
          </div>
        </form>
      `,
      (body) => {
        const freqEl = body.querySelector('#pi-freq');
        const amtEl = body.querySelector('#pi-amount');
        const previewEl = body.querySelector('#pi-monthly-preview');
        const labelEl = body.querySelector('#pi-amount-label');

        function syncPreview() {
          const f = freqEl.value;
          const raw = Math.max(0, roundMoney(amtEl.value));
          const monthly = toMonthlyEquivalent(raw, f);
          labelEl.textContent = f === 'monthly'
            ? `Monthly Take-Home (${cur})`
            : f === 'biweekly'
              ? `Each Bi-Weekly Paycheck (${cur})`
              : f === 'weekly'
                ? `Each Weekly Paycheck (${cur})`
                : `One-Time Amount (${cur})`;
          previewEl.value = fmtMoney(monthly);
        }
        freqEl.addEventListener('change', syncPreview);
        amtEl.addEventListener('input', syncPreview);
        syncPreview();

        body.querySelector('#p-inc-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardParentBudget('saving household income')) return;
          const mData = getParentMonthData(appState.budgetMonth, true);
          const f = freqEl.value;
          const rawAmt = Math.max(0, roundMoney(amtEl.value));
          const monthlyAmt = toMonthlyEquivalent(rawAmt, f);
          const entry = {
            id: existing?.id || uid('inc'),
            title: body.querySelector('#pi-title').value.trim(),
            memberId: body.querySelector('#pi-member').value,
            frequency: f,
            amount: rawAmt,
            monthlyAmount: monthlyAmt,
            received: body.querySelector('#pi-received').checked,
            date: body.querySelector('#pi-date').value || localTodayIso(),
            notes: body.querySelector('#pi-notes').value.trim(),
          };
          if (isEdit) {
            const idx = mData.incomes.findIndex((x) => x.id === existing.id);
            if (idx >= 0) mData.incomes[idx] = entry;
            else mData.incomes.push(entry);
          } else {
            mData.incomes.push(entry);
          }
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Income updated' : 'Income added to parent budget');
        });
      }
    );
  }

  function openParentCategoryModal(existing = null) {
    if (!guardParentBudget('editing parent budget categories')) return;
    const cur = appState.data.currency || '$';
    const isEdit = Boolean(existing);
    const mData = getParentMonthData(appState.budgetMonth, false);
    const currentMonthLimit = existing
      ? (mData && Object.prototype.hasOwnProperty.call(mData.categoryBudgets, existing.id)
        ? mData.categoryBudgets[existing.id]
        : existing.defaultMonthlyLimit)
      : 0;

    openModal(
      isEdit ? 'Edit Budget Category' : 'Add Budget Category',
      `
        <form id="p-cat-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="pc-name">Category Name</label>
              <input id="pc-name" class="input" required value="${esc(existing?.name || '')}" placeholder="e.g., Childcare, Pet Care, Subscriptions" />
            </div>
            <div class="field">
              <label for="pc-icon">Emoji Icon</label>
              <input id="pc-icon" class="input" maxlength="4" value="${esc(existing?.icon || '📁')}" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pc-group">Budget Group (50/30/20)</label>
              <select id="pc-group" class="select-input">
                <option value="needs" ${(!existing || existing.group === 'needs') ? 'selected' : ''}>Needs (Essentials)</option>
                <option value="wants" ${existing?.group === 'wants' ? 'selected' : ''}>Wants (Lifestyle &amp; Fun)</option>
                <option value="savings" ${existing?.group === 'savings' ? 'selected' : ''}>Savings &amp; Debt Payoff</option>
              </select>
            </div>
            <div class="field">
              <label for="pc-limit">Monthly Planned Limit (${esc(cur)})</label>
              <input id="pc-limit" type="number" min="0" step="1" class="input" required value="${roundMoney(currentMonthLimit)}" />
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Category' : 'Add Category'}</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#p-cat-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardParentBudget('saving budget category')) return;
          ensureBudgetSchema(appState.data);
          const cats = appState.data.budgetPlanner.parent.categories;
          const mObj = getParentMonthData(appState.budgetMonth, true);
          const limit = Math.max(0, roundMoney(body.querySelector('#pc-limit').value));
          const payload = {
            id: existing?.id || uid('pc'),
            name: body.querySelector('#pc-name').value.trim(),
            icon: body.querySelector('#pc-icon').value.trim() || '📁',
            group: body.querySelector('#pc-group').value,
            defaultMonthlyLimit: limit,
          };
          if (isEdit) {
            const idx = cats.findIndex((c) => c.id === existing.id);
            if (idx >= 0) cats[idx] = payload;
          } else {
            cats.push(payload);
          }
          mObj.categoryBudgets[payload.id] = limit;
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Category updated' : 'Category added');
        });
      }
    );
  }

  function openParentExpenseModal(defaultCatId = null, existing = null) {
    if (!guardParentBudget('logging household expenses')) return;
    ensureBudgetSchema(appState.data);
    const cats = appState.data.budgetPlanner.parent.categories;
    const cur = appState.data.currency || '$';
    const isEdit = Boolean(existing);
    const chosenCat = existing?.categoryId || defaultCatId || cats[0]?.id || '';
    const defaultMember = existing?.memberId || (currentMemberId() && !isChildMember(currentMember()) ? currentMemberId() : 'shared');

    openModal(
      isEdit ? 'Edit Expense' : `Log Expense — ${fmtMonthLabel(appState.budgetMonth)}`,
      `
        <form id="p-exp-form" class="form-grid">
          <div class="field">
            <label for="pe-title">Description / Store</label>
            <input id="pe-title" class="input" required value="${esc(existing?.title || '')}" placeholder="e.g., Trader Joe’s groceries, Gas station, Electric bill" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pe-cat">Category</label>
              <select id="pe-cat" class="select-input">
                ${cats.map((c) => `<option value="${esc(c.id)}" ${c.id === chosenCat ? 'selected' : ''}>${esc(c.icon)} ${esc(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="pe-amount">Amount (${esc(cur)})</label>
              <input id="pe-amount" type="number" min="0.01" step="0.01" class="input" required value="${existing ? roundMoney(existing.amount) : ''}" placeholder="e.g., 84.50" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pe-member">Paid By</label>
              <select id="pe-member" class="select-input">${parentEarnerOptionsHtml(defaultMember)}</select>
            </div>
            <div class="field">
              <label for="pe-date">Date</label>
              <input id="pe-date" type="date" class="input" value="${esc(existing?.date || localTodayIso())}" />
            </div>
          </div>
          <div class="field">
            <label for="pe-notes">Notes (optional)</label>
            <input id="pe-notes" class="input" value="${esc(existing?.notes || '')}" placeholder="Optional receipt details" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Expense' : 'Log Expense'}</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#p-exp-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardParentBudget('saving household expense')) return;
          const mData = getParentMonthData(appState.budgetMonth, true);
          const entry = {
            id: existing?.id || uid('exp'),
            title: body.querySelector('#pe-title').value.trim(),
            categoryId: body.querySelector('#pe-cat').value,
            memberId: body.querySelector('#pe-member').value,
            amount: Math.max(0, roundMoney(body.querySelector('#pe-amount').value)),
            date: body.querySelector('#pe-date').value || localTodayIso(),
            notes: body.querySelector('#pe-notes').value.trim(),
          };
          if (isEdit) {
            const idx = mData.expenses.findIndex((x) => x.id === existing.id);
            if (idx >= 0) mData.expenses[idx] = entry;
            else mData.expenses.push(entry);
          } else {
            mData.expenses.unshift(entry);
          }
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Expense updated' : 'Expense logged');
        });
      }
    );
  }

  function openParentBillModal(existing = null) {
    if (!guardParentBudget('managing recurring bills')) return;
    ensureBudgetSchema(appState.data);
    const cats = appState.data.budgetPlanner.parent.categories;
    const cur = appState.data.currency || '$';
    const isEdit = Boolean(existing);
    const chosenCat = existing?.categoryId || cats[0]?.id || '';

    openModal(
      isEdit ? 'Edit Monthly Bill' : `Add Bill — ${fmtMonthLabel(appState.budgetMonth)}`,
      `
        <form id="p-bill-form" class="form-grid">
          <div class="field">
            <label for="pb-title">Bill Name</label>
            <input id="pb-title" class="input" required value="${esc(existing?.title || '')}" placeholder="e.g., Rent / Mortgage, Electric, Internet, Car Insurance" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pb-cat">Budget Category</label>
              <select id="pb-cat" class="select-input">
                ${cats.map((c) => `<option value="${esc(c.id)}" ${c.id === chosenCat ? 'selected' : ''}>${esc(c.icon)} ${esc(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="pb-amount">Amount (${esc(cur)})</label>
              <input id="pb-amount" type="number" min="0" step="0.01" class="input" required value="${existing ? roundMoney(existing.amount) : ''}" placeholder="e.g., 145.00" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pb-due">Due Day of Month (1–31)</label>
              <input id="pb-due" type="number" min="1" max="31" class="input" value="${existing?.dueDay || 1}" />
            </div>
            <div class="field" style="justify-content:flex-end;">
              <label class="toggle-label" style="padding:10px 0;">
                <input id="pb-autopay" type="checkbox" ${existing?.autopay ? 'checked' : ''} />
                <span>Auto-pay enabled</span>
              </label>
            </div>
          </div>
          <label class="toggle-label">
            <input id="pb-paid" type="checkbox" ${existing?.paid ? 'checked' : ''} />
            <span>Mark as already paid for ${esc(fmtMonthLabel(appState.budgetMonth))}</span>
          </label>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Bill' : 'Add Bill'}</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#p-bill-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardParentBudget('saving recurring bill')) return;
          const mData = getParentMonthData(appState.budgetMonth, true);
          const paid = body.querySelector('#pb-paid').checked;
          const entry = {
            id: existing?.id || uid('bill'),
            title: body.querySelector('#pb-title').value.trim(),
            categoryId: body.querySelector('#pb-cat').value,
            amount: Math.max(0, roundMoney(body.querySelector('#pb-amount').value)),
            dueDay: Math.max(1, Math.min(31, Number(body.querySelector('#pb-due').value) || 1)),
            autopay: body.querySelector('#pb-autopay').checked,
            paid,
            paidDate: paid ? (existing?.paidDate || localTodayIso()) : null,
          };
          if (isEdit) {
            const idx = mData.bills.findIndex((b) => b.id === existing.id);
            if (idx >= 0) mData.bills[idx] = entry;
            else mData.bills.push(entry);
          } else {
            mData.bills.push(entry);
          }
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Bill updated' : 'Bill added');
        });
      }
    );
  }

  function openParentSavingsGoalModal(existing = null) {
    if (!guardParentBudget('managing household savings goals')) return;
    const cur = appState.data.currency || '$';
    const isEdit = Boolean(existing);
    const chosenIcon = existing?.icon || '🛡️';

    openModal(
      isEdit ? 'Edit Savings / Sinking Fund' : 'New Household Savings / Sinking Fund',
      `
        <form id="p-sav-form" class="form-grid">
          <div class="field">
            <label for="ps-title">Goal / Fund Name</label>
            <input id="ps-title" class="input" required value="${esc(existing?.title || '')}" placeholder="e.g., Emergency Fund, Family Vacation, Car Repairs" />
          </div>
          <div class="field">
            <label>Icon</label>
            <div class="row" style="gap:6px;">
              ${PARENT_SAVINGS_ICONS.map((ic) => `
                <label style="cursor:pointer;">
                  <input type="radio" name="ps-icon" value="${esc(ic)}" ${ic === chosenIcon ? 'checked' : ''} style="display:none;" />
                  <span class="badge ${ic === chosenIcon ? 'badge-pine' : 'badge-neutral'} ps-icon-chip" data-icon-val="${esc(ic)}" style="font-size:1.15rem;padding:6px 10px;">${esc(ic)}</span>
                </label>
              `).join('')}
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="ps-target">Target Amount (${esc(cur)})</label>
              <input id="ps-target" type="number" min="1" step="1" class="input" required value="${existing ? roundMoney(existing.targetAmount) : ''}" placeholder="e.g., 5000" />
            </div>
            <div class="field">
              <label for="ps-current">Saved So Far (${esc(cur)})</label>
              <input id="ps-current" type="number" min="0" step="0.01" class="input" value="${existing ? roundMoney(existing.currentAmount) : 0}" />
            </div>
          </div>
          <div class="field">
            <label for="ps-monthly">Monthly Savings Target (${esc(cur)})</label>
            <input id="ps-monthly" type="number" min="0" step="1" class="input" value="${existing ? roundMoney(existing.monthlyTarget) : 0}" placeholder="e.g., 250" />
          </div>
          <div class="field">
            <label for="ps-notes">Notes (optional)</label>
            <input id="ps-notes" class="input" value="${esc(existing?.notes || '')}" placeholder="e.g., 3 months of essential bills" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Fund' : 'Create Fund'}</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelectorAll('.ps-icon-chip').forEach((chip) => {
          chip.addEventListener('click', () => {
            body.querySelectorAll('.ps-icon-chip').forEach((c) => {
              c.classList.remove('badge-pine');
              c.classList.add('badge-neutral');
            });
            chip.classList.remove('badge-neutral');
            chip.classList.add('badge-pine');
          });
        });

        body.querySelector('#p-sav-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardParentBudget('saving household savings goal')) return;
          ensureBudgetSchema(appState.data);
          const list = appState.data.budgetPlanner.parent.savingsGoals;
          const icon = body.querySelector('input[name="ps-icon"]:checked')?.value || '🛡️';
          const entry = {
            id: existing?.id || uid('psg'),
            title: body.querySelector('#ps-title').value.trim(),
            icon,
            targetAmount: Math.max(1, roundMoney(body.querySelector('#ps-target').value)),
            currentAmount: Math.max(0, roundMoney(body.querySelector('#ps-current').value)),
            monthlyTarget: Math.max(0, roundMoney(body.querySelector('#ps-monthly').value)),
            notes: body.querySelector('#ps-notes').value.trim(),
          };
          if (isEdit) {
            const idx = list.findIndex((g) => g.id === existing.id);
            if (idx >= 0) list[idx] = entry;
          } else {
            list.push(entry);
          }
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Savings fund updated' : 'Savings fund created');
        });
      }
    );
  }

  function openParentSavingsContributionModal(goalId) {
    if (!guardParentBudget('adding a savings contribution')) return;
    ensureBudgetSchema(appState.data);
    const goal = appState.data.budgetPlanner.parent.savingsGoals.find((g) => g.id === goalId);
    if (!goal) return;
    const cur = appState.data.currency || '$';
    const remaining = Math.max(0, roundMoney(goal.targetAmount - goal.currentAmount));

    openModal(
      `Add Contribution — ${goal.title}`,
      `
        <form id="p-sav-contrib-form" class="form-grid">
          <div class="budget-check-preview">
            Current progress: <strong>${fmtMoney(goal.currentAmount)}</strong> of <strong>${fmtMoney(goal.targetAmount)}</strong> (${fmtMoney(remaining)} left to goal)
          </div>
          <div class="field">
            <label for="psc-amount">Contribution Amount (${esc(cur)})</label>
            <input id="psc-amount" type="number" min="0.01" step="0.01" class="input" required value="${goal.monthlyTarget > 0 ? roundMoney(goal.monthlyTarget) : ''}" placeholder="e.g., 200" />
          </div>
          <label class="toggle-label">
            <input id="psc-log-exp" type="checkbox" checked />
            <span>Also log as a ${esc(fmtMonthLabel(appState.budgetMonth))} Savings &amp; Debt outflow</span>
          </label>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Add to Fund</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#p-sav-contrib-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardParentBudget('saving contribution')) return;
          const amt = Math.max(0, roundMoney(body.querySelector('#psc-amount').value));
          if (amt <= 0) return;
          goal.currentAmount = roundMoney((Number(goal.currentAmount) || 0) + amt);
          if (body.querySelector('#psc-log-exp').checked) {
            const mData = getParentMonthData(appState.budgetMonth, true);
            const savCat = appState.data.budgetPlanner.parent.categories.find((c) => c.group === 'savings')
              || appState.data.budgetPlanner.parent.categories[0];
            mData.expenses.unshift({
              id: uid('exp'),
              title: `Savings Transfer: ${goal.title}`,
              categoryId: savCat?.id || 'pc_emergency',
              memberId: currentMemberId() && !isChildMember(currentMember()) ? currentMemberId() : 'shared',
              amount: amt,
              date: localTodayIso(),
              notes: 'Contribution to household savings fund',
            });
          }
          persistState();
          closeModal();
          renderApp();
          showToast(`Added ${fmtMoney(amt)} to ${goal.title}`);
        });
      }
    );
  }

  /* --- Kids Budget Planner Modals --- */

  function openKidAllowanceModal(kidId) {
    if (!canManageKidBudgetAllowance()) {
      return showToast('Only Parents / Guardians or Admin can set a kid’s budget amount');
    }
    const kid = getMemberById(kidId);
    if (!kid) return;
    const kb = getKidBudget(kidId, true);
    const cur = appState.data.currency || '$';

    openModal(
      `Set Budget Amount for ${kid.name}`,
      `
        <form id="k-allow-form" class="form-grid">
          <div class="budget-check-preview">
            Parents set the total dollar amount here. <strong>${esc(kid.name)}</strong> will then practice dividing it across <strong>Groceries</strong>, <strong>Personal Hygiene</strong>, <strong>Clothes</strong>, and <strong>Saving for Things I Want</strong>!
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="ka-amount">Budget Amount Given (${esc(cur)})</label>
              <input id="ka-amount" type="number" min="0" step="1" class="input" required value="${roundMoney(kb.allowanceAmount)}" placeholder="e.g., 150" />
            </div>
            <div class="field">
              <label for="ka-period">Budget Period</label>
              <select id="ka-period" class="select-input">
                <option value="monthly" ${kb.periodType === 'monthly' ? 'selected' : ''}>Monthly</option>
                <option value="biweekly" ${kb.periodType === 'biweekly' ? 'selected' : ''}>Bi-Weekly (Every 2 Weeks)</option>
                <option value="weekly" ${kb.periodType === 'weekly' ? 'selected' : ''}>Weekly</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="ka-note">Note / Guidance for ${esc(kid.name)}</label>
            <textarea id="ka-note" class="textarea" placeholder="e.g., Covers your groceries/snacks, personal hygiene items, clothes, and saving up for things you want!">${esc(kb.parentNote || '')}</textarea>
          </div>
          <label class="toggle-label">
            <input id="ka-autosplit" type="checkbox" ${kb.allowanceAmount === 0 ? 'checked' : ''} />
            <span>Auto-suggest a starter budget split across Groceries, Hygiene, Clothes &amp; Savings</span>
          </label>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Save Kid Budget</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#k-allow-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canManageKidBudgetAllowance()) return;
          const nextAmt = Math.max(0, roundMoney(body.querySelector('#ka-amount').value));
          kb.allowanceAmount = nextAmt;
          kb.periodType = body.querySelector('#ka-period').value;
          kb.parentNote = body.querySelector('#ka-note').value.trim();
          if (body.querySelector('#ka-autosplit').checked && nextAmt > 0) {
            applyKidSmartSplit(kidId, false);
          }
          persistState();
          closeModal();
          renderApp();
          showToast(`Set ${kid.name}’s budget to ${fmtMoney(nextAmt)} (${getPeriodLabel(kb.periodType)})`);
        });
      }
    );
  }

  function applyKidSmartSplit(kidId, persistAndRender = true) {
    const kb = getKidBudget(kidId, true);
    const total = Math.max(0, roundMoney(kb.allowanceAmount));
    if (total <= 0) {
      if (persistAndRender) showToast('Ask a parent to enter a budget amount first');
      return;
    }
    // 30% Groceries, 15% Hygiene, 25% Clothes, 30% Saving for Things I Want (scales if custom buckets exist)
    const defaultPctMap = {
      kc_groceries: 30,
      kc_hygiene: 15,
      kc_clothes: 25,
      kc_savings: 30,
    };
    const weights = kb.categories.map((c) => {
      if (defaultPctMap[c.id]) return defaultPctMap[c.id];
      if (c.kind === 'savings') return 25;
      return 15;
    });
    const wSum = weights.reduce((a, b) => a + b, 0) || 1;
    let allocated = 0;
    kb.categories.forEach((cat, idx) => {
      if (idx === kb.categories.length - 1) {
        cat.plannedAmount = Math.max(0, roundMoney(total - allocated));
      } else {
        const share = Math.round((total * (weights[idx] / wSum)));
        cat.plannedAmount = share;
        allocated = roundMoney(allocated + share);
      }
    });
    if (persistAndRender) {
      persistState();
      renderApp();
      showToast('Applied Smart Split! Feel free to customize each bucket.');
    }
  }

  function openKidPlanAllModal(kidId) {
    if (!guardKidBudgetEdit(kidId)) return;
    const kid = getMemberById(kidId);
    const kb = getKidBudget(kidId, true);
    if (!kid || !kb) return;
    const cur = appState.data.currency || '$';
    const allowance = roundMoney(kb.allowanceAmount);

    openModal(
      `Plan ${kid.name}’s Budget Buckets`,
      `
        <form id="k-plan-all-form" class="form-grid">
          <div id="kp-live-banner" class="budget-check-preview"></div>
          <div class="stack" style="gap:10px;">
            ${kb.categories.map((c) => `
              <div class="row-between" style="padding:10px 12px;border:1px solid var(--border-light);border-radius:var(--radius-sm);background:#fcfbf8;">
                <div>
                  <div style="font-weight:700;">${esc(c.icon)} ${esc(c.name)}</div>
                  <div style="font-size:0.76rem;color:var(--text-secondary);">${esc(c.description || (c.kind === 'savings' ? 'Savings bucket' : 'Spending bucket'))}</div>
                </div>
                <div class="row" style="gap:6px;">
                  <span style="font-size:0.84rem;color:var(--text-muted);">${esc(cur)}</span>
                  <input type="number" min="0" step="1" class="budget-inline-input kp-cat-input" data-cat-id="${esc(c.id)}" value="${roundMoney(c.plannedAmount)}" />
                </div>
              </div>
            `).join('')}
          </div>
          <div class="form-actions" style="justify-content:space-between;">
            <button type="button" class="btn btn-secondary" id="kp-smart-btn">✨ Smart Split</button>
            <div class="row">
              <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
              <button type="submit" class="btn btn-primary">Save Budget Plan</button>
            </div>
          </div>
        </form>
      `,
      (body) => {
        const inputs = Array.from(body.querySelectorAll('.kp-cat-input'));
        const banner = body.querySelector('#kp-live-banner');

        function updateBanner() {
          const sum = roundMoney(inputs.reduce((s, inp) => s + Math.max(0, roundMoney(inp.value)), 0));
          const diff = roundMoney(allowance - sum);
          if (diff < 0) {
            banner.classList.add('is-over');
            banner.innerHTML = `⚠️ Planned <strong>${fmtMoney(sum)}</strong> out of <strong>${fmtMoney(allowance)}</strong> — Over budget by <strong>${fmtMoney(Math.abs(diff))}</strong>! Lower a bucket to fit.`;
          } else if (diff === 0 && allowance > 0) {
            banner.classList.remove('is-over');
            banner.innerHTML = `🎉 Perfect! Every dollar of your <strong>${fmtMoney(allowance)}</strong> budget has a job!`;
          } else {
            banner.classList.remove('is-over');
            banner.innerHTML = `Planned <strong>${fmtMoney(sum)}</strong> of <strong>${fmtMoney(allowance)}</strong> · <strong>${fmtMoney(diff)}</strong> still unassigned.`;
          }
        }
        inputs.forEach((inp) => inp.addEventListener('input', updateBanner));
        updateBanner();

        body.querySelector('#kp-smart-btn').addEventListener('click', () => {
          if (allowance <= 0) return showToast('Ask a parent to set your budget amount first');
          const defaultPctMap = { kc_groceries: 30, kc_hygiene: 15, kc_clothes: 25, kc_savings: 30 };
          const weights = kb.categories.map((c) => defaultPctMap[c.id] || (c.kind === 'savings' ? 25 : 15));
          const wSum = weights.reduce((a, b) => a + b, 0) || 1;
          let acc = 0;
          inputs.forEach((inp, i) => {
            if (i === inputs.length - 1) {
              inp.value = Math.max(0, roundMoney(allowance - acc));
            } else {
              const v = Math.round(allowance * (weights[i] / wSum));
              inp.value = v;
              acc = roundMoney(acc + v);
            }
          });
          updateBanner();
        });

        body.querySelector('#k-plan-all-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardKidBudgetEdit(kidId)) return;
          for (const inp of inputs) {
            const cat = kb.categories.find((c) => c.id === inp.dataset.catId);
            if (cat) cat.plannedAmount = Math.max(0, roundMoney(inp.value));
          }
          persistState();
          closeModal();
          renderApp();
          showToast('Budget plan saved!');
        });
      }
    );
  }

  function openKidBucketModal(kidId, existingCat = null) {
    if (!guardKidBudgetEdit(kidId)) return;
    const kb = getKidBudget(kidId, true);
    if (!kb) return;
    const isEdit = Boolean(existingCat);
    const cur = appState.data.currency || '$';

    openModal(
      isEdit ? 'Edit Budget Bucket' : 'Add Custom Budget Bucket',
      `
        <form id="k-cat-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="kc-name">Bucket Name</label>
              <input id="kc-name" class="input" required value="${esc(existingCat?.name || '')}" placeholder="e.g., School Lunches, Hobbies, Gifts" />
            </div>
            <div class="field">
              <label for="kc-icon">Emoji Icon</label>
              <input id="kc-icon" class="input" maxlength="4" value="${esc(existingCat?.icon || '⭐')}" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="kc-kind">Bucket Type</label>
              <select id="kc-kind" class="select-input" ${existingCat?.kind === 'savings' ? 'disabled' : ''}>
                <option value="need" ${(!existingCat || existingCat.kind === 'need') ? 'selected' : ''}>Need / Essential</option>
                <option value="want" ${existingCat?.kind === 'want' ? 'selected' : ''}>Want / Fun &amp; Extras</option>
                ${existingCat?.kind === 'savings' ? `<option value="savings" selected>Saving for Things I Want</option>` : ''}
              </select>
            </div>
            <div class="field">
              <label for="kc-plan">Planned Amount (${esc(cur)})</label>
              <input id="kc-plan" type="number" min="0" step="1" class="input" value="${existingCat ? roundMoney(existingCat.plannedAmount) : 0}" />
            </div>
          </div>
          <div class="field">
            <label for="kc-desc">What goes in this bucket?</label>
            <input id="kc-desc" class="input" value="${esc(existingCat?.description || '')}" placeholder="e.g., Snacks with friends, art supplies, etc." />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Bucket' : 'Add Bucket'}</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#k-cat-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardKidBudgetEdit(kidId)) return;
          const payload = {
            id: existingCat?.id || uid('kc'),
            name: body.querySelector('#kc-name').value.trim(),
            icon: body.querySelector('#kc-icon').value.trim() || '⭐',
            kind: existingCat?.kind === 'savings' ? 'savings' : body.querySelector('#kc-kind').value,
            description: body.querySelector('#kc-desc').value.trim(),
            plannedAmount: Math.max(0, roundMoney(body.querySelector('#kc-plan').value)),
          };
          if (isEdit) {
            const idx = kb.categories.findIndex((c) => c.id === existingCat.id);
            if (idx >= 0) kb.categories[idx] = payload;
          } else {
            // Insert before savings bucket so Savings stays nicely grouped
            const savIdx = kb.categories.findIndex((c) => c.kind === 'savings');
            if (savIdx >= 0) kb.categories.splice(savIdx, 0, payload);
            else kb.categories.push(payload);
          }
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Bucket updated' : 'Bucket added');
        });
      }
    );
  }

  function openKidPurchaseModal(kidId, defaultCatId = null, existingPurchase = null) {
    if (!guardKidBudgetEdit(kidId)) return;
    const kid = getMemberById(kidId);
    const ks = computeKidBudgetSummary(kidId);
    if (!kid || !ks) return;
    const spendBuckets = ks.categoryRows.filter((c) => c.kind !== 'savings');
    if (spendBuckets.length === 0) return showToast('Add a spending bucket first');
    const cur = appState.data.currency || '$';
    const isEdit = Boolean(existingPurchase);
    const chosenCatId = existingPurchase?.categoryId || defaultCatId || spendBuckets[0].id;

    openModal(
      isEdit ? `Edit Purchase — ${kid.name}` : `Log a Purchase — ${kid.name}`,
      `
        <form id="k-buy-form" class="form-grid">
          <div class="field">
            <label for="kbu-title">What did you buy?</label>
            <input id="kbu-title" class="input" required value="${esc(existingPurchase?.title || '')}" placeholder="e.g., Shampoo & face wash, Fruit & snacks, Hoodie" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="kbu-cat">Which Budget Bucket?</label>
              <select id="kbu-cat" class="select-input">
                ${spendBuckets.map((c) => `<option value="${esc(c.id)}" ${c.id === chosenCatId ? 'selected' : ''}>${esc(c.icon)} ${esc(c.name)} (${fmtMoney(c.remaining)} left)</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="kbu-amount">Cost (${esc(cur)})</label>
              <input id="kbu-amount" type="number" min="0.01" step="0.01" class="input" required value="${existingPurchase ? roundMoney(existingPurchase.amount) : ''}" placeholder="e.g., 14.50" />
            </div>
          </div>
          <div id="kbu-check-box" class="budget-check-preview"></div>
          <div class="form-row-2">
            <div class="field">
              <label for="kbu-nw">Was this a Need or a Want?</label>
              <select id="kbu-nw" class="select-input">
                <option value="need" ${(!existingPurchase || existingPurchase.needOrWant === 'need') ? 'selected' : ''}>✅ Need (Essential / Everyday)</option>
                <option value="want" ${existingPurchase?.needOrWant === 'want' ? 'selected' : ''}>✨ Want (Nice to have / Treat)</option>
              </select>
            </div>
            <div class="field">
              <label for="kbu-date">Date</label>
              <input id="kbu-date" type="date" class="input" value="${esc(existingPurchase?.date || localTodayIso())}" />
            </div>
          </div>
          <div class="field">
            <label for="kbu-notes">Quick Reflection (optional)</label>
            <input id="kbu-notes" class="input" value="${esc(existingPurchase?.reflection || '')}" placeholder="e.g., Found it on sale! / Glad I budgeted for this" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Purchase' : 'Log Purchase'}</button>
          </div>
        </form>
      `,
      (body) => {
        const catSel = body.querySelector('#kbu-cat');
        const amtInp = body.querySelector('#kbu-amount');
        const checkBox = body.querySelector('#kbu-check-box');

        function updateCheck() {
          const cat = spendBuckets.find((c) => c.id === catSel.value);
          const cost = Math.max(0, roundMoney(amtInp.value));
          if (!cat) return;
          const prevOwn = (isEdit && existingPurchase.categoryId === cat.id) ? roundMoney(existingPurchase.amount) : 0;
          const availBefore = roundMoney(cat.remaining + prevOwn);
          const after = roundMoney(availBefore - cost);
          if (after < 0) {
            checkBox.classList.add('is-over');
            checkBox.innerHTML = `⚠️ <strong>Before You Buy Check:</strong> ${esc(cat.icon)} ${esc(cat.name)} has <strong>${fmtMoney(availBefore)}</strong> left. This purchase puts the bucket over by <strong>${fmtMoney(Math.abs(after))}</strong>!`;
          } else {
            checkBox.classList.remove('is-over');
            checkBox.innerHTML = `💡 <strong>Before You Buy Check:</strong> ${esc(cat.icon)} ${esc(cat.name)} has <strong>${fmtMoney(availBefore)}</strong> left → After this purchase: <strong>${fmtMoney(after)}</strong> remaining.`;
          }
        }
        catSel.addEventListener('change', updateCheck);
        amtInp.addEventListener('input', updateCheck);
        updateCheck();

        body.querySelector('#k-buy-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardKidBudgetEdit(kidId)) return;
          const kb = getKidBudget(kidId, true);
          const entry = {
            id: existingPurchase?.id || uid('kpur'),
            title: body.querySelector('#kbu-title').value.trim(),
            categoryId: catSel.value,
            amount: Math.max(0, roundMoney(amtInp.value)),
            needOrWant: body.querySelector('#kbu-nw').value === 'want' ? 'want' : 'need',
            date: body.querySelector('#kbu-date').value || localTodayIso(),
            reflection: body.querySelector('#kbu-notes').value.trim(),
          };
          if (isEdit) {
            const idx = kb.purchases.findIndex((p) => p.id === existingPurchase.id);
            if (idx >= 0) kb.purchases[idx] = entry;
          } else {
            kb.purchases.unshift(entry);
          }
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Purchase updated' : 'Purchase logged in budget');
        });
      }
    );
  }

  function openKidWishGoalModal(kidId, existingGoal = null) {
    if (!guardKidBudgetEdit(kidId)) return;
    const kid = getMemberById(kidId);
    const kb = getKidBudget(kidId, true);
    if (!kid || !kb) return;
    const cur = appState.data.currency || '$';
    const isEdit = Boolean(existingGoal);
    const chosenIcon = existingGoal?.icon || '🎧';

    openModal(
      isEdit ? 'Edit Wish Goal' : `Add Something ${kid.name} Wants to Save For`,
      `
        <form id="k-wish-form" class="form-grid">
          <div class="field">
            <label for="kw-title">What are you saving up for?</label>
            <input id="kw-title" class="input" required value="${esc(existingGoal?.title || '')}" placeholder="e.g., Wireless Headphones, New Sneakers, Art Kit, Video Game" />
          </div>
          <div class="field">
            <label>Pick an Icon</label>
            <div class="row" style="gap:6px;">
              ${KID_WISH_ICONS.map((ic) => `
                <label style="cursor:pointer;">
                  <input type="radio" name="kw-icon" value="${esc(ic)}" ${ic === chosenIcon ? 'checked' : ''} style="display:none;" />
                  <span class="badge ${ic === chosenIcon ? 'badge-pine' : 'badge-neutral'} kw-icon-chip" style="font-size:1.15rem;padding:6px 10px;">${esc(ic)}</span>
                </label>
              `).join('')}
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="kw-target">Price / Target Amount (${esc(cur)})</label>
              <input id="kw-target" type="number" min="1" step="0.01" class="input" required value="${existingGoal ? roundMoney(existingGoal.targetAmount) : ''}" placeholder="e.g., 65" />
            </div>
            <div class="field">
              <label for="kw-saved">Already Saved (${esc(cur)})</label>
              <input id="kw-saved" type="number" min="0" step="0.01" class="input" value="${existingGoal ? roundMoney(existingGoal.savedAmount) : 0}" />
            </div>
          </div>
          <div class="field">
            <label for="kw-notes">Why do you want this? (optional)</label>
            <input id="kw-notes" class="input" value="${esc(existingGoal?.notes || '')}" placeholder="e.g., For listening to music & drawing" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">${isEdit ? 'Save Goal' : 'Add Wish Goal'}</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelectorAll('.kw-icon-chip').forEach((chip) => {
          chip.addEventListener('click', () => {
            body.querySelectorAll('.kw-icon-chip').forEach((c) => {
              c.classList.remove('badge-pine');
              c.classList.add('badge-neutral');
            });
            chip.classList.remove('badge-neutral');
            chip.classList.add('badge-pine');
          });
        });

        body.querySelector('#k-wish-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardKidBudgetEdit(kidId)) return;
          const icon = body.querySelector('input[name="kw-icon"]:checked')?.value || '✨';
          const entry = {
            id: existingGoal?.id || uid('kwish'),
            title: body.querySelector('#kw-title').value.trim(),
            icon,
            targetAmount: Math.max(1, roundMoney(body.querySelector('#kw-target').value)),
            savedAmount: Math.max(0, roundMoney(body.querySelector('#kw-saved').value)),
            notes: body.querySelector('#kw-notes').value.trim(),
            purchased: Boolean(existingGoal?.purchased),
            purchasedAt: existingGoal?.purchasedAt || null,
          };
          if (isEdit) {
            const idx = kb.savingsGoals.findIndex((g) => g.id === existingGoal.id);
            if (idx >= 0) kb.savingsGoals[idx] = entry;
          } else {
            kb.savingsGoals.unshift(entry);
          }
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Wish goal updated' : 'Added to Saving for Things I Want!');
        });
      }
    );
  }

  function openKidSaveTransferModal(kidId, defaultGoalId = null) {
    if (!guardKidBudgetEdit(kidId)) return;
    const ks = computeKidBudgetSummary(kidId);
    const activeGoals = ks.kb.savingsGoals.filter((g) => !g.purchased);
    if (activeGoals.length === 0) {
      showToast('Add a wish goal first to put your savings toward it!');
      return openKidWishGoalModal(kidId);
    }
    const cur = appState.data.currency || '$';
    const avail = ks.availableSavingsToAssign;
    const chosenGoalId = defaultGoalId || activeGoals[0].id;

    openModal(
      'Put Money Into a Wish Goal',
      `
        <form id="k-save-tr-form" class="form-grid">
          <div class="budget-check-preview ${avail <= 0 ? 'is-over' : ''}">
            ${avail > 0
              ? `🐷 You have <strong>${fmtMoney(avail)}</strong> available in your <strong>Saving for Things I Want</strong> bucket right now.`
              : `⚠️ Your <strong>Saving for Things I Want</strong> bucket currently has <strong>${fmtMoney(0)}</strong> unassigned. Increase your Savings bucket plan first (or enter an extra amount saved).`
            }
          </div>
          <div class="field">
            <label for="kst-goal">Which Wish Goal?</label>
            <select id="kst-goal" class="select-input">
              ${activeGoals.map((g) => {
                const need = Math.max(0, roundMoney(g.targetAmount - g.savedAmount));
                return `<option value="${esc(g.id)}" ${g.id === chosenGoalId ? 'selected' : ''}>${esc(g.icon)} ${esc(g.title)} (${fmtMoney(g.savedAmount)} / ${fmtMoney(g.targetAmount)} · ${fmtMoney(need)} to go)</option>`;
              }).join('')}
            </select>
          </div>
          <div class="field">
            <label for="kst-amount">Amount to Save (${esc(cur)})</label>
            <input id="kst-amount" type="number" min="0.01" step="0.01" class="input" required value="${avail > 0 ? roundMoney(Math.min(avail, Math.max(1, roundMoney((activeGoals.find((g) => g.id === chosenGoalId)?.targetAmount || avail) - (activeGoals.find((g) => g.id === chosenGoalId)?.savedAmount || 0))))) : ''}" placeholder="e.g., 20" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">🐷 Move Into Wish Goal</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#k-save-tr-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!guardKidBudgetEdit(kidId)) return;
          const goalId = body.querySelector('#kst-goal').value;
          const amt = Math.max(0, roundMoney(body.querySelector('#kst-amount').value));
          const goal = ks.kb.savingsGoals.find((g) => g.id === goalId);
          if (!goal || amt <= 0) return;
          goal.savedAmount = roundMoney((Number(goal.savedAmount) || 0) + amt);
          ks.kb.savingsTransfers.push({
            id: uid('ktr'),
            goalId: goal.id,
            amount: amt,
            date: localTodayIso(),
          });
          persistState();
          closeModal();
          renderApp();
          if (goal.savedAmount >= goal.targetAmount) {
            showToast(`🎉 You reached your savings goal for ${goal.title}!`);
          } else {
            showToast(`🐷 Saved ${fmtMoney(amt)} toward ${goal.title}!`);
          }
        });
      }
    );
  }

  function openKidNewPeriodModal(kidId) {
    if (!canManageKidBudgetAllowance()) {
      return showToast('Only Parents / Guardians or Admin can start a new kid budget period');
    }
    const kid = getMemberById(kidId);
    const ks = computeKidBudgetSummary(kidId);
    if (!kid || !ks) return;
    const leftover = Math.max(0, roundMoney(ks.cashRemaining));

    openModal(
      `Start New Budget Period — ${kid.name}`,
      `
        <form id="k-new-period-form" class="form-grid">
          <div class="budget-check-preview">
            <strong>Current Period Recap:</strong><br />
            Budget Given: <strong>${fmtMoney(ks.allowance)}</strong> · Spent: <strong>${fmtMoney(ks.totalSpent)}</strong> · Moved to Wish Goals: <strong>${fmtMoney(ks.movedToGoalsThisPeriod)}</strong> · Unspent Leftover: <strong>${fmtMoney(leftover)}</strong>
          </div>
          <label class="toggle-label">
            <input id="knp-rollover" type="checkbox" ${leftover > 0 ? 'checked' : ''} />
            <span>Roll over <strong>${fmtMoney(leftover)}</strong> unspent money into ${esc(kid.name)}’s Savings Jar for the next period</span>
          </label>
          <p style="margin:0;font-size:0.82rem;color:var(--text-secondary);">
            Starting a new period saves a summary snapshot to History, resets this period’s purchase log to $0, and keeps ${esc(kid.name)}’s budget amount, bucket plan, and wish goal progress intact.
          </p>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">↻ Start Fresh Period</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#k-new-period-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canManageKidBudgetAllowance()) return;
          const kb = getKidBudget(kidId, true);
          const roll = body.querySelector('#knp-rollover').checked;
          kb.periodHistory.unshift({
            id: uid('kph'),
            startedAt: kb.periodStartedAt || localTodayIso(),
            endedAt: localTodayIso(),
            periodType: kb.periodType,
            allowanceAmount: ks.allowance,
            totalSpent: ks.totalSpent,
            totalSavedToGoals: ks.movedToGoalsThisPeriod,
            rolledOver: roll ? leftover : 0,
          });
          kb.rolloverSavings = roll ? leftover : 0;
          kb.purchases = [];
          kb.savingsTransfers = [];
          kb.periodStartedAt = localTodayIso();
          persistState();
          closeModal();
          renderApp();
          showToast(`Started a new budget period for ${kid.name}${roll && leftover > 0 ? ` (${fmtMoney(leftover)} rolled into savings!)` : ''}`);
        });
      }
    );
  }

  function openFinanceModal(defaultMemberId = null, defaultType = 'expense') {
    if (isChildMember(currentMember())) {
      return openKidPurchaseModal(currentMemberId());
    }
    if (defaultMemberId && isChildMember(getMemberById(defaultMemberId))) {
      return openKidPurchaseModal(defaultMemberId);
    }
    if (defaultType === 'income') return openParentIncomeModal();
    return openParentExpenseModal();
  }

  /* =========================
     Brain Dump & Personal Notepad Modals & Promotions
     ========================= */

  function openAddOrEditBrainDumpItemModal(profileKey, existingItem = null, defaultCategory = 'task') {
    if (!guardMindspaceEdit(profileKey)) return;
    const ms = getProfileMindspace(profileKey, true);
    const owner = getMindspaceOwnerMeta(profileKey);
    const isEdit = Boolean(existingItem);
    const initCat = existingItem?.category || defaultCategory || 'task';
    const initPrio = existingItem?.priority || 'medium';
    const initWnType = existingItem?.wantNeedType || 'need';

    openModal(
      isEdit ? `Edit / Re-Sort Thought (${owner.name})` : `Add Item to ${owner.name}’s Brain Dump`,
      `
        <form id="bd-item-form" class="form-grid">
          <div class="field">
            <label for="bd-item-text">Thought / Item *</label>
            <textarea id="bd-item-text" class="textarea-input" rows="3" required placeholder="Write your task, personal want/need, cool idea, or random thought…">${esc(existingItem?.text || '')}</textarea>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="bd-item-cat">Category</label>
              <select id="bd-item-cat" class="select-input">
                <option value="task" ${initCat === 'task' ? 'selected' : ''}>✅ Task (by Priority)</option>
                <option value="want_need" ${initCat === 'want_need' ? 'selected' : ''}>💛 Personal Want / Need</option>
                <option value="idea" ${initCat === 'idea' ? 'selected' : ''}>💡 Cool Idea</option>
                <option value="thought" ${initCat === 'thought' ? 'selected' : ''}>💭 Random Thought</option>
              </select>
            </div>
            <div class="field" id="bd-prio-field" style="${initCat === 'task' ? '' : 'display:none;'}">
              <label for="bd-item-prio">Priority Level</label>
              <select id="bd-item-prio" class="select-input">
                <option value="high" ${initPrio === 'high' ? 'selected' : ''}>🔴 High Priority</option>
                <option value="medium" ${initPrio === 'medium' ? 'selected' : ''}>🟠 Medium Priority</option>
                <option value="low" ${initPrio === 'low' ? 'selected' : ''}>🟢 Low Priority</option>
              </select>
            </div>
            <div class="field" id="bd-wn-field" style="${initCat === 'want_need' ? '' : 'display:none;'}">
              <label for="bd-item-wn">Type</label>
              <select id="bd-item-wn" class="select-input">
                <option value="need" ${initWnType === 'need' ? 'selected' : ''}>Personal Need</option>
                <option value="want" ${initWnType === 'want' ? 'selected' : ''}>Personal Want</option>
              </select>
            </div>
          </div>
          <div class="row-between" style="margin-top:4px;">
            <button type="button" class="btn btn-sm btn-secondary" id="bd-auto-classify-btn">✨ Auto-Detect Category</button>
            <div class="row">
              <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
              <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Add Item'}</button>
            </div>
          </div>
        </form>
      `,
      (body) => {
        const catSel = body.querySelector('#bd-item-cat');
        const prioField = body.querySelector('#bd-prio-field');
        const wnField = body.querySelector('#bd-wn-field');
        const prioSel = body.querySelector('#bd-item-prio');
        const wnSel = body.querySelector('#bd-item-wn');
        const textInp = body.querySelector('#bd-item-text');

        const syncFields = () => {
          const val = catSel.value;
          prioField.style.display = val === 'task' ? '' : 'none';
          wnField.style.display = val === 'want_need' ? '' : 'none';
        };
        catSel.addEventListener('change', syncFields);

        body.querySelector('#bd-auto-classify-btn')?.addEventListener('click', () => {
          const txt = textInp.value.trim();
          if (!txt) return showToast('Enter some text first');
          const res = classifyBrainDumpItem(txt);
          if (!res) return;
          catSel.value = res.category;
          prioSel.value = res.priority;
          wnSel.value = res.wantNeedType;
          syncFields();
          showToast(`Detected: ${BRAIN_DUMP_CATEGORIES[res.category].label}${res.category === 'task' ? ` (${BRAIN_DUMP_PRIORITIES[res.priority].shortLabel})` : ''}`);
        });

        body.querySelector('#bd-item-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const text = textInp.value.trim();
          if (!text) return;
          const category = BRAIN_DUMP_CATEGORIES[catSel.value] ? catSel.value : 'thought';
          const priority = BRAIN_DUMP_PRIORITIES[prioSel.value] ? prioSel.value : 'medium';
          const wantNeedType = wnSel.value === 'want' ? 'want' : 'need';

          if (isEdit) {
            existingItem.text = text;
            existingItem.category = category;
            existingItem.priority = priority;
            existingItem.wantNeedType = wantNeedType;
            existingItem.reason = 'Manually sorted';
          } else {
            ms.items.unshift({
              id: uid('bd'),
              text,
              category,
              priority,
              wantNeedType,
              done: false,
              pinned: false,
              reason: 'Added directly',
              dumpId: null,
              createdAt: new Date().toISOString(),
            });
          }
          persistState();
          closeModal();
          renderApp();
          showToast(isEdit ? 'Updated brain dump item' : `Added to ${BRAIN_DUMP_CATEGORIES[category].label}`);
        });
      }
    );
  }

  function openBrainDumpHistoryModal(profileKey) {
    const ms = getProfileMindspace(profileKey, false);
    const owner = getMindspaceOwnerMeta(profileKey);
    const canEdit = canEditMindspace(profileKey);

    openModal(
      `🕒 ${owner.name}’s Brain Dump History (${ms.dumpHistory.length})`,
      `
        <div class="stack">
          ${ms.dumpHistory.length === 0
            ? `<div class="empty-state">No past brain dumps recorded yet. Whenever you sort a brain dump, the original text is saved here so you never lose a thought.</div>`
            : ms.dumpHistory.map((d) => `
              <div class="bd-history-card">
                <div class="row-between">
                  <div class="row" style="gap:6px;">
                    <span class="badge badge-neutral">${esc(fmtRelativeTime(d.createdAt))}</span>
                    ${d.counts?.task ? `<span class="badge badge-pine">✅ ${d.counts.task}</span>` : ''}
                    ${d.counts?.want_need ? `<span class="badge badge-rose">💛 ${d.counts.want_need}</span>` : ''}
                    ${d.counts?.idea ? `<span class="badge badge-ochre">💡 ${d.counts.idea}</span>` : ''}
                    ${d.counts?.thought ? `<span class="badge badge-plum">💭 ${d.counts.thought}</span>` : ''}
                  </div>
                  ${canEdit ? `
                    <div class="row" style="gap:6px;">
                      <button type="button" class="btn btn-sm btn-secondary" data-hist-reload="${esc(d.id)}">↺ Load in Box</button>
                      <button type="button" class="icon-btn" title="Delete history entry" data-hist-del="${esc(d.id)}">✕</button>
                    </div>
                  ` : ''}
                </div>
                <div class="bd-history-raw">${esc(d.rawText)}</div>
              </div>
            `).join('')
          }
          <div class="row-between">
            ${canEdit && ms.dumpHistory.length > 0 ? `<button type="button" class="btn btn-sm btn-danger" id="bd-clear-history-btn">Clear All History</button>` : '<span></span>'}
            <button type="button" class="btn btn-secondary" data-close-modal>Close</button>
          </div>
        </div>
      `,
      (body) => {
        body.addEventListener('click', (e) => {
          const reloadBtn = e.target.closest('[data-hist-reload]');
          if (reloadBtn) {
            if (!guardMindspaceEdit(profileKey)) return;
            const entry = ms.dumpHistory.find((h) => h.id === reloadBtn.dataset.histReload);
            if (entry) {
              appState.mindspaceDrafts[profileKey] = entry.rawText;
              closeModal();
              renderApp();
              showToast('Loaded past brain dump back into the box');
            }
            return;
          }
          const delBtn = e.target.closest('[data-hist-del]');
          if (delBtn) {
            if (!guardMindspaceEdit(profileKey)) return;
            const realMs = getProfileMindspace(profileKey, true);
            realMs.dumpHistory = realMs.dumpHistory.filter((h) => h.id !== delBtn.dataset.histDel);
            persistState();
            openBrainDumpHistoryModal(profileKey);
            renderApp();
            return;
          }
          if (e.target.id === 'bd-clear-history-btn') {
            if (!guardMindspaceEdit(profileKey)) return;
            if (!confirm('Clear saved raw brain dump history? (Your sorted items will stay intact.)')) return;
            const realMs = getProfileMindspace(profileKey, true);
            realMs.dumpHistory = [];
            persistState();
            closeModal();
            renderApp();
            showToast('Cleared brain dump history');
          }
        });
      }
    );
  }

  function openEditNotepadItemModal(profileKey, itemId) {
    if (!guardMindspaceEdit(profileKey)) return;
    const ms = getProfileMindspace(profileKey, true);
    const item = ms.notepad.items.find((x) => x.id === itemId);
    if (!item) return;

    openModal(
      'Edit Personal Self-Notepad Item',
      `
        <form id="np-edit-form" class="form-grid">
          <div class="field">
            <label for="np-edit-text">What do you need or want to do for yourself? *</label>
            <input id="np-edit-text" class="text-input" required value="${esc(item.text)}" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="np-edit-kind">Type</label>
              <select id="np-edit-kind" class="select-input">
                <option value="need" ${item.kind === 'need' ? 'selected' : ''}>🌱 Need to Do for Myself</option>
                <option value="want" ${item.kind === 'want' ? 'selected' : ''}>✨ Want to Do for Myself</option>
              </select>
            </div>
            <div class="field">
              <label for="np-edit-time">Timeframe</label>
              <select id="np-edit-time" class="select-input">
                <option value="Today" ${item.timeframe === 'Today' ? 'selected' : ''}>Today</option>
                <option value="This Week" ${item.timeframe === 'This Week' ? 'selected' : ''}>This Week</option>
                <option value="Someday" ${item.timeframe === 'Someday' ? 'selected' : ''}>Someday</option>
              </select>
            </div>
          </div>
          <div class="row" style="justify-content:flex-end;">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#np-edit-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const text = body.querySelector('#np-edit-text').value.trim();
          if (!text) return;
          item.text = text;
          item.kind = body.querySelector('#np-edit-kind').value === 'want' ? 'want' : 'need';
          item.timeframe = body.querySelector('#np-edit-time').value || 'This Week';
          persistState();
          closeModal();
          renderApp();
          showToast('Updated personal notepad item');
        });
      }
    );
  }

  function copyBrainDumpToNotepad(profileKey, itemId) {
    if (!guardMindspaceEdit(profileKey)) return;
    const ms = getProfileMindspace(profileKey, true);
    const item = ms.items.find((x) => x.id === itemId);
    if (!item) return;
    const kind = item.category === 'want_need'
      ? (item.wantNeedType === 'want' ? 'want' : 'need')
      : (item.category === 'idea' ? 'want' : 'need');
    const timeframe = item.category === 'task'
      ? (item.priority === 'high' ? 'Today' : item.priority === 'low' ? 'Someday' : 'This Week')
      : 'This Week';
    ms.notepad.items.unshift({
      id: uid('np'),
      text: item.text,
      kind,
      timeframe,
      done: false,
      createdAt: new Date().toISOString(),
    });
    persistState();
    renderApp();
    showToast(`📓 Added "${item.text.slice(0, 42)}${item.text.length > 42 ? '…' : ''}" to your Personal Notepad`);
  }

  function promoteBrainDumpToChore(profileKey, itemId) {
    if (profileKey === 'admin') {
      showToast('Chores are assigned to family member profiles');
      return;
    }
    if (!guardMindspaceEdit(profileKey)) return;
    const ms = getProfileMindspace(profileKey, true);
    const item = ms.items.find((x) => x.id === itemId);
    const member = getMemberById(profileKey);
    if (!item || !member) return;
    const effort = item.priority === 'high' ? 4 : item.priority === 'low' ? 2 : 3;
    const rewardPoints = item.priority === 'high' ? 25 : item.priority === 'low' ? 10 : 15;
    appState.data.chores.unshift({
      id: uid('ch'),
      title: item.text,
      assignedTo: member.id,
      assignedBy: currentMemberId() || member.id,
      frequency: 'One-time',
      effort,
      rewardPoints,
      dueLabel: item.priority === 'high' ? 'High Priority' : item.priority === 'low' ? 'Low Priority' : 'This Week',
      completed: Boolean(item.done),
      completedAt: item.done ? todayIso() : null,
    });
    persistState();
    renderApp();
    showToast(`🧹 Added "${item.text.slice(0, 42)}${item.text.length > 42 ? '…' : ''}" to ${member.name}’s Chores & Work`);
  }

  function promoteBrainDumpToNeed(profileKey, itemId) {
    if (profileKey === 'admin') {
      showToast('Personal Needs belong to family member profiles');
      return;
    }
    if (!guardMindspaceEdit(profileKey)) return;
    const ms = getProfileMindspace(profileKey, true);
    const item = ms.items.find((x) => x.id === itemId);
    const member = getMemberById(profileKey);
    if (!item || !member) return;
    member.needs.unshift({
      id: uid('n'),
      title: item.text,
      category: item.wantNeedType === 'need' ? 'Emotional' : 'Personal Time',
      priority: item.wantNeedType === 'need' ? 'High' : 'Medium',
      status: 'Unmet',
      notes: 'Added from Brain Dump',
    });
    persistState();
    renderApp();
    showToast(`🌱 Added "${item.text.slice(0, 42)}${item.text.length > 42 ? '…' : ''}" to ${member.name}’s Personal Needs`);
  }

  function promoteBrainDumpToGoal(profileKey, itemId) {
    if (profileKey === 'admin') {
      showToast('Goals belong to family member profiles');
      return;
    }
    if (!guardMindspaceEdit(profileKey)) return;
    const ms = getProfileMindspace(profileKey, true);
    const item = ms.items.find((x) => x.id === itemId);
    const member = getMemberById(profileKey);
    if (!item || !member) return;
    appState.data.goals.unshift({
      id: uid('g'),
      memberId: member.id,
      title: item.text,
      category: 'Personal',
      progress: 0,
      rewardPoints: 30,
      status: 'Active',
      completedAt: null,
      notes: 'Sparked from Brain Dump Cool Ideas',
    });
    persistState();
    renderApp();
    showToast(`🎯 Turned idea into a Goal for ${member.name}!`);
  }

  function openQuickLogModal() {
    const ownSuffix = isAdmin() ? '' : ' (My Profile)';
    const hasPartnerAccess = canAccessPartnerSpace();
    const isParent = isParentSession();
    const kids = getChildMembers();
    const me = currentMember();
    const isKid = isChildMember(me);

    openModal(
      isAdmin() ? 'Quick Log Action' : `Quick Log — ${getMemberName(currentMemberId())}`,
      `
        <div class="grid grid-2">
          <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="braindump">🧠 Brain Dump &amp; Personal Notepad${ownSuffix}</button>
          <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="emotional">❤️ Log Emotional Given / Taken</button>
          <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="fulfill">🤝 Fulfill a Member’s Need</button>
          <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="chore">🧹 ${isAdmin() ? 'Assign Chore / Work' : 'Add My Task / Chore'}</button>
          <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="need">🌱 Add Personal Need${ownSuffix}</button>
          <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="goal">🎯 Add Goal / Achievement${ownSuffix}</button>
          ${isParent ? `
            <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="parent-expense">🧾 Log Parent Budget Expense</button>
            <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="parent-income">💵 Add Parent Budget Income</button>
            ${kids.length > 0 ? `<button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="kid-purchase">🎒 Log Kid Budget Purchase</button>` : ''}
          ` : isKid ? `
            <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="kid-purchase">🎒 Log My Budget Purchase</button>
            <button class="btn btn-secondary" style="justify-content:flex-start;padding:14px;" data-quick="kid-save">🐷 Save Toward Something I Want</button>
          ` : ''}
          ${hasPartnerAccess ? `
            <button class="btn btn-rose" style="justify-content:flex-start;padding:14px;grid-column:1 / -1;" data-quick="partner-moment">💞 Log Private Partner Intimacy &amp; Connection (Knot &amp; Weave)</button>
          ` : ''}
        </div>
      `,
      (body) => {
        body.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-quick]');
          if (!btn) return;
          const act = btn.dataset.quick;
          closeModal();
          if (act === 'braindump') {
            appState.mindspaceProfileKey = isAdmin() ? 'admin' : currentMemberId();
            appState.mindspaceSubtab = 'all';
            switchView('braindump');
          }
          else if (act === 'emotional') openEmotionalLogModal();
          else if (act === 'fulfill') openFulfillNeedModal();
          else if (act === 'chore') openChoreModal();
          else if (act === 'need') openNeedModal();
          else if (act === 'goal') openGoalModal();
          else if (act === 'parent-expense') openParentExpenseModal();
          else if (act === 'parent-income') openParentIncomeModal();
          else if (act === 'kid-purchase') {
            const targetKid = isKid ? currentMemberId() : (appState.budgetSelectedKidId || kids[0]?.id);
            if (targetKid) openKidPurchaseModal(targetKid);
          }
          else if (act === 'kid-save') {
            const targetKid = isKid ? currentMemberId() : (appState.budgetSelectedKidId || kids[0]?.id);
            if (targetKid) openKidSaveTransferModal(targetKid);
          }
          else if (act === 'partner-moment') {
            const pairs = getAccessiblePartnerPairs();
            const targetKey = (appState.selectedPartnerPairKey && canAccessPairKey(appState.selectedPartnerPairKey))
              ? appState.selectedPartnerPairKey
              : pairs[0]?.pairKey;
            if (targetKey) openPartnerMomentModal(targetKey);
          }
        });
      }
    );
  }

  /* =========================
     Knot & Weave Modals (Mutually Linked Partners & Admin Only)
     ========================= */

  function getPairObjByKey(pairKey) {
    return getAccessiblePartnerPairs().find((p) => p.pairKey === pairKey) || null;
  }

  function openPartnerAlertNoteModal(pairKey, fromMemberId) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const sender = pair.members.find((m) => m.id === fromMemberId) || pair.members[0];
    const recipient = pair.members.find((m) => m.id !== sender.id) || pair.members[1];
    if (!isAdmin() && currentMemberId() !== sender.id) {
      return showToast('You can only send alerts from your own profile');
    }
    const meta = getPartnerAlertMeta(sender);
    const curStatus = getMemberLiveStatus(pairKey, sender.id);

    openModal(
      `${meta.emoji} ${meta.label} ${recipient.name}`,
      `
        <form id="partner-alert-note-form" class="form-grid">
          <div style="padding:10px 12px;border-radius:var(--radius-sm);background:var(--rose-soft);border:1px solid #ebd1d7;font-size:0.84rem;color:var(--text-primary);">
            Send a phone alert to <strong>${esc(recipient.name)}</strong> as <strong>${esc(sender.name)}</strong> (${meta.emoji} ${meta.label}).
            ${curStatus.mood || typeof curStatus.horniness === 'number' ? `
              <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">
                ${curStatus.mood ? `<span class="badge badge-rose">Mood: ${esc(curStatus.moodEmoji)} ${esc(curStatus.mood)}</span>` : ''}
                ${typeof curStatus.horniness === 'number' ? `<span class="badge badge-plum">${getHorninessInfo(curStatus.horniness).emoji} Horniness: ${curStatus.horniness}/10</span>` : ''}
              </div>
            ` : ''}
          </div>
          <div class="field">
            <label for="pan-note">Optional Quick Message</label>
            <input id="pan-note" class="input" maxlength="180" placeholder="${meta.action === 'purr' ? 'e.g., Thinking of you right now… come find me 😘' : 'e.g., Hey gorgeous, thinking about you tonight 👀'}" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn ${meta.styleClass}">${meta.emoji} Send ${meta.label}</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#pan-note')?.focus();
        body.querySelector('#partner-alert-note-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const note = body.querySelector('#pan-note')?.value || '';
          closeModal();
          sendPartnerAlert(pairKey, sender.id, note);
        });
      }
    );
  }

  function openPartnerStatusModal(pairKey, memberId) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const member = pair.members.find((m) => m.id === memberId);
    if (!member || !canEditMember(member.id)) {
      return showToast('You can only update your own mood & horniness level');
    }
    const cur = getMemberLiveStatus(pairKey, member.id);
    const initHorniness = typeof cur.horniness === 'number' ? cur.horniness : 5;
    const initInfo = getHorninessInfo(initHorniness);

    openModal(
      `💫 Update ${member.name}’s Mood & Horniness`,
      `
        <form id="partner-status-form" class="form-grid">
          <div class="field">
            <label>Quick Mood Pick</label>
            <div class="mood-chip-grid" id="ps-mood-chips">
              ${PARTNER_MOOD_PRESETS.map((p) => `
                <button type="button" class="mood-chip ${cur.mood.toLowerCase() === p.label.toLowerCase() ? 'active' : ''}" data-pick-mood="${esc(p.label)}" data-pick-emoji="${esc(p.emoji)}">
                  <span>${p.emoji}</span>
                  <span>${esc(p.label)}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="ps-mood-text">Current Mood (Preset or Custom)</label>
              <input id="ps-mood-text" class="input" maxlength="60" value="${esc(cur.mood)}" placeholder="e.g., Flirty, Affectionate, Craving Cuddles…" />
            </div>
            <div class="field">
              <label for="ps-mood-emoji">Mood Emoji</label>
              <input id="ps-mood-emoji" class="input" maxlength="8" value="${esc(cur.moodEmoji || '💫')}" />
            </div>
          </div>

          <div class="field">
            <div class="row-between">
              <label for="ps-horniness">Current Level of Horniness</label>
              <strong id="ps-horniness-readout" class="tabular" style="color:var(--rose);">${initInfo.emoji} ${initHorniness}/10 · ${esc(initInfo.title)}</strong>
            </div>
            <input id="ps-horniness" class="horniness-slider" type="range" min="0" max="10" step="1" value="${initHorniness}" />
            <div id="ps-horniness-detail" style="font-size:0.79rem;color:var(--text-secondary);">${esc(initInfo.detail)}</div>
          </div>

          <div class="field">
            <label for="ps-note">Short Vibe Note (Optional)</label>
            <input id="ps-note" class="input" maxlength="180" value="${esc(cur.moodNote)}" placeholder="e.g., Kids asleep at 8:30, meet me in the bedroom…" />
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-rose">Save Live Vibe</button>
          </div>
        </form>
      `,
      (body) => {
        const moodText = body.querySelector('#ps-mood-text');
        const moodEmoji = body.querySelector('#ps-mood-emoji');
        const slider = body.querySelector('#ps-horniness');
        const readout = body.querySelector('#ps-horniness-readout');
        const detail = body.querySelector('#ps-horniness-detail');

        body.querySelector('#ps-mood-chips')?.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-pick-mood]');
          if (!btn) return;
          body.querySelectorAll('#ps-mood-chips .mood-chip').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          moodText.value = btn.dataset.pickMood;
          moodEmoji.value = btn.dataset.pickEmoji;
        });

        slider?.addEventListener('input', () => {
          const val = Number(slider.value);
          const info = getHorninessInfo(val);
          if (readout) readout.textContent = `${info.emoji} ${val}/10 · ${info.title}`;
          if (detail) detail.textContent = info.detail;
        });

        body.querySelector('#partner-status-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const mood = moodText.value.trim();
          const emoji = moodEmoji.value.trim() || '💫';
          const horniness = Number(slider.value);
          const moodNote = body.querySelector('#ps-note').value.trim();
          updateMemberLiveStatus(pairKey, member.id, { mood, moodEmoji: emoji, horniness, moodNote });
          closeModal();
          renderApp();
          showToast(`💫 Updated ${member.name}’s mood & horniness level!`);
        });
      }
    );
  }

  function openPartnerNotificationSettingsModal(pairKey) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const sp = ensurePartnerSpace(pairKey);
    const perm = appState.partnerNotificationPermission;
    const permLabel = perm === 'granted'
      ? '🔔 Enabled on this device'
      : perm === 'denied'
        ? '🔕 Blocked in browser / phone settings'
        : perm === 'unsupported'
          ? '⚠️ Browser notifications unavailable here'
          : '🔔 Not enabled yet — tap below to allow';

    const me = currentMember();
    const editableMembers = isAdmin() ? [mA, mB] : (me ? [me] : []);

    openModal(
      '🔔 Knot & Weave Phone Alert Settings',
      `
        <div class="form-grid">
          <div class="vibe-notif-status-box ${perm === 'granted' ? 'is-on' : ''}">
            <div>
              <div style="font-weight:700;font-size:0.92rem;">This Phone / Device Notifications</div>
              <div style="font-size:0.81rem;color:var(--text-secondary);margin-top:2px;">${esc(permLabel)}</div>
            </div>
            <div class="row" style="gap:6px;">
              ${perm !== 'granted' && perm !== 'unsupported' ? `
                <button type="button" class="btn btn-sm btn-rose" id="pn-enable-btn">🔔 Enable Alerts</button>
              ` : ''}
              <button type="button" class="btn btn-sm btn-secondary" id="pn-test-btn">✨ Test Alert</button>
            </div>
          </div>

          ${editableMembers.length > 0 ? `
            <div class="card" style="padding:14px;background:var(--bg-soft);">
              <div style="font-weight:700;font-size:0.88rem;margin-bottom:8px;">Partner Alert Button Mode (Male = Poke 👉 · Female = Purr 🐱)</div>
              <div class="stack" style="gap:8px;">
                ${editableMembers.map((mem) => `
                  <div class="row-between" style="gap:10px;">
                    <span style="font-weight:600;font-size:0.85rem;">${esc(mem.name)}</span>
                    <div class="row" style="gap:6px;">
                      <button type="button" class="btn btn-sm ${mem.gender === 'male' ? 'btn-poke' : 'btn-secondary'}" data-set-gender="${esc(mem.id)}|male">👉 Male (Poke)</button>
                      <button type="button" class="btn btn-sm ${mem.gender === 'female' ? 'btn-purr' : 'btn-secondary'}" data-set-gender="${esc(mem.id)}|female">🐱 Female (Purr)</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <form id="partner-ntfy-form" class="form-grid">
            <details class="cloud-guide-details" ${sp.notificationPrefs?.ntfyTopic ? 'open' : ''}>
              <summary>📲 Optional: Background Lock-Screen Push (Even When App Is Closed)</summary>
              <p style="margin:8px 0 10px;font-size:0.8rem;color:var(--text-secondary);line-height:1.45;">
                Built-in notifications fire automatically whenever HearthScale is open or running in the background.
                To also receive native phone push alerts when the app is completely swiped closed, install the free <strong>ntfy</strong> app on both phones, subscribe to the same secret topic name, and enter it below:
              </p>
              <div class="field">
                <label for="pn-ntfy-topic">Shared Private ntfy.sh Topic Name (Optional)</label>
                <input id="pn-ntfy-topic" class="input" maxlength="64" value="${esc(sp.notificationPrefs?.ntfyTopic || '')}" placeholder="e.g., knot-weave-kadee-wayne-9482" />
              </div>
              <div class="form-actions" style="margin-top:10px;">
                <button type="submit" class="btn btn-sm btn-primary">Save Background Push Topic</button>
              </div>
            </details>
          </form>

          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Done</button>
          </div>
        </div>
      `,
      (body) => {
        body.querySelector('#pn-enable-btn')?.addEventListener('click', async () => {
          await requestPhoneNotificationPermission();
          openPartnerNotificationSettingsModal(pairKey);
        });

        body.querySelector('#pn-test-btn')?.addEventListener('click', async () => {
          if (appState.partnerNotificationPermission !== 'granted') {
            await requestPhoneNotificationPermission();
          }
          const testMember = me || mA;
          const testMeta = getPartnerAlertMeta(testMember);
          const fired = await triggerDeviceNotification({
            title: `${testMeta.emoji} Test ${testMeta.label} from Knot & Weave!`,
            body: 'Phone notifications & vibration are working on this device 💞',
            tag: `kw-test-${Date.now()}`,
            pairKey,
            action: testMeta.action,
          });
          showToast(fired ? '🔔 Test notification sent to your device!' : '✨ Played in-app chime & vibration (allow system notifications to see status-bar alerts).');
        });

        body.addEventListener('click', (e) => {
          const gBtn = e.target.closest('[data-set-gender]');
          if (!gBtn) return;
          const [mid, gVal] = gBtn.dataset.setGender.split('|');
          const targetMem = getMemberById(mid);
          if (targetMem && canEditMember(mid)) {
            targetMem.gender = gVal === 'female' ? 'female' : 'male';
            persistState();
            renderApp();
            openPartnerNotificationSettingsModal(pairKey);
            showToast(`Updated ${targetMem.name}’s alert button to ${targetMem.gender === 'female' ? '🐱 Purr' : '👉 Poke'}`);
          }
        });

        body.querySelector('#partner-ntfy-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const rawTopic = body.querySelector('#pn-ntfy-topic')?.value || '';
          sp.notificationPrefs.ntfyTopic = sanitizeNtfyTopic(rawTopic);
          persistState();
          renderApp();
          showToast(sp.notificationPrefs.ntfyTopic
            ? `📲 Saved ntfy push topic: ${sp.notificationPrefs.ntfyTopic}`
            : 'Cleared optional ntfy push topic');
        });
      }
    );
  }

  function openSanctuaryAvatarModal(pairKey, focusMemberId = null) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const drafts = {
      [mA.id]: getMemberSanctuaryAvatar(pair.pairKey, mA.id),
      [mB.id]: getMemberSanctuaryAvatar(pair.pairKey, mB.id),
    };

    function renderPartnerSlotCard(mem) {
      const permanentSrc = getPermanentSanctuaryAvatar(mem);
      const editable = !permanentSrc && canEditMember(mem.id);
      const hasPhoto = isValidAvatarSrc(drafts[mem.id]);
      const isFocused = focusMemberId === mem.id;
      return `
        <div class="sanctuary-partner-avatar-card ${editable || permanentSrc ? '' : 'is-readonly'}" data-sanc-slot="${esc(mem.id)}" style="${isFocused && editable ? 'border-color:var(--rose);box-shadow:0 0 0 2px rgba(156,74,91,0.16);' : ''}">
          <div data-sanc-preview="${esc(mem.id)}">
            ${renderAvatarHtml({
              src: drafts[mem.id],
              fallbackText: initials(mem.name),
              bgColor: mem.color || '#9c4a5b',
              size: 'kw-xl',
              alt: `${mem.name} Knot & Weave avatar`,
              sanctuary: true,
            })}
          </div>
          <div>
            <div class="row" style="justify-content:center;gap:6px;">
              <strong>${esc(mem.name)}</strong>
              ${currentMemberId() === mem.id ? '<span class="badge badge-rose">You</span>' : ''}
            </div>
            <div style="font-size:0.76rem;color:var(--text-secondary);margin-top:2px;">
              ${permanentSrc ? 'Permanent Knot & Weave avatar' : (hasPhoto ? 'Private Knot & Weave photo active' : 'Using Knot & Weave initials badge')}
            </div>
          </div>
          ${permanentSrc ? `
            <span class="badge badge-rose">🔒 Permanent Avatar</span>
          ` : editable ? `
            <div class="row" style="justify-content:center;gap:6px;margin-top:2px;">
              <label class="btn btn-sm btn-rose" style="cursor:pointer;">
                📷 ${hasPhoto ? 'Change Photo' : 'Upload Photo'}
                <input type="file" accept="image/*" data-sanc-file="${esc(mem.id)}" style="display:none;" />
              </label>
              <button type="button" class="btn btn-sm btn-ghost ${hasPhoto ? '' : 'hidden'}" data-sanc-clear="${esc(mem.id)}">Remove</button>
            </div>
          ` : `
            <div style="font-size:0.75rem;color:var(--text-muted);">
              Only ${esc(mem.name)} or Admin can change this avatar.
            </div>
          `}
        </div>
      `;
    }

    const bothPermanent = Boolean(getPermanentSanctuaryAvatar(mA) && getPermanentSanctuaryAvatar(mB));

    openModal(
      '🖼️ Knot & Weave Avatars',
      `
        <form id="sanctuary-avatars-form" class="form-grid">
          <div style="padding:11px 14px;border-radius:var(--radius-md);background:var(--rose-soft);border:1px solid #e7cfd5;font-size:0.83rem;color:#6e2d3b;line-height:1.45;">
            🔒 <strong>Separate from Your Main Profile Avatar:</strong> Avatars shown here appear <strong>only inside Knot &amp; Weave</strong> and stay completely separate from the main avatars shown to the rest of the household.
          </div>

          <div class="sanctuary-avatar-grid">
            ${renderPartnerSlotCard(mA)}
            ${renderPartnerSlotCard(mB)}
          </div>

          <div class="form-actions">
            ${bothPermanent ? `
              <button type="button" class="btn btn-rose" data-close-modal>Done</button>
            ` : `
              <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
              <button type="submit" class="btn btn-rose">Save Knot &amp; Weave Avatars</button>
            `}
          </div>
        </form>
      `,
      (body) => {
        function refreshSlot(mem) {
          const card = body.querySelector(`[data-sanc-slot="${mem.id}"]`);
          if (!card) return;
          const prevEl = card.querySelector(`[data-sanc-preview="${mem.id}"]`);
          const clearBtn = card.querySelector(`[data-sanc-clear="${mem.id}"]`);
          const statusEl = card.querySelector('strong')?.parentElement?.nextElementSibling;
          const fileInput = card.querySelector(`[data-sanc-file="${mem.id}"]`);
          const labelEl = fileInput?.closest('label');
          const hasPhoto = isValidAvatarSrc(drafts[mem.id]);
          if (prevEl) {
            prevEl.innerHTML = renderAvatarHtml({
              src: drafts[mem.id],
              fallbackText: initials(mem.name),
              bgColor: mem.color || '#9c4a5b',
              size: 'kw-xl',
              alt: `${mem.name} Knot & Weave avatar`,
              sanctuary: true,
            });
          }
          if (clearBtn) clearBtn.classList.toggle('hidden', !hasPhoto);
          if (statusEl) statusEl.textContent = hasPhoto ? 'Private Knot & Weave photo active' : 'Using Knot & Weave initials badge';
          if (labelEl) {
            const tn = Array.from(labelEl.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
            if (tn) tn.textContent = hasPhoto ? ' 📷 Change Photo ' : ' 📷 Upload Photo ';
          }
        }

        [mA, mB].forEach((mem) => {
          if (getPermanentSanctuaryAvatar(mem) || !canEditMember(mem.id)) return;
          const fileInput = body.querySelector(`[data-sanc-file="${mem.id}"]`);
          const clearBtn = body.querySelector(`[data-sanc-clear="${mem.id}"]`);

          fileInput?.addEventListener('change', async () => {
            const file = fileInput.files?.[0];
            if (!file) return;
            try {
              const dataUrl = await processAvatarImageFile(file);
              if (mem.avatar && dataUrl === mem.avatar) {
                showToast('Your Knot & Weave avatar must be different from your main profile avatar — please choose another photo.');
                return;
              }
              drafts[mem.id] = dataUrl;
              refreshSlot(mem);
            } catch (err) {
              showToast(err?.message || 'Could not process Knot & Weave avatar image');
            } finally {
              fileInput.value = '';
            }
          });

          clearBtn?.addEventListener('click', () => {
            drafts[mem.id] = null;
            refreshSlot(mem);
          });
        });

        body.querySelector('#sanctuary-avatars-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pair.pairKey)) return;
          [mA, mB].forEach((mem) => {
            if (!getPermanentSanctuaryAvatar(mem) && canEditMember(mem.id)) {
              setMemberSanctuaryAvatar(pair.pairKey, mem.id, drafts[mem.id]);
            }
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Updated Knot & Weave avatar(s)');
        });
      }
    );
  }

  function openPartnerCheckInModal(pairKey) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const meId = currentMemberId();
    const defaultMemberId = (!isAdmin() && meId) ? meId : mA.id;

    openModal(
      'Private Trust, Happiness & Love Check-In',
      `
        <form id="partner-checkin-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="pci-member">Partner Checking In</label>
              ${isAdmin()
                ? `<select id="pci-member" class="select-input">
                    <option value="${esc(mA.id)}" ${defaultMemberId === mA.id ? 'selected' : ''}>${esc(mA.name)}</option>
                    <option value="${esc(mB.id)}" ${defaultMemberId === mB.id ? 'selected' : ''}>${esc(mB.name)}</option>
                  </select>`
                : `<input type="hidden" id="pci-member" value="${esc(defaultMemberId)}" />
                   <div class="input" style="background:var(--bg-subtle);font-weight:600;">${esc(getMemberName(defaultMemberId))}</div>`
              }
            </div>
            <div class="field">
              <label for="pci-date">Date</label>
              <input id="pci-date" type="date" class="input" value="${todayIso()}" />
            </div>
          </div>

          <div class="field">
            <label for="pci-trust">Trust &amp; Emotional Safety: <strong id="pci-trust-val">8</strong>/10</label>
            <input id="pci-trust" type="range" min="1" max="10" value="8" style="width:100%;accent-color:var(--indigo);" />
          </div>
          <div class="field">
            <label for="pci-happiness">Overall Happiness Together: <strong id="pci-happiness-val">8</strong>/10</label>
            <input id="pci-happiness" type="range" min="1" max="10" value="8" style="width:100%;accent-color:var(--ochre);" />
          </div>
          <div class="field">
            <label for="pci-love">Love &amp; Closeness: <strong id="pci-love-val">9</strong>/10</label>
            <input id="pci-love" type="range" min="1" max="10" value="9" style="width:100%;accent-color:var(--rose);" />
          </div>
          <div class="field">
            <label for="pci-intimacy">Intimate &amp; Sexual Fulfillment: <strong id="pci-intimacy-val">8</strong>/10</label>
            <input id="pci-intimacy" type="range" min="1" max="10" value="8" style="width:100%;accent-color:var(--plum);" />
          </div>

          <div class="field">
            <label for="pci-note">What would help you feel most loved, desired, or connected this week?</label>
            <textarea id="pci-note" class="textarea" placeholder="Share a desire, boundary, appreciation, or romantic idea privately with your partner..."></textarea>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-rose">Save Private Check-In</button>
          </div>
        </form>
      `,
      (body) => {
        for (const key of ['trust', 'happiness', 'love', 'intimacy']) {
          const inp = body.querySelector(`#pci-${key}`);
          const out = body.querySelector(`#pci-${key}-val`);
          if (inp && out) inp.addEventListener('input', () => { out.textContent = inp.value; });
        }
        body.querySelector('#partner-checkin-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pairKey)) return;
          const memberId = isAdmin() ? body.querySelector('#pci-member').value : currentMemberId();
          const space = ensurePartnerSpace(pairKey);
          space.checkIns.unshift({
            id: uid('pci'),
            memberId,
            date: body.querySelector('#pci-date').value || todayIso(),
            trust: Number(body.querySelector('#pci-trust').value) || 8,
            happiness: Number(body.querySelector('#pci-happiness').value) || 8,
            love: Number(body.querySelector('#pci-love').value) || 8,
            intimacy: Number(body.querySelector('#pci-intimacy').value) || 8,
            note: body.querySelector('#pci-note').value.trim(),
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Saved private check-in — Trust, Happiness & Love updated');
        });
      }
    );
  }

  function openPartnerMomentModal(pairKey) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;

    openModal(
      'Log Intimate & Romantic Moment',
      `
        <form id="partner-moment-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="pm-cat">Connection Type</label>
              <select id="pm-cat" class="select-input">
                <option value="Physical Intimacy">Physical Intimacy</option>
                <option value="Romantic Date Night">Romantic Date Night</option>
                <option value="Affection & Touch">Affection &amp; Touch</option>
                <option value="Sensual Care & Relaxation">Sensual Care &amp; Relaxation</option>
                <option value="Deep Trust Conversation">Deep Trust Conversation</option>
                <option value="Playful Adventure">Playful Adventure</option>
              </select>
            </div>
            <div class="field">
              <label for="pm-init">Initiated By</label>
              <select id="pm-init" class="select-input">
                <option value="mutual">Mutual / Both Partners</option>
                <option value="${esc(mA.id)}">${esc(mA.name)}</option>
                <option value="${esc(mB.id)}">${esc(mB.name)}</option>
              </select>
            </div>
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="pm-title">Title / Highlight</label>
              <input id="pm-title" class="input" required placeholder="e.g., Unhurried evening together, Candlelit date night" />
            </div>
            <div class="field">
              <label for="pm-date">Date</label>
              <input id="pm-date" type="date" class="input" value="${todayIso()}" />
            </div>
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="pm-trust">Trust Boost (1–5)</label>
              <select id="pm-trust" class="select-input">
                <option value="5">5 — Deeply Strengthening</option>
                <option value="4" selected>4 — Strong</option>
                <option value="3">3 — Steady</option>
                <option value="2">2 — Mild</option>
                <option value="1">1 — Gentle</option>
              </select>
            </div>
            <div class="field">
              <label for="pm-happiness">Happiness Boost (1–5)</label>
              <select id="pm-happiness" class="select-input">
                <option value="5" selected>5 — Radiant</option>
                <option value="4">4 — High</option>
                <option value="3">3 — Good</option>
                <option value="2">2 — Mild</option>
                <option value="1">1 — Gentle</option>
              </select>
            </div>
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="pm-love">Love &amp; Romance Boost (1–5)</label>
              <select id="pm-love" class="select-input">
                <option value="5" selected>5 — Overflowing</option>
                <option value="4">4 — Strong</option>
                <option value="3">3 — Warm</option>
                <option value="2">2 — Mild</option>
                <option value="1">1 — Gentle</option>
              </select>
            </div>
            <div class="field">
              <label for="pm-sat">Intimate Satisfaction (1–5)</label>
              <select id="pm-sat" class="select-input">
                <option value="5" selected>5 — Amazing</option>
                <option value="4">4 — Great</option>
                <option value="3">3 — Good</option>
                <option value="2">2 — Needs More Time</option>
                <option value="1">1 — Check-In Needed</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="pm-notes">Private Reflection (Optional)</label>
            <textarea id="pm-notes" class="textarea" placeholder="What felt especially meaningful, exciting, or connecting?"></textarea>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-rose">Log Moment</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#partner-moment-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pairKey)) return;
          const title = body.querySelector('#pm-title').value.trim();
          if (!title) return;
          const space = ensurePartnerSpace(pairKey);
          space.logs.unshift({
            id: uid('pm'),
            date: body.querySelector('#pm-date').value || todayIso(),
            category: body.querySelector('#pm-cat').value,
            initiator: body.querySelector('#pm-init').value,
            title,
            trustImpact: Number(body.querySelector('#pm-trust').value) || 4,
            happinessImpact: Number(body.querySelector('#pm-happiness').value) || 4,
            loveImpact: Number(body.querySelector('#pm-love').value) || 4,
            satisfaction: Number(body.querySelector('#pm-sat').value) || 4,
            notes: body.querySelector('#pm-notes').value.trim(),
            createdBy: currentMemberId() || 'admin',
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Logged intimate moment in Knot & Weave');
        });
      }
    );
  }

  function openPartnerWishModal(pairKey) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const meId = currentMemberId();
    const defaultAuthor = (!isAdmin() && meId) ? meId : mA.id;

    openModal(
      'Add Private Wish, Preference or Boundary',
      `
        <form id="partner-wish-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="pw-author">Shared By</label>
              ${isAdmin()
                ? `<select id="pw-author" class="select-input">
                    <option value="${esc(mA.id)}" ${defaultAuthor === mA.id ? 'selected' : ''}>${esc(mA.name)}</option>
                    <option value="${esc(mB.id)}" ${defaultAuthor === mB.id ? 'selected' : ''}>${esc(mB.name)}</option>
                  </select>`
                : `<input type="hidden" id="pw-author" value="${esc(defaultAuthor)}" />
                   <div class="input" style="background:var(--bg-subtle);font-weight:600;">${esc(getMemberName(defaultAuthor))}</div>`
              }
            </div>
            <div class="field">
              <label for="pw-cat">Category</label>
              <select id="pw-cat" class="select-input">
                <option value="Intimacy Wish">Intimacy Wish</option>
                <option value="Romantic Date Idea">Romantic Date Idea</option>
                <option value="Preference / Turn-On">Preference / Turn-On</option>
                <option value="Boundary / Comfort Note">Boundary / Comfort Note</option>
                <option value="Playful Idea">Playful Idea</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="pw-title">Title</label>
            <input id="pw-title" class="input" required placeholder="e.g., Weekend getaway, Evening massage, More spontaneous affection" />
          </div>
          <div class="field">
            <label for="pw-notes">Details &amp; Context</label>
            <textarea id="pw-notes" class="textarea" placeholder="Share openly so your partner knows how to make it special and comfortable..."></textarea>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-rose">Add to Shared List</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#partner-wish-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pairKey)) return;
          const title = body.querySelector('#pw-title').value.trim();
          if (!title) return;
          const authorId = isAdmin() ? body.querySelector('#pw-author').value : currentMemberId();
          const space = ensurePartnerSpace(pairKey);
          space.wishes.unshift({
            id: uid('pw'),
            authorId,
            category: body.querySelector('#pw-cat').value,
            title,
            notes: body.querySelector('#pw-notes').value.trim(),
            status: 'Open',
            createdAt: todayIso(),
            enjoyedAt: null,
          });
          persistState();
          closeModal();
          renderApp();
          showToast('Added to your private shared list');
        });
      }
    );
  }

  function openPartnerNoteModal(pairKey, preselectToken = false) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const meId = currentMemberId();
    const defaultAuthor = (!isAdmin() && meId) ? meId : mA.id;
    const defaultRecipient = defaultAuthor === mA.id ? mB.id : mA.id;

    openModal(
      preselectToken ? 'Give Love Note with Redeemable Action Token' : 'Write Private Love Note & Action Token',
      `
        <form id="partner-note-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="pn-author">From</label>
              ${isAdmin()
                ? `<select id="pn-author" class="select-input">
                    <option value="${esc(mA.id)}" ${defaultAuthor === mA.id ? 'selected' : ''}>${esc(mA.name)} → For ${esc(mB.name)}</option>
                    <option value="${esc(mB.id)}" ${defaultAuthor === mB.id ? 'selected' : ''}>${esc(mB.name)} → For ${esc(mA.name)}</option>
                  </select>`
                : `<input type="hidden" id="pn-author" value="${esc(defaultAuthor)}" />
                   <div class="input" style="background:var(--bg-subtle);font-weight:600;">${esc(getMemberName(defaultAuthor))} → For ${esc(getMemberName(defaultRecipient))}</div>`
              }
            </div>
            <div class="field">
              <label for="pn-tag">Note Theme</label>
              <select id="pn-tag" class="select-input">
                <option value="Love">Love &amp; Romance</option>
                <option value="Trust">Trust &amp; Safety</option>
                <option value="Desire">Desire &amp; Attraction</option>
                <option value="Gratitude">Gratitude &amp; Joy</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="pn-message">Love Note Message</label>
            <textarea id="pn-message" class="textarea" required placeholder="Tell your partner something you love, appreciate, or look forward to together..."></textarea>
          </div>

          <div class="token-attach-box">
            <label class="toggle-label" style="font-weight:700;color:#7a4e10;">
              <input type="checkbox" id="pn-attach-token" ${preselectToken ? 'checked' : ''} />
              <span>🎟️ Attach a Redeemable Action Token (your partner can cash this in later)</span>
            </label>
            <div id="pn-token-fields" class="form-grid ${preselectToken ? '' : 'hidden'}" style="gap:10px;">
              <div class="field">
                <label for="pn-token-preset">Preassigned Action Preset</label>
                <select id="pn-token-preset" class="select-input">
                  ${PARTNER_TOKEN_PRESETS.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="pn-token-action">Preassigned Action (What this token redeems for)</label>
                <input id="pn-token-action" class="input" value="${esc(PARTNER_TOKEN_PRESETS[0])}" placeholder="e.g., 30-min sensual massage, Romantic date night, Uninterrupted evening together" />
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label for="pn-token-uses">Number of Uses / Tokens</label>
                  <select id="pn-token-uses" class="select-input">
                    ${[1, 2, 3, 5, 10].map((n) => `<option value="${n}">${n} ${n === 1 ? 'use' : 'uses'}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label for="pn-token-exp">Expiration Date (Optional)</label>
                  <input id="pn-token-exp" type="date" class="input" />
                </div>
              </div>
              <div class="field">
                <label for="pn-token-details">Redemption Details / Terms (Optional)</label>
                <input id="pn-token-details" class="input" placeholder="e.g., Redeem any evening — no questions asked!" />
              </div>
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-rose" id="pn-submit-btn">${preselectToken ? '🎟️ Send Love Note & Token' : 'Send Private Note'}</button>
          </div>
        </form>
      `,
      (body) => {
        const chk = body.querySelector('#pn-attach-token');
        const fields = body.querySelector('#pn-token-fields');
        const preset = body.querySelector('#pn-token-preset');
        const actionInp = body.querySelector('#pn-token-action');
        const submitBtn = body.querySelector('#pn-submit-btn');

        function syncTokenUi() {
          const on = chk.checked;
          fields.classList.toggle('hidden', !on);
          actionInp.required = on;
          submitBtn.textContent = on ? '🎟️ Send Love Note & Token' : 'Send Private Note';
        }
        chk.addEventListener('change', syncTokenUi);
        preset.addEventListener('change', () => {
          if (preset.value === 'Custom Action…') {
            actionInp.value = '';
            actionInp.focus();
          } else {
            actionInp.value = preset.value;
          }
        });
        syncTokenUi();

        body.querySelector('#partner-note-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pairKey)) return;
          const message = body.querySelector('#pn-message').value.trim();
          if (!message) return;
          const authorId = isAdmin() ? body.querySelector('#pn-author').value : currentMemberId();
          const recipientId = authorId === mA.id ? mB.id : mA.id;
          let tokenObj = null;
          if (chk.checked) {
            const actionTitle = actionInp.value.trim();
            if (!actionTitle) {
              showToast('Enter the preassigned action for the token');
              return;
            }
            const totalUses = Math.max(1, Number(body.querySelector('#pn-token-uses').value) || 1);
            tokenObj = {
              actionTitle,
              details: body.querySelector('#pn-token-details').value.trim(),
              totalUses,
              usesRemaining: totalUses,
              expiresOn: body.querySelector('#pn-token-exp').value || null,
              redemptions: [],
            };
          }
          const space = ensurePartnerSpace(pairKey);
          space.notes.unshift({
            id: uid('pn'),
            authorId,
            recipientId,
            date: todayIso(),
            tag: body.querySelector('#pn-tag').value,
            message,
            token: tokenObj,
          });
          appState.partnerTab = 'notes';
          appState.partnerModule = 'notes';
          persistState();
          closeModal();
          renderApp();
          showToast(tokenObj ? `🎟️ Love note & "${tokenObj.actionTitle}" token sent!` : 'Private note shared in Knot & Weave');
        });
      }
    );
  }

  function openRedeemTokenModal(pairKey, noteId) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const space = ensurePartnerSpace(pairKey);
    const note = space.notes.find((n) => n.id === noteId);
    if (!note || !note.token) return;
    if ((Number(note.token.usesRemaining) || 0) <= 0) {
      return showToast('This action token has no uses remaining');
    }
    const recipientId = note.recipientId || (note.authorId === mA.id ? mB.id : mA.id);
    if (!isAdmin() && currentMemberId() !== recipientId) {
      return showToast(`Only ${getMemberName(recipientId)} (or Admin) can redeem this token`);
    }

    openModal(
      '🎟️ Redeem Action Token',
      `
        <form id="redeem-token-form" class="form-grid">
          <div class="action-token-ticket" style="margin-top:0;">
            <div class="action-token-head">
              <span class="badge badge-ochre">🎟️ ACTION TOKEN</span>
              <span class="badge badge-rose tabular">${note.token.usesRemaining} of ${note.token.totalUses} use(s) left</span>
            </div>
            <div class="action-token-title">${esc(note.token.actionTitle)}</div>
            <div style="font-size:0.83rem;color:var(--text-secondary);">
              Given by <strong>${esc(getMemberName(note.authorId))}</strong> for <strong>${esc(getMemberName(recipientId))}</strong>
              ${note.token.details ? ` · ${esc(note.token.details)}` : ''}
            </div>
          </div>
          <div class="field">
            <label for="rt-note">When / How Would You Like to Cash This In? (Optional)</label>
            <textarea id="rt-note" class="textarea" placeholder="e.g., Tonight at 9pm after the house is quiet!"></textarea>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-rose">✨ Redeem Token Now</button>
          </div>
        </form>
      `,
      (body) => {
        body.querySelector('#redeem-token-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pairKey)) return;
          if ((Number(note.token.usesRemaining) || 0) <= 0) return;
          note.token.usesRemaining = Math.max(0, (Number(note.token.usesRemaining) || 1) - 1);
          if (!Array.isArray(note.token.redemptions)) note.token.redemptions = [];
          note.token.redemptions.unshift({
            id: uid('tr'),
            redeemedBy: recipientId,
            redeemedAt: todayIso(),
            note: body.querySelector('#rt-note').value.trim(),
            status: 'Pending',
            fulfilledAt: null,
          });
          persistState();
          closeModal();
          renderApp();
          showToast(`🎟️ Redeemed "${note.token.actionTitle}" from ${getMemberName(note.authorId)}!`);
        });
      }
    );
  }

  function openPartnerUploadMediaModal(pairKey, defaultCollection = 'for-partner') {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const meId = currentMemberId();
    const defaultUploader = (!isAdmin() && meId) ? meId : mA.id;
    const isTogether = defaultCollection === 'together-videos';

    openModal(
      isTogether ? 'Store Video Made Together (Watch Later)' : 'Upload Photos / Videos for Partner',
      `
        <form id="partner-media-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="pmu-collection">Vault Collection</label>
              <select id="pmu-collection" class="select-input">
                <option value="for-partner" ${defaultCollection === 'for-partner' ? 'selected' : ''}>For One Another (Photo / Video)</option>
                <option value="together-videos" ${defaultCollection === 'together-videos' ? 'selected' : ''}>Videos Made Together (Watch Later)</option>
              </select>
            </div>
            <div class="field">
              <label for="pmu-uploader">Uploaded By</label>
              ${isAdmin()
                ? `<select id="pmu-uploader" class="select-input">
                    <option value="${esc(mA.id)}" ${defaultUploader === mA.id ? 'selected' : ''}>${esc(mA.name)}</option>
                    <option value="${esc(mB.id)}" ${defaultUploader === mB.id ? 'selected' : ''}>${esc(mB.name)}</option>
                  </select>`
                : `<input type="hidden" id="pmu-uploader" value="${esc(defaultUploader)}" />
                   <div class="input" style="background:var(--bg-subtle);font-weight:600;">${esc(getMemberName(defaultUploader))}</div>`
              }
            </div>
          </div>

          <div class="field">
            <label for="pmu-files" id="pmu-file-label">${isTogether ? 'Select Video File(s)' : 'Select Photo(s) or Video(s)'}</label>
            <label class="upload-dropzone" for="pmu-files">
              <div style="font-size:1.5rem;">📸 🎬</div>
              <div style="font-weight:700;color:var(--rose);">Click to choose photos or videos from your device</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">Stored privately for both partners &amp; Admin only · Supports images &amp; videos</div>
              <div id="pmu-file-summary" style="font-size:0.8rem;font-weight:600;color:var(--pine);margin-top:4px;"></div>
              <input id="pmu-files" type="file" accept="${isTogether ? 'video/*' : 'image/*,video/*'}" multiple required style="display:none;" />
            </label>
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="pmu-title">Title (Optional — defaults to filename)</label>
              <input id="pmu-title" class="input" placeholder="e.g., Surprise for tonight, Date night video" />
            </div>
            <div class="field">
              <label for="pmu-date">Date</label>
              <input id="pmu-date" type="date" class="input" value="${todayIso()}" />
            </div>
          </div>

          <div class="field">
            <label for="pmu-caption">Private Note / Caption (Optional)</label>
            <textarea id="pmu-caption" class="textarea" placeholder="Add a personal note for your partner..."></textarea>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-rose" id="pmu-submit">🔒 Upload to Private Vault</button>
          </div>
        </form>
      `,
      (body) => {
        const colSel = body.querySelector('#pmu-collection');
        const fileInput = body.querySelector('#pmu-files');
        const fileLabel = body.querySelector('#pmu-file-label');
        const fileSummary = body.querySelector('#pmu-file-summary');
        const submitBtn = body.querySelector('#pmu-submit');

        colSel.addEventListener('change', () => {
          const isVidOnly = colSel.value === 'together-videos';
          fileInput.accept = isVidOnly ? 'video/*' : 'image/*,video/*';
          fileLabel.textContent = isVidOnly ? 'Select Video File(s)' : 'Select Photo(s) or Video(s)';
        });

        fileInput.addEventListener('change', () => {
          const files = Array.from(fileInput.files || []);
          if (!files.length) {
            fileSummary.textContent = '';
            return;
          }
          const totalBytes = files.reduce((s, f) => s + f.size, 0);
          fileSummary.textContent = files.length === 1
            ? `Selected: ${files[0].name} (${fmtBytes(files[0].size)})`
            : `Selected ${files.length} files (${fmtBytes(totalBytes)} total)`;
        });

        body.querySelector('#partner-media-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pairKey)) return;
          const files = Array.from(fileInput.files || []);
          if (!files.length) return showToast('Please select at least one photo or video');

          const collection = colSel.value === 'together-videos' ? 'together-videos' : 'for-partner';
          const uploadedBy = isAdmin() ? body.querySelector('#pmu-uploader').value : currentMemberId();
          const forPartnerId = collection === 'together-videos'
            ? 'both'
            : (uploadedBy === mA.id ? mB.id : mA.id);
          const baseTitle = body.querySelector('#pmu-title').value.trim();
          const caption = body.querySelector('#pmu-caption').value.trim();
          const date = body.querySelector('#pmu-date').value || todayIso();

          submitBtn.disabled = true;
          submitBtn.textContent = 'Uploading…';

          try {
            const space = ensurePartnerSpace(pairKey);
            for (let i = 0; i < files.length; i++) {
              const file = files[i];
              const isVideo = (file.type || '').startsWith('video/') || /\.(mp4|webm|mov|m4v|ogg)$/i.test(file.name);
              const mediaId = uid('pmed');
              const storage = await PartnerMediaStore.saveFile(mediaId, file);
              const cleanFileName = file.name.replace(/\.[^/.]+$/, '');
              const title = baseTitle
                ? (files.length > 1 ? `${baseTitle} (${i + 1})` : baseTitle)
                : (cleanFileName || (isVideo ? 'Private Video' : 'Private Photo'));

              space.media.unshift({
                id: mediaId,
                collection,
                kind: isVideo ? 'video' : 'photo',
                title,
                caption,
                uploadedBy,
                forPartnerId,
                date,
                mimeType: file.type || (isVideo ? 'video/mp4' : 'image/jpeg'),
                fileName: file.name,
                fileSize: file.size,
                storage,
                watched: false,
                favorited: false,
              });
            }
            appState.partnerTab = 'vault';
            appState.partnerModule = 'vault';
            appState.partnerVaultFilter = collection;
            persistState();
            closeModal();
            renderApp();
            showToast(`🔒 Saved ${files.length} private file${files.length === 1 ? '' : 's'} to Partner Vault`);
          } catch (err) {
            submitBtn.disabled = false;
            submitBtn.textContent = '🔒 Upload to Private Vault';
            showToast(`Upload failed: ${err.message || 'Unknown error'}`);
          }
        });
      }
    );
  }

  function openPartnerPhotoShootModal(pairKey, existingShootId = null) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const space = ensurePartnerSpace(pairKey);
    const existingShoot = existingShootId ? space.photoShoots.find((s) => s.id === existingShootId) : null;
    const isAppend = Boolean(existingShoot);

    openModal(
      isAppend ? `Add Photos — ${existingShoot.title}` : 'New Photo Shoot Together',
      `
        <form id="partner-shoot-form" class="form-grid">
          ${!isAppend ? `
            <div class="form-row-2">
              <div class="field">
                <label for="ps-title">Photo Shoot Title</label>
                <input id="ps-title" class="input" required placeholder="e.g., Anniversary Weekend Shoot, Candlelight Set" />
              </div>
              <div class="field">
                <label for="ps-date">Date Taken</label>
                <input id="ps-date" type="date" class="input" value="${todayIso()}" />
              </div>
            </div>
            <div class="field">
              <label for="ps-notes">Album Notes (Optional)</label>
              <textarea id="ps-notes" class="textarea" placeholder="Favorite memories, theme, or notes about this shoot..."></textarea>
            </div>
          ` : `
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">
              Add more photos to <strong>${esc(existingShoot.title)}</strong> (${existingShoot.photos.length} photo(s) currently saved).
            </p>
          `}

          <div class="field">
            <label for="ps-files">Select Photo Shoot Images (Multiple allowed)</label>
            <label class="upload-dropzone" for="ps-files">
              <div style="font-size:1.5rem;">📷✨</div>
              <div style="font-weight:700;color:var(--rose);">Click to choose one or multiple photos</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">Creates a private gallery you can browse together anytime</div>
              <div id="ps-file-summary" style="font-size:0.8rem;font-weight:600;color:var(--pine);margin-top:4px;"></div>
              <input id="ps-files" type="file" accept="image/*" multiple required style="display:none;" />
            </label>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
            <button type="submit" class="btn btn-rose" id="ps-submit">${isAppend ? 'Add Photos to Shoot' : 'Save Photo Shoot Album'}</button>
          </div>
        </form>
      `,
      (body) => {
        const fileInput = body.querySelector('#ps-files');
        const summary = body.querySelector('#ps-file-summary');
        const submitBtn = body.querySelector('#ps-submit');

        fileInput.addEventListener('change', () => {
          const files = Array.from(fileInput.files || []);
          if (!files.length) {
            summary.textContent = '';
            return;
          }
          const totalBytes = files.reduce((s, f) => s + f.size, 0);
          summary.textContent = `${files.length} photo${files.length === 1 ? '' : 's'} selected (${fmtBytes(totalBytes)})`;
        });

        body.querySelector('#partner-shoot-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pairKey)) return;
          const files = Array.from(fileInput.files || []);
          if (!files.length) return showToast('Select at least one photo');

          submitBtn.disabled = true;
          submitBtn.textContent = 'Saving photos…';

          try {
            const uploadedPhotos = [];
            for (const file of files) {
              const mediaId = uid('pmed');
              const storage = await PartnerMediaStore.saveFile(mediaId, file);
              uploadedPhotos.push({
                id: mediaId,
                mimeType: file.type || 'image/jpeg',
                fileName: file.name,
                fileSize: file.size,
                storage,
              });
            }

            if (isAppend) {
              existingShoot.photos.push(...uploadedPhotos);
            } else {
              const title = body.querySelector('#ps-title').value.trim();
              if (!title) return;
              space.photoShoots.unshift({
                id: uid('pshoot'),
                title,
                date: body.querySelector('#ps-date').value || todayIso(),
                notes: body.querySelector('#ps-notes').value.trim(),
                createdBy: currentMemberId() || 'admin',
                photos: uploadedPhotos,
              });
            }
            appState.partnerTab = 'vault';
            appState.partnerModule = 'vault';
            appState.partnerVaultFilter = 'photo-shoots';
            persistState();
            closeModal();
            renderApp();
            showToast(isAppend ? `Added ${uploadedPhotos.length} photo(s) to "${existingShoot.title}"` : `📷 Saved photo shoot (${uploadedPhotos.length} photo(s))`);
          } catch (err) {
            submitBtn.disabled = false;
            submitBtn.textContent = isAppend ? 'Add Photos to Shoot' : 'Save Photo Shoot Album';
            showToast(`Could not save photos: ${err.message || 'Unknown error'}`);
          }
        });
      }
    );
  }

  function openMediaLightboxModal(pairKey, { type, mediaId = null, shootId = null, photoIndex = 0 }) {
    if (!canAccessPairKey(pairKey)) return showToast('Private Knot & Weave access required');
    const space = ensurePartnerSpace(pairKey);

    if (type === 'media') {
      const item = space.media.find((m) => m.id === mediaId);
      if (!item) return;
      const isVid = item.kind === 'video';
      const subtitle = item.collection === 'together-videos'
        ? `Video Made Together · ${item.date} · ${fmtBytes(item.fileSize)}`
        : `From ${getMemberName(item.uploadedBy)} → For ${getMemberName(item.forPartnerId)} · ${item.date} · ${fmtBytes(item.fileSize)}`;

      openModal(
        item.title,
        `
          <div class="stack" style="gap:12px;">
            <div class="lightbox-stage">
              ${isVid
                ? `<video controls playsinline autoplay data-media-id="${esc(item.id)}" data-media-storage="${esc(item.storage || 'idb')}"></video>`
                : `<img alt="${esc(item.title)}" data-media-id="${esc(item.id)}" data-media-storage="${esc(item.storage || 'idb')}" />`
              }
            </div>
            <div class="row-between">
              <div>
                <div style="font-size:0.84rem;color:var(--text-secondary);">${esc(subtitle)}</div>
                ${item.caption ? `<div class="partner-note-quote" style="margin-top:8px;">“${esc(item.caption)}”</div>` : ''}
              </div>
              <div class="row">
                ${isVid ? `<button type="button" class="btn btn-sm ${item.watched ? 'btn-primary' : 'btn-secondary'}" id="lb-toggle-watched">${item.watched ? '✓ Watched' : 'Mark Watched'}</button>` : ''}
                <a class="btn btn-sm btn-secondary" download="${esc(item.fileName || item.title)}" data-media-id="${esc(item.id)}" data-media-storage="${esc(item.storage || 'idb')}">⬇ Download</a>
              </div>
            </div>
          </div>
        `,
        (body) => {
          PartnerMediaStore.hydrateMediaIn(body);
          const watchBtn = body.querySelector('#lb-toggle-watched');
          if (watchBtn) {
            watchBtn.addEventListener('click', () => {
              item.watched = !item.watched;
              watchBtn.textContent = item.watched ? '✓ Watched' : 'Mark Watched';
              watchBtn.className = `btn btn-sm ${item.watched ? 'btn-primary' : 'btn-secondary'}`;
              persistState();
              renderApp();
            });
          }
        },
        { wide: true }
      );
      return;
    }

    if (type === 'shoot') {
      const shoot = space.photoShoots.find((s) => s.id === shootId);
      if (!shoot || !shoot.photos.length) return;
      let idx = Math.max(0, Math.min(shoot.photos.length - 1, Number(photoIndex) || 0));

      function renderShootLightbox() {
        const photo = shoot.photos[idx];
        openModal(
          `${shoot.title} (${idx + 1} / ${shoot.photos.length})`,
          `
            <div class="stack" style="gap:12px;">
              <div class="lightbox-stage">
                <img alt="${esc(shoot.title)} photo ${idx + 1}" data-media-id="${esc(photo.id)}" data-media-storage="${esc(photo.storage || 'idb')}" />
              </div>
              <div class="row-between">
                <div class="row">
                  <button type="button" class="btn btn-sm btn-secondary" id="lb-prev" ${idx <= 0 ? 'disabled' : ''}>← Previous</button>
                  <button type="button" class="btn btn-sm btn-secondary" id="lb-next" ${idx >= shoot.photos.length - 1 ? 'disabled' : ''}>Next →</button>
                  <span style="font-size:0.82rem;color:var(--text-secondary);">${esc(photo.fileName || '')} (${fmtBytes(photo.fileSize)})</span>
                </div>
                <div class="row">
                  <a class="btn btn-sm btn-secondary" download="${esc(photo.fileName || 'photo.jpg')}" data-media-id="${esc(photo.id)}" data-media-storage="${esc(photo.storage || 'idb')}">⬇ Download</a>
                  <button type="button" class="btn btn-sm btn-danger" id="lb-del-photo">Remove Photo</button>
                </div>
              </div>
              ${shoot.photos.length > 1 ? `
                <div class="lightbox-strip">
                  ${shoot.photos.map((p, i) => `
                    <button type="button" class="lightbox-strip-thumb ${i === idx ? 'active' : ''}" data-lb-jump="${i}">
                      <img alt="Photo ${i + 1}" data-media-id="${esc(p.id)}" data-media-storage="${esc(p.storage || 'idb')}" />
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `,
          (body) => {
            PartnerMediaStore.hydrateMediaIn(body);
            body.querySelector('#lb-prev')?.addEventListener('click', () => {
              if (idx > 0) { idx -= 1; renderShootLightbox(); }
            });
            body.querySelector('#lb-next')?.addEventListener('click', () => {
              if (idx < shoot.photos.length - 1) { idx += 1; renderShootLightbox(); }
            });
            body.querySelectorAll('[data-lb-jump]').forEach((btn) => {
              btn.addEventListener('click', () => {
                idx = Number(btn.dataset.lbJump) || 0;
                renderShootLightbox();
              });
            });
            body.querySelector('#lb-del-photo')?.addEventListener('click', async () => {
              if (!confirm('Remove this photo from the photo shoot?')) return;
              const removed = shoot.photos.splice(idx, 1)[0];
              if (removed) await PartnerMediaStore.deleteFile(removed.id, removed.storage);
              persistState();
              renderApp();
              if (shoot.photos.length === 0) {
                closeModal();
              } else {
                idx = Math.min(idx, shoot.photos.length - 1);
                renderShootLightbox();
              }
            });
          },
          { wide: true }
        );
      }

      renderShootLightbox();
    }
  }

  function openPartnerQaBankModal(pairKey, initialTab = 'upload') {
    if (!canAccessPairKey(pairKey)) return;
    const members = getQaPairMembers(pairKey);
    if (!members) return;
    const [mA, mB] = members;
    const space = ensurePartnerSpace(pairKey);
    const qa = normalizeDailyQaSchema(space);

    let activeTab = initialTab === 'bank' ? 'bank' : 'upload';
    let searchQuery = '';
    let pendingFileName = '';
    let pendingStatus = '';
    let pendingStatusTone = 'neutral'; // 'neutral' | 'success' | 'warn'
    let pendingLinesText = '';
    let pendingCategory = '';

    function countReadyLines(txt) {
      return String(txt || '')
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length >= 4).length;
    }

    function renderModal() {
      const today = localTodayIso();
      const todayEntry = qa.days[today];
      const todayHasAnyAnswer = Boolean(todayEntry && Object.keys(todayEntry.answers || {}).length > 0);
      const activePool = getActiveQaPool(space);
      const filteredCustom = qa.questionBank.filter((q) => {
        if (!searchQuery.trim()) return true;
        const term = searchQuery.trim().toLowerCase();
        return q.text.toLowerCase().includes(term) || (q.sourceName || '').toLowerCase().includes(term) || (q.category || '').toLowerCase().includes(term);
      });
      const readyCount = countReadyLines(pendingLinesText);
      const defaultOnlyCustom = qa.questionBank.length === 0 ? readyCount >= 3 : !qa.includeBuiltIn;

      openModal(
        '💬 Daily Q&A — Upload Question List & Bank',
        `
          <div class="stack" style="gap:14px;">
            <div class="tabs" style="margin-bottom:0;">
              <button type="button" class="tab-btn ${activeTab === 'upload' ? 'active' : ''}" data-qa-modal-tab="upload">📄 Upload File / Add Questions</button>
              <button type="button" class="tab-btn ${activeTab === 'bank' ? 'active' : ''}" data-qa-modal-tab="bank">📚 Question Bank &amp; Settings (${qa.questionBank.length} custom · ${activePool.length} active)</button>
            </div>

            ${activeTab === 'upload' ? `
              <form id="qa-upload-import-form" class="form-grid">
                <label class="upload-dropzone" id="qa-pdf-dropzone" for="qa-pdf-file-input">
                  <div style="font-size:1.7rem;line-height:1;">📄</div>
                  <div style="font-weight:700;color:var(--rose);">Upload a question list (.doc, .docx, .txt, or .pdf)</div>
                  <div style="font-size:0.8rem;color:var(--text-secondary);">
                    Click to choose or drag &amp; drop a <strong>.doc</strong>, <strong>.docx</strong>, <strong>.txt</strong>, or <strong>.pdf</strong> file — parsed privately right in your browser.
                  </div>
                  <input id="qa-pdf-file-input" type="file" accept=".doc,.docx,.txt,.pdf,.csv,.md,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,application/pdf" style="display:none;" />
                </label>

                <div id="qa-parse-status" class="qa-parse-status ${pendingStatus ? '' : 'hidden'} ${pendingStatusTone}">
                  ${esc(pendingStatus)}
                </div>

                <div class="form-row-2">
                  <div class="field">
                    <label for="qa-import-source">Source Label / File Name</label>
                    <input id="qa-import-source" class="input" placeholder="e.g. Couples Questions.docx" value="${esc(pendingFileName)}" />
                  </div>
                  <div class="field">
                    <label for="qa-import-category">Category Tag (Optional)</label>
                    <input id="qa-import-category" class="input" placeholder="e.g. Question List, Deep Talk, Romance" value="${esc(pendingCategory)}" />
                  </div>
                </div>

                <div class="field">
                  <div class="row-between" style="margin-bottom:5px;">
                    <label for="qa-import-lines" style="margin-bottom:0;">Questions to Import (one per line — review or edit freely)</label>
                    <span id="qa-ready-count" class="badge ${readyCount > 0 ? 'badge-rose' : 'badge-neutral'} tabular">${readyCount} question${readyCount === 1 ? '' : 's'} ready</span>
                  </div>
                  <textarea id="qa-import-lines" class="textarea" rows="8" placeholder="Upload a .doc, .docx, .txt, or .pdf file above to extract questions automatically, or paste/type questions here (one per line)…">${esc(pendingLinesText)}</textarea>
                </div>

                <div class="qa-import-options">
                  <label class="toggle-label">
                    <input type="checkbox" id="qa-opt-replace-today" ${!todayHasAnyAnswer ? 'checked' : ''} />
                    <span>${todayHasAnyAnswer ? 'Also swap today’s unanswered partner prompt to a question from this upload' : 'Draw today’s Daily Q&A from this upload right away'}</span>
                  </label>
                  <label class="toggle-label">
                    <input type="checkbox" id="qa-opt-only-custom" ${defaultOnlyCustom ? 'checked' : ''} />
                    <span>Use only my uploaded/custom questions for daily draws (turn off 24 built-in prompts)</span>
                  </label>
                </div>

                <div class="form-actions">
                  <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
                  <button type="submit" class="btn btn-rose" id="qa-import-submit-btn">⬆ Import Questions to Bank</button>
                </div>
              </form>
            ` : `
              <div class="stack" style="gap:14px;">
                <div class="qa-settings-box">
                  <div class="form-row-2">
                    <div class="field">
                      <label for="qa-mode-select">Daily Question Pairing Mode</label>
                      <select id="qa-mode-select" class="select-input">
                        <option value="shared" ${qa.questionMode === 'shared' ? 'selected' : ''}>Shared daily question (both answer the same prompt)</option>
                        <option value="individual" ${qa.questionMode === 'individual' ? 'selected' : ''}>Individual random questions (each partner gets their own)</option>
                      </select>
                    </div>
                    <div class="field" style="display:flex;flex-direction:column;justify-content:flex-end;">
                      <label class="toggle-label" style="padding:10px 12px;border:1px solid var(--border-light);border-radius:var(--radius-sm);background:#fff;">
                        <input type="checkbox" id="qa-include-builtin" ${qa.includeBuiltIn ? 'checked' : ''} />
                        <span>Include 24 built-in starter prompts</span>
                      </label>
                    </div>
                  </div>
                  <div style="font-size:0.79rem;color:var(--text-secondary);">
                    Active rotation pool: <strong>${activePool.length}</strong> question${activePool.length === 1 ? '' : 's'}
                    (${qa.questionBank.length} uploaded/custom${qa.includeBuiltIn || qa.questionBank.length === 0 ? ` + ${PARTNER_QA_DEFAULT_QUESTIONS.length} built-in` : ''}).
                    Questions won’t repeat until you’ve cycled through the whole pool.
                  </div>
                </div>

                ${qa.uploadedSources.length > 0 ? `
                  <div>
                    <div style="font-weight:700;font-size:0.86rem;color:var(--rose);margin-bottom:8px;">📄 Uploaded Question Lists (${qa.uploadedSources.length})</div>
                    <div class="item-list">
                      ${qa.uploadedSources.map((src) => {
                        const liveCount = qa.questionBank.filter((q) => q.sourceId === src.id).length;
                        return `
                          <div class="item-row">
                            <div>
                              <div class="item-title">📄 ${esc(src.fileName)}</div>
                              <div class="item-meta">${liveCount} active question${liveCount === 1 ? '' : 's'} · Imported ${esc(src.uploadedAt)}</div>
                            </div>
                            <button type="button" class="btn btn-sm btn-ghost" data-qa-del-source="${esc(src.id)}">Remove List</button>
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                ` : ''}

                <div>
                  <div class="row-between" style="margin-bottom:8px;gap:8px;flex-wrap:wrap;">
                    <div style="font-weight:700;font-size:0.86rem;">Custom &amp; Uploaded Questions (${qa.questionBank.length})</div>
                    <div class="row" style="gap:6px;">
                      <input id="qa-bank-search" class="input" style="padding:6px 10px;font-size:0.82rem;width:200px;" placeholder="Filter questions…" value="${esc(searchQuery)}" />
                      ${qa.questionBank.length > 0 ? `<button type="button" class="btn btn-sm btn-ghost" id="qa-clear-custom-btn">Clear All Custom</button>` : ''}
                    </div>
                  </div>
                  ${qa.questionBank.length === 0
                    ? `<div class="empty-state" style="padding:18px;">No uploaded or custom questions yet. Switch to the <strong>Upload File / Add Questions</strong> tab to import a .doc, .docx, .txt, or .pdf list!</div>`
                    : filteredCustom.length === 0
                      ? `<div class="empty-state" style="padding:16px;">No custom questions match “${esc(searchQuery)}”.</div>`
                      : `<div class="qa-bank-list">
                          ${filteredCustom.map((q, idx) => `
                            <div class="qa-bank-row">
                              <span class="qa-bank-idx">${idx + 1}.</span>
                              <div style="flex:1;min-width:0;">
                                <div class="qa-bank-text">${esc(q.text)}</div>
                                <div class="qa-bank-meta">${esc(q.sourceName || 'Custom')}${q.category ? ` · ${esc(q.category)}` : ''}</div>
                              </div>
                              <button type="button" class="icon-btn" style="width:28px;height:28px;font-size:0.75rem;" title="Remove question" data-qa-del-q="${esc(q.id)}">✕</button>
                            </div>
                          `).join('')}
                        </div>`
                  }
                </div>

                <div class="form-actions">
                  <button type="button" class="btn btn-secondary" data-qa-modal-tab="upload">+ Upload Another File</button>
                  <button type="button" class="btn btn-rose" data-close-modal>Done</button>
                </div>
              </div>
            `}
          </div>
        `,
        (body) => {
          body.querySelectorAll('[data-qa-modal-tab]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const linesEl = body.querySelector('#qa-import-lines');
              if (linesEl) pendingLinesText = linesEl.value;
              const srcEl = body.querySelector('#qa-import-source');
              if (srcEl) pendingFileName = srcEl.value;
              const catEl = body.querySelector('#qa-import-category');
              if (catEl) pendingCategory = catEl.value;
              activeTab = btn.dataset.qaModalTab;
              renderModal();
            });
          });

          if (activeTab === 'upload') {
            const fileInput = body.querySelector('#qa-pdf-file-input');
            const dropzone = body.querySelector('#qa-pdf-dropzone');
            const statusEl = body.querySelector('#qa-parse-status');
            const linesEl = body.querySelector('#qa-import-lines');
            const sourceEl = body.querySelector('#qa-import-source');
            const catEl = body.querySelector('#qa-import-category');
            const countBadge = body.querySelector('#qa-ready-count');
            const onlyCustomChk = body.querySelector('#qa-opt-only-custom');

            function updateReadyBadge() {
              const n = countReadyLines(linesEl.value);
              countBadge.textContent = `${n} question${n === 1 ? '' : 's'} ready`;
              countBadge.className = `badge ${n > 0 ? 'badge-rose' : 'badge-neutral'} tabular`;
            }

            async function handleSelectedFile(file) {
              if (!file) return;
              pendingFileName = file.name;
              if (sourceEl) sourceEl.value = file.name;
              if (catEl && !catEl.value.trim()) {
                catEl.value = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 32);
                pendingCategory = catEl.value;
              }
              statusEl.classList.remove('hidden', 'success', 'warn', 'neutral');
              statusEl.classList.add('neutral');
              statusEl.textContent = `Parsing "${file.name}"…`;

              try {
                const res = await PdfQuestionExtractor.extractFromFile(file);
                if (res.questions.length > 0) {
                  pendingLinesText = res.questions.join('\n');
                  linesEl.value = pendingLinesText;
                  pendingStatus = `✓ Extracted ${res.questions.length} question${res.questions.length === 1 ? '' : 's'} from "${file.name}". Review or edit below, then click Import.`;
                  pendingStatusTone = 'success';
                  statusEl.classList.remove('neutral', 'warn');
                  statusEl.classList.add('success');
                  statusEl.textContent = pendingStatus;
                  if (onlyCustomChk && res.questions.length >= 3 && qa.questionBank.length === 0) {
                    onlyCustomChk.checked = true;
                  }
                } else {
                  pendingStatus = res.fileType === 'pdf'
                    ? `⚠️ No selectable text was found in "${file.name}". If this PDF is a scanned image or uses custom font encoding, copy & paste the questions below (one per line).`
                    : res.fileType === 'doc'
                      ? `⚠️ Could not extract text from "${file.name}". If it’s password-protected or an older binary .doc format, save it as .docx/.txt or paste the questions below (one per line).`
                      : `⚠️ Could not find questions in "${file.name}". Paste or type questions below (one per line).`;
                  pendingStatusTone = 'warn';
                  statusEl.classList.remove('neutral', 'success');
                  statusEl.classList.add('warn');
                  statusEl.textContent = pendingStatus;
                }
                updateReadyBadge();
              } catch (err) {
                pendingStatus = `⚠️ Could not read "${file.name}" (${err?.message || 'parse error'}). You can paste the questions below instead.`;
                pendingStatusTone = 'warn';
                statusEl.classList.remove('neutral', 'success');
                statusEl.classList.add('warn');
                statusEl.textContent = pendingStatus;
              }
            }

            fileInput?.addEventListener('change', () => {
              const f = fileInput.files?.[0];
              if (f) handleSelectedFile(f);
              fileInput.value = '';
            });

            if (dropzone) {
              ['dragenter', 'dragover'].forEach((evt) => {
                dropzone.addEventListener(evt, (e) => {
                  e.preventDefault();
                  dropzone.classList.add('dragover');
                });
              });
              ['dragleave', 'drop'].forEach((evt) => {
                dropzone.addEventListener(evt, (e) => {
                  e.preventDefault();
                  dropzone.classList.remove('dragover');
                });
              });
              dropzone.addEventListener('drop', (e) => {
                const f = e.dataTransfer?.files?.[0];
                if (f) handleSelectedFile(f);
              });
            }

            linesEl?.addEventListener('input', () => {
              pendingLinesText = linesEl.value;
              updateReadyBadge();
            });

            body.querySelector('#qa-upload-import-form')?.addEventListener('submit', (e) => {
              e.preventDefault();
              const rawLines = linesEl.value
                .split(/\r?\n/)
                .map((l) => l.replace(/^(?:(?:Q|Question)\s*\d+\s*[\.\)\:\-]\s*|#?\d{1,4}\s*[\.\)\:\-]\s+|[•●◦▪▫▸►‣⁃\-\*–—]\s+)/i, '').replace(/\s+/g, ' ').trim())
                .filter((l) => l.length >= 4);

              if (rawLines.length === 0) {
                showToast('Upload a .doc, .docx, .txt, or .pdf file or enter at least one question to import');
                return;
              }

              const sourceName = sourceEl.value.trim() || 'Custom Question List';
              const category = catEl.value.trim() || 'Uploaded List';
              const sourceId = uid('qasrc');
              const existingSet = new Set(qa.questionBank.map((q) => q.text.trim().toLowerCase()));
              const added = [];

              for (const text of rawLines) {
                const norm = text.toLowerCase();
                if (existingSet.has(norm)) continue;
                existingSet.add(norm);
                const item = {
                  id: uid('qaq'),
                  text,
                  category,
                  sourceId,
                  sourceName,
                  createdAt: localTodayIso(),
                };
                qa.questionBank.push(item);
                added.push(item);
              }

              if (added.length > 0) {
                qa.uploadedSources.unshift({
                  id: sourceId,
                  fileName: sourceName,
                  uploadedAt: localTodayIso(),
                  questionCount: added.length,
                });
              }

              if (onlyCustomChk) {
                qa.includeBuiltIn = !onlyCustomChk.checked;
              }

              const replaceToday = body.querySelector('#qa-opt-replace-today')?.checked;
              if (replaceToday && added.length > 0) {
                rerollTodayQa(pairKey, null, true);
              } else {
                persistState();
              }

              closeModal();
              renderApp();
              showToast(
                added.length > 0
                  ? `📄 Imported ${added.length} question${added.length === 1 ? '' : 's'} from "${sourceName}"!`
                  : 'All listed questions were already in your Question Bank'
              );
            });
          } else {
            body.querySelector('#qa-mode-select')?.addEventListener('change', (e) => {
              qa.questionMode = e.target.value === 'individual' ? 'individual' : 'shared';
              const today = localTodayIso();
              const day = qa.days[today];
              const hasAnswers = Boolean(day && Object.keys(day.answers || {}).length > 0);
              if (day && !hasAnswers) {
                rerollTodayQa(pairKey);
              } else {
                persistState();
              }
              renderApp();
              renderModal();
              showToast(qa.questionMode === 'individual' ? 'Switched to individual daily questions' : 'Switched to shared daily question');
            });

            body.querySelector('#qa-include-builtin')?.addEventListener('change', (e) => {
              qa.includeBuiltIn = e.target.checked;
              persistState();
              renderApp();
              renderModal();
            });

            const searchEl = body.querySelector('#qa-bank-search');
            searchEl?.addEventListener('input', () => {
              searchQuery = searchEl.value;
              const pos = searchEl.selectionStart;
              renderModal();
              const nextEl = document.getElementById('qa-bank-search');
              if (nextEl) {
                nextEl.focus();
                if (typeof pos === 'number') nextEl.setSelectionRange(pos, pos);
              }
            });

            body.querySelectorAll('[data-qa-del-source]').forEach((btn) => {
              btn.addEventListener('click', () => {
                const sid = btn.dataset.qaDelSource;
                const src = qa.uploadedSources.find((s) => s.id === sid);
                if (!confirm(`Remove "${src?.fileName || 'this list'}" and all its questions from the bank?`)) return;
                qa.questionBank = qa.questionBank.filter((q) => q.sourceId !== sid);
                qa.uploadedSources = qa.uploadedSources.filter((s) => s.id !== sid);
                if (qa.questionBank.length === 0) qa.includeBuiltIn = true;
                persistState();
                renderApp();
                renderModal();
                showToast('Removed uploaded question list');
              });
            });

            body.querySelectorAll('[data-qa-del-q]').forEach((btn) => {
              btn.addEventListener('click', () => {
                const qid = btn.dataset.qaDelQ;
                qa.questionBank = qa.questionBank.filter((q) => q.id !== qid);
                if (qa.questionBank.length === 0) qa.includeBuiltIn = true;
                persistState();
                renderApp();
                renderModal();
              });
            });

            body.querySelector('#qa-clear-custom-btn')?.addEventListener('click', () => {
              if (!confirm('Remove all uploaded PDF and custom questions from the bank? (Past Q&A history will be kept.)')) return;
              qa.questionBank = [];
              qa.uploadedSources = [];
              qa.includeBuiltIn = true;
              persistState();
              renderApp();
              renderModal();
              showToast('Cleared custom question bank');
            });
          }
        },
        { wide: true }
      );
    }

    renderModal();
  }

  function openPartnerQaHistoryModal(pairKey) {
    if (!canAccessPairKey(pairKey)) return;
    const members = getQaPairMembers(pairKey);
    if (!members) return;
    const [mA, mB] = members;
    const space = ensurePartnerSpace(pairKey);
    const historyDays = getQaHistoryDays(space);

    openModal(
      `📖 Daily Q&A History (${historyDays.length} day${historyDays.length === 1 ? '' : 's'})`,
      historyDays.length === 0
        ? `<div class="empty-state">No answered Daily Q&amp;As yet. Submit today’s answer in Knot &amp; Weave to start your shared Q&amp;A journal!</div>`
        : `
          <div class="stack" style="gap:14px;">
            ${historyDays.map((day) => {
              const ansA = day.answers?.[mA.id] || null;
              const ansB = day.answers?.[mB.id] || null;
              const sameQuestion = ansA && ansB && ansA.questionText === ansB.questionText;
              const entries = [
                { mem: mA, ans: ansA },
                { mem: mB, ans: ansB },
              ].filter((x) => x.ans);

              return `
                <div class="qa-history-day-card">
                  <div class="row-between" style="gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                    <div class="row" style="gap:8px;">
                      <span class="badge badge-rose">${esc(fmtPrettyDate(day.date))}</span>
                      ${day.date === localTodayIso() ? `<span class="badge badge-sage">Today</span>` : ''}
                      ${entries.length === 2 ? `<span class="badge badge-plum">Both Answered</span>` : `<span class="badge badge-ochre">1 of 2 Answered</span>`}
                    </div>
                  </div>
                  ${sameQuestion ? `
                    <div class="qa-history-shared-q">Q: ${esc(ansA.questionText)}</div>
                  ` : ''}
                  <div class="stack" style="gap:10px;">
                    ${entries.map(({ mem, ans }) => `
                      <div class="qa-history-entry">
                        <div class="row-between" style="gap:8px;margin-bottom:4px;">
                          <div class="row" style="gap:10px;">
                            ${renderSanctuaryAvatar(pairKey, mem, { size: 'kw-sm', previewable: true })}
                            <strong>${esc(mem.name)}</strong>
                          </div>
                          <span style="font-size:0.75rem;color:var(--text-muted);">${esc(fmtShortTime(ans.submittedAt))}</span>
                        </div>
                        ${!sameQuestion ? `<div class="qa-history-sub-q">Q: ${esc(ans.questionText)}</div>` : ''}
                        <div class="qa-history-ans">${escMultiline(ans.answer)}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `,
      null,
      { wide: true }
    );
  }

  function renderDailyQaCard(pair, mA, mB) {
    const space = ensurePartnerSpace(pair.pairKey);
    const qa = normalizeDailyQaSchema(space);
    const day = ensureTodayQaEntry(pair.pairKey, mA, mB);
    const today = day.date;
    const activePool = getActiveQaPool(space);
    const historyCount = getQaAnsweredDaysCount(space);

    // Determine who "you" (viewer) and "they" (partner) are
    let viewer = mA;
    if (!isAdmin()) {
      const meId = currentMemberId();
      viewer = meId === mB.id ? mB : mA;
    } else {
      const chosenId = appState.partnerQaAdminAs[pair.pairKey];
      viewer = chosenId === mB.id ? mB : mA;
    }
    const partner = viewer.id === mA.id ? mB : mA;

    const partnerAnswer = day.answers?.[partner.id] || null;
    const myAnswer = day.answers?.[viewer.id] || null;
    const myQuestion = myAnswer
      ? {
          id: myAnswer.questionId,
          text: myAnswer.questionText,
          category: myAnswer.questionCategory,
          sourceName: myAnswer.questionSource,
        }
      : (day.questionsByMember?.[viewer.id] || day.sharedQuestion || { text: 'What made you smile today?', category: 'Connection', sourceName: 'Built-in Prompt' });

    const draftKey = `${pair.pairKey}|${today}|${viewer.id}`;
    const isEditing = Boolean(appState.partnerQaEditing[draftKey]);
    const draftValue = Object.prototype.hasOwnProperty.call(appState.partnerQaDrafts, draftKey)
      ? appState.partnerQaDrafts[draftKey]
      : (myAnswer?.answer || '');

    const bothAnswered = Boolean(day.answers?.[mA.id]?.answer && day.answers?.[mB.id]?.answer);

    return `
      <section class="card sanctuary-qa-card" id="sanctuary-daily-qa">
        <div class="qa-card-header kw-module-header">
          <div class="kw-module-header-main">
            <div style="min-width:0;">
              <div class="row" style="gap:8px;flex-wrap:wrap;">
                <h3 class="card-title" style="margin:0;">💬 Daily Random Q&amp;A</h3>
                <span class="badge badge-rose">${esc(fmtPrettyDate(today))}</span>
                <span class="badge badge-plum">
                  ${qa.questionBank.length > 0
                    ? `📄 ${qa.questionBank.length} Uploaded/Custom${qa.includeBuiltIn ? ` + ${PARTNER_QA_DEFAULT_QUESTIONS.length} Built-in` : ''}`
                    : `${PARTNER_QA_DEFAULT_QUESTIONS.length} Built-in Prompts`
                  }
                </span>
              </div>
              <p class="card-subtitle" style="margin-top:4px;">
                A fresh random question each day — <strong>${esc(partner.name)}’s question &amp; answer appear right above yours as soon as they submit.</strong>
              </p>
            </div>
            <div class="kw-module-header-actions">
              <button type="button" class="btn btn-sm btn-rose" data-qa-open-upload="${esc(pair.pairKey)}">📄 Upload Q&amp;A List</button>
              <button type="button" class="btn btn-sm btn-secondary" data-qa-reroll="${esc(pair.pairKey)}|${esc(viewer.id)}" ${bothAnswered ? 'disabled title="Both partners already answered today"' : 'title="Draw a different random question for today"'}>🎲 New Question</button>
              <button type="button" class="btn btn-sm btn-ghost" data-qa-open-bank="${esc(pair.pairKey)}">📚 Bank (${activePool.length})</button>
              <button type="button" class="btn btn-sm btn-ghost" data-qa-open-history="${esc(pair.pairKey)}">📖 History (${historyCount})</button>
            </div>
          </div>
          ${renderKwModuleArt('qa')}
        </div>

        ${isAdmin() ? `
          <div class="qa-admin-switch-bar">
            <span class="qa-admin-switch-label">Admin View · Acting as:</span>
            <div class="row" style="gap:6px;">
              <button type="button" class="vault-pill ${viewer.id === mA.id ? 'active' : ''}" data-qa-admin-as="${esc(pair.pairKey)}|${esc(mA.id)}">${esc(mA.name)}</button>
              <button type="button" class="vault-pill ${viewer.id === mB.id ? 'active' : ''}" data-qa-admin-as="${esc(pair.pairKey)}|${esc(mB.id)}">${esc(mB.name)}</button>
            </div>
          </div>
        ` : ''}

        <div class="qa-stack">
          <!-- Partner's Submitted Q&A — Displayed ABOVE Your Q&A as soon as they submit -->
          ${partnerAnswer ? `
            <div class="qa-partner-reveal" data-qa-partner-revealed="true">
              <div class="qa-block-head">
                <div class="row" style="gap:12px;">
                  ${renderSanctuaryAvatar(pair.pairKey, partner, { size: 'kw-md', previewable: true })}
                  <div>
                    <div class="qa-block-kicker">${esc(partner.name)}’s Daily Q&amp;A</div>
                    <div class="qa-block-meta">
                      Submitted at ${esc(fmtShortTime(partnerAnswer.submittedAt))}${partnerAnswer.updatedAt && partnerAnswer.updatedAt !== partnerAnswer.submittedAt ? ` · Edited ${esc(fmtShortTime(partnerAnswer.updatedAt))}` : ''}
                    </div>
                  </div>
                </div>
                <div class="row" style="gap:6px;flex-wrap:wrap;">
                  <span class="badge badge-sage">✓ Submitted</span>
                  ${partnerAnswer.questionSource ? `<span class="badge badge-neutral">${esc(partnerAnswer.questionSource)}</span>` : ''}
                </div>
              </div>
              <div class="qa-revealed-question">
                <span class="qa-q-pill partner">Q</span>
                <div class="qa-q-text">${esc(partnerAnswer.questionText)}</div>
              </div>
              <div class="qa-revealed-answer">
                <span class="qa-a-pill partner">A</span>
                <div class="qa-a-text">${escMultiline(partnerAnswer.answer)}</div>
              </div>
            </div>
          ` : `
            <div class="qa-partner-waiting" data-qa-partner-revealed="false">
              ${renderSanctuaryAvatar(pair.pairKey, partner, { size: 'kw-sm', previewable: true })}
              <div class="qa-waiting-copy">
                Waiting for <strong>${esc(partner.name)}</strong> to submit today’s Q&amp;A — their question and answer will appear right here above yours the moment they submit.
              </div>
            </div>
          `}

          <!-- Your Daily Q&A — Below Partner's Q&A -->
          <div class="qa-self-box">
            <div class="qa-block-head">
              <div class="row" style="gap:12px;">
                ${renderSanctuaryAvatar(pair.pairKey, viewer, { size: 'kw-md', previewable: true })}
                <div>
                  <div class="qa-block-kicker">Your Daily Q&amp;A · ${esc(viewer.name)}</div>
                  <div class="qa-block-meta">
                    ${myAnswer
                      ? `Submitted at ${esc(fmtShortTime(myAnswer.submittedAt))}${myAnswer.updatedAt && myAnswer.updatedAt !== myAnswer.submittedAt ? ` · Edited ${esc(fmtShortTime(myAnswer.updatedAt))}` : ''}`
                      : 'Answer today’s random prompt below'
                    }
                  </div>
                </div>
              </div>
              <div class="row" style="gap:6px;flex-wrap:wrap;">
                ${myQuestion.category ? `<span class="badge badge-rose">${esc(myQuestion.category)}</span>` : ''}
                ${myQuestion.sourceName ? `<span class="badge badge-neutral">${esc(myQuestion.sourceName)}</span>` : ''}
                ${myAnswer && !isEditing ? `<button type="button" class="btn btn-sm btn-ghost" data-qa-edit="${esc(draftKey)}">✎ Edit</button>` : ''}
              </div>
            </div>

            <div class="qa-self-question">
              <span class="qa-q-pill self">Q</span>
              <div class="qa-self-q-text">${esc(myQuestion.text)}</div>
            </div>

            ${(!myAnswer || isEditing) ? `
              <form class="qa-answer-form" data-qa-submit-form="${esc(pair.pairKey)}|${esc(viewer.id)}">
                <textarea
                  class="textarea qa-answer-input"
                  rows="3"
                  data-qa-draft-key="${esc(draftKey)}"
                  placeholder="Share your answer for ${esc(partner.name)}…"
                  required
                >${esc(draftValue)}</textarea>
                <div class="qa-form-footer">
                  <span class="qa-form-hint">
                    As soon as you submit, your question &amp; answer will appear above ${esc(partner.name)}’s Q&amp;A.
                  </span>
                  <div class="row" style="gap:8px;">
                    ${isEditing ? `<button type="button" class="btn btn-sm btn-secondary" data-qa-cancel-edit="${esc(draftKey)}">Cancel</button>` : ''}
                    <button type="submit" class="btn btn-rose">💌 ${myAnswer ? 'Save Answer' : 'Submit Answer'}</button>
                  </div>
                </div>
              </form>
            ` : `
              <div class="qa-self-submitted">
                <span class="qa-a-pill self">A</span>
                <div class="qa-a-text">${escMultiline(myAnswer.answer)}</div>
              </div>
            `}
          </div>
        </div>
      </section>
    `;
  }

  function renderPartnerVibeAndAlertCard(pair, mA, mB) {
    const sp = ensurePartnerSpace(pair.pairKey);
    const meId = currentMemberId();
    const viewer = !isAdmin() && meId
      ? (pair.members.find((m) => m.id === meId) || mA)
      : (pair.members.find((m) => m.id === appState.partnerQaAdminAs[pair.pairKey]) || mA);
    const partner = pair.members.find((m) => m.id !== viewer.id) || mB;

    const viewerMeta = getPartnerAlertMeta(viewer);
    const partnerMeta = getPartnerAlertMeta(partner);
    const viewerFirst = viewer.name.split(' ')[0];
    const partnerFirst = partner.name.split(' ')[0];
    const notifPerm = appState.partnerNotificationPermission;
    const recentAlerts = (sp.alerts || []).slice(0, 6);

    function renderPersonVibeCard(mem, isSelfCard) {
      const st = getMemberLiveStatus(pair.pairKey, mem.id);
      const editable = canEditMember(mem.id);
      const memMeta = getPartnerAlertMeta(mem);
      const otherMem = mem.id === mA.id ? mB : mA;
      const otherFirst = otherMem.name.split(' ')[0];
      const hasHorniness = typeof st.horniness === 'number';
      const hVal = hasHorniness ? st.horniness : 0;
      const hInfo = hasHorniness ? getHorninessInfo(hVal) : null;
      const meterPct = hasHorniness ? Math.max(4, hVal * 10) : 0;

      return `
        <div class="vibe-person-card ${isSelfCard ? 'is-self' : 'is-partner'}">
          <div class="vibe-person-head">
            <div class="row" style="gap:12px;min-width:0;flex-wrap:nowrap;align-items:center;">
              ${renderSanctuaryAvatar(pair.pairKey, mem, { size: 'kw-md', previewable: true })}
              <div style="min-width:0;">
                <div class="row" style="gap:6px;flex-wrap:wrap;">
                  <strong style="font-size:0.96rem;">${esc(mem.name)}</strong>
                  ${meId === mem.id ? '<span class="badge badge-rose">You</span>' : '<span class="badge badge-plum">Partner</span>'}
                  <span class="badge badge-neutral" style="font-size:0.68rem;">${memMeta.emoji} ${memMeta.label}</span>
                </div>
                <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;">
                  ${st.updatedAt ? `Updated ${esc(fmtRelativeTime(st.updatedAt))}` : 'No live vibe set yet'}
                </div>
              </div>
            </div>
            ${editable ? `
              <button type="button" class="btn btn-sm btn-ghost" data-partner-status-modal="${esc(pair.pairKey)}|${esc(mem.id)}" title="Edit full mood, custom text & note">
                ✎ Edit Vibe
              </button>
            ` : ''}
          </div>

          <!-- Current Mood Display -->
          <div class="vibe-stat-block">
            <div class="vibe-stat-label">Current Mood</div>
            <div class="vibe-mood-display">
              <span class="vibe-mood-emoji">${esc(st.mood ? st.moodEmoji : '💭')}</span>
              <div style="min-width:0;flex:1;">
                <div class="vibe-mood-text">${st.mood ? esc(st.mood) : '<span style="color:var(--text-muted);font-weight:500;">Not set yet</span>'}</div>
                ${st.moodNote ? `<div class="vibe-mood-note">“${esc(st.moodNote)}”</div>` : ''}
              </div>
            </div>
            ${editable ? `
              <div class="mood-chip-grid is-compact" style="margin-top:8px;">
                ${PARTNER_MOOD_PRESETS.slice(0, 8).map((p) => `
                  <button
                    type="button"
                    class="mood-chip ${st.mood.toLowerCase() === p.label.toLowerCase() ? 'active' : ''}"
                    data-quick-mood="${esc(pair.pairKey)}|${esc(mem.id)}|${esc(p.label)}|${esc(p.emoji)}"
                  >
                    <span>${p.emoji}</span>
                    <span>${esc(p.label)}</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <!-- Current Level of Horniness Display -->
          <div class="vibe-stat-block">
            <div class="row-between" style="margin-bottom:5px;">
              <span class="vibe-stat-label" style="margin:0;">Current Level of Horniness</span>
              <span class="vibe-heat-pill ${hInfo ? `tier-${hInfo.tier}` : 'tier-none'} tabular" data-horniness-pill="${esc(mem.id)}">
                ${hInfo ? `${hInfo.emoji} ${hVal}/10 · ${esc(hInfo.title)}` : '— / 10'}
              </span>
            </div>
            <div class="horniness-bar-track">
              <div
                class="horniness-bar-fill ${hInfo ? `tier-${hInfo.tier}` : ''}"
                data-horniness-bar="${esc(mem.id)}"
                style="width:${meterPct}%;"
              ></div>
            </div>
            <div class="vibe-heat-caption" data-horniness-caption="${esc(mem.id)}">
              ${hInfo ? esc(hInfo.detail) : (editable ? 'Slide below to share your current level with your partner' : `${esc(mem.name.split(' ')[0])} hasn’t set their level yet`)}
            </div>
            ${editable ? `
              <div class="horniness-slider-row">
                <span style="font-size:0.75rem;color:var(--text-muted);">0</span>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value="${hasHorniness ? hVal : 5}"
                  class="horniness-slider"
                  aria-label="Set current level of horniness for ${esc(mem.name)}"
                  data-quick-horniness="${esc(pair.pairKey)}|${esc(mem.id)}"
                />
                <span style="font-size:0.75rem;color:var(--text-muted);">10 🔥</span>
              </div>
            ` : ''}
          </div>

          ${!isSelfCard && !isAdmin() ? `
            <div class="vibe-card-cta">
              <button type="button" class="btn ${viewerMeta.styleClass} vibe-alert-main-btn" data-partner-send-alert="${esc(pair.pairKey)}|${esc(viewer.id)}">
                ${viewerMeta.emoji} ${viewerMeta.label} ${esc(partnerFirst)}
              </button>
              <button type="button" class="btn btn-secondary" data-partner-alert-note="${esc(pair.pairKey)}|${esc(viewer.id)}" title="Send ${viewerMeta.label} with a message">
                💬 + Message
              </button>
            </div>
          ` : isAdmin() ? `
            <div class="vibe-card-cta">
              <button type="button" class="btn btn-sm ${memMeta.styleClass}" data-partner-send-alert="${esc(pair.pairKey)}|${esc(mem.id)}">
                ${memMeta.emoji} ${memMeta.label} ${esc(otherFirst)} (as ${esc(mem.name.split(' ')[0])})
              </button>
              <button type="button" class="btn btn-sm btn-secondary" data-partner-alert-note="${esc(pair.pairKey)}|${esc(mem.id)}">
                💬 + Note
              </button>
            </div>
          ` : ''}
        </div>
      `;
    }

    return `
      <section class="card partner-vibe-card" id="knot-weave-vibe-hub">
        <div class="vibe-hub-header kw-module-header">
          <div class="kw-module-header-main">
            <div style="min-width:0;">
              <div class="row" style="gap:8px;flex-wrap:wrap;">
                <h3 class="card-title" style="margin:0;">🔥 Live Mood, Horniness &amp; Partner Alerts</h3>
                <span class="badge badge-rose">Real-Time Sync</span>
              </div>
              <p class="card-subtitle" style="margin-top:3px;">
                Share how you’re feeling right now and tap <strong>${viewerMeta.emoji} ${viewerMeta.label}</strong> to buzz ${esc(partnerFirst)}’s phone instantly.
              </p>
            </div>
            <div class="kw-module-header-actions">
              ${!isAdmin() ? `
                <button type="button" class="btn ${viewerMeta.styleClass}" data-partner-send-alert="${esc(pair.pairKey)}|${esc(viewer.id)}">
                  ${viewerMeta.emoji} ${viewerMeta.label} ${esc(partnerFirst)}
                </button>
                <button type="button" class="btn btn-sm btn-secondary" data-partner-alert-note="${esc(pair.pairKey)}|${esc(viewer.id)}" title="Send ${viewerMeta.label} with a custom note">
                  💬 Note
                </button>
              ` : ''}
              ${notifPerm !== 'granted' ? `
                <button type="button" class="btn btn-sm btn-primary" data-partner-enable-notifs="${esc(pair.pairKey)}">
                  🔔 Enable Phone Alerts
                </button>
              ` : `
                <button type="button" class="btn btn-sm btn-secondary" data-partner-notif-settings="${esc(pair.pairKey)}">
                  🔔 Alerts On · Settings
                </button>
              `}
              ${notifPerm !== 'granted' ? `
                <button type="button" class="icon-btn" title="Alert & Gender Settings" data-partner-notif-settings="${esc(pair.pairKey)}">⚙️</button>
              ` : ''}
            </div>
          </div>
          ${renderKwModuleArt('vibe')}
        </div>

        <div class="partner-vibe-grid">
          ${renderPersonVibeCard(partner, false)}
          ${renderPersonVibeCard(viewer, true)}
        </div>

        <div class="alert-feed-section">
          <div class="row-between" style="margin-bottom:8px;">
            <div style="font-size:0.79rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--rose);">
              📲 Recent Pokes &amp; Purrs (${sp.alerts.length})
            </div>
            <div style="font-size:0.76rem;color:var(--text-muted);">
              ${esc(viewerFirst)}: ${viewerMeta.emoji} ${viewerMeta.label} · ${esc(partnerFirst)}: ${partnerMeta.emoji} ${partnerMeta.label}
            </div>
          </div>
          ${recentAlerts.length === 0
            ? `<div class="alert-feed-empty">No pokes or purrs sent yet — tap <strong>${viewerMeta.emoji} ${viewerMeta.label}</strong> to send the first phone alert!</div>`
            : `<div class="alert-feed-list">
                ${recentAlerts.map((al) => {
                  const fromMem = getMemberById(al.fromMemberId);
                  const toMem = getMemberById(al.toMemberId);
                  const past = al.action === 'purr' ? 'purred at' : 'poked';
                  const emoji = al.emoji || (al.action === 'purr' ? '🐱' : '👉');
                  const isIncomingUnread = !al.acknowledgedAt && al.toMemberId === meId;
                  return `
                    <div class="alert-feed-row ${isIncomingUnread ? 'is-unread' : ''}">
                      <div class="row" style="gap:8px;min-width:0;flex:1;">
                        <span class="alert-feed-emoji">${emoji}</span>
                        <div style="min-width:0;">
                          <div style="font-size:0.85rem;">
                            <strong>${esc(fromMem?.name || 'Partner')}</strong> ${past} <strong>${esc(toMem?.name || 'Partner')}</strong>
                            <span style="color:var(--text-muted);font-size:0.76rem;"> · ${esc(fmtRelativeTime(al.createdAt))}</span>
                          </div>
                          ${(al.note || al.moodSnapshot || typeof al.horninessSnapshot === 'number') ? `
                            <div class="row" style="gap:6px;margin-top:3px;">
                              ${al.note ? `<span style="font-size:0.8rem;color:var(--text-primary);">“${esc(al.note)}”</span>` : ''}
                              ${al.moodSnapshot ? `<span class="badge badge-neutral" style="font-size:0.68rem;">${esc(al.moodEmoji || '')} ${esc(al.moodSnapshot)}</span>` : ''}
                              ${typeof al.horninessSnapshot === 'number' ? `<span class="badge badge-plum" style="font-size:0.68rem;">${getHorninessInfo(al.horninessSnapshot).emoji} ${al.horninessSnapshot}/10</span>` : ''}
                            </div>
                          ` : ''}
                        </div>
                      </div>
                      <div class="row" style="gap:6px;">
                        ${isIncomingUnread ? `
                          <button type="button" class="btn btn-sm ${viewerMeta.styleClass}" data-partner-reply-alert="${esc(pair.pairKey)}|${esc(al.id)}|${esc(meId)}">
                            ${viewerMeta.emoji} ${viewerMeta.label} Back
                          </button>
                          <button type="button" class="icon-btn" style="width:28px;height:28px;font-size:0.75rem;" title="Mark seen" data-ack-partner-alert="${esc(pair.pairKey)}|${esc(al.id)}">✓</button>
                        ` : al.acknowledgedAt ? `
                          <span class="badge badge-sage" style="font-size:0.68rem;">✓ Seen</span>
                        ` : `
                          <span class="badge badge-ochre" style="font-size:0.68rem;">Sent</span>
                        `}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </div>
      </section>
    `;
  }

  /* =========================
     Knot & Weave: SEX LIFE Board Game (Life-Inspired Kinky Achievements)
     ========================= */

  const SEX_LIFE_CATEGORIES = [
    { id: 'Bondage & Restraints', emoji: '⛓️', badgeClass: 'badge-plum' },
    { id: 'Domination & Submission', emoji: '👑', badgeClass: 'badge-rose' },
    { id: 'Toys & Sensory Play', emoji: '🔥', badgeClass: 'badge-ochre' },
    { id: 'Edging & Oral', emoji: '💋', badgeClass: 'badge-rose' },
    { id: 'Roleplay & Exhibition', emoji: '🎭', badgeClass: 'badge-indigo' },
    { id: 'Impact & Marathon', emoji: '⚡', badgeClass: 'badge-plum' },
    { id: 'Custom Kink', emoji: '✨', badgeClass: 'badge-sage' },
  ];

  const SEX_LIFE_ROLE_OPTIONS = [
    { id: 'Dom / Top', emoji: '👑', desc: '+10 Heat bonus on Domination & Restraints achievements' },
    { id: 'Sub / Bottom', emoji: '🔗', desc: '+10 Heat bonus on Obedience, Sensory & Worship achievements' },
    { id: 'Switch / Brat', emoji: '😈', desc: '+10 Heat bonus on Roleplay, Toys & Wildcard achievements' },
  ];

  const SEX_LIFE_DEFAULT_CARDS = [
    { id: 'sl_c_01', category: 'Bondage & Restraints', title: 'Silk Wrist Restraints', points: 40, prompt: 'Tie or hold your partner’s wrists gently behind or above them for 5 minutes of slow, teasing touch.' },
    { id: 'sl_c_02', category: 'Bondage & Restraints', title: 'Blindfold Sensory Surrender', points: 45, prompt: 'Blindfold your partner so they cannot see what comes next—alternate soft kisses, fingertips, and breath.' },
    { id: 'sl_c_03', category: 'Bondage & Restraints', title: 'Collar & Lead Devotion', points: 50, prompt: 'Put a collar or ribbon on your partner and guide them across the room to where you want them next.' },
    { id: 'sl_c_04', category: 'Bondage & Restraints', title: 'Ankle & Thigh Spread', points: 45, prompt: 'Keep your partner’s legs pinned open or propped wide while teasing them until they beg for more.' },
    { id: 'sl_c_05', category: 'Bondage & Restraints', title: 'Hands-Off Tease Rule', points: 40, prompt: 'Your partner isn’t allowed to use their hands at all for the next 5 minutes while you take full control.' },

    { id: 'sl_c_06', category: 'Domination & Submission', title: 'Obey Three Commands', points: 45, prompt: 'Give your partner three specific position or undressing commands—each answered with “Yes” and immediate obedience.' },
    { id: 'sl_c_07', category: 'Domination & Submission', title: 'Body Worship Session', points: 45, prompt: 'Spend 4 uninterrupted minutes kissing, licking, and praising your partner’s body from neck to inner thighs.' },
    { id: 'sl_c_08', category: 'Domination & Submission', title: 'Begging for Permission', points: 50, prompt: 'No climax or final move is allowed until your partner asks aloud in dirty, specific words for permission.' },
    { id: 'sl_c_09', category: 'Domination & Submission', title: 'Brat Taming Hold', points: 45, prompt: 'Pin your partner playfully against the bed or wall and whisper exactly what happens if they keep teasing you.' },
    { id: 'sl_c_10', category: 'Domination & Submission', title: 'On Your Knees Greeting', points: 50, prompt: 'Have your partner kneel in front of you and earn praise (“Good boy” / “Good girl”) before moving to the bed.' },
    { id: 'sl_c_11', category: 'Domination & Submission', title: 'Throne & Lap Servicing', points: 50, prompt: 'Sit back like royalty while your partner straddles or kneels at your chair to pleasure you on your terms.' },

    { id: 'sl_c_12', category: 'Toys & Sensory Play', title: 'Vibrator Control Master', points: 50, prompt: 'Control the speed and placement of a vibrator on your partner—ramp up right to the edge, then drop back down.' },
    { id: 'sl_c_13', category: 'Toys & Sensory Play', title: 'Pegging / Strap-On Fantasy', points: 65, prompt: 'Explore strap-on, harness, or deep-thrusting toy play together—or act out a slow grinding tease with the harness on.' },
    { id: 'sl_c_14', category: 'Toys & Sensory Play', title: 'Plug & Tease Combo', points: 55, prompt: 'Incorporate a favorite anal/butt plug or vibrating toy while giving simultaneous oral or hand stimulation.' },
    { id: 'sl_c_15', category: 'Toys & Sensory Play', title: 'Ice Cube & Hot Breath', points: 40, prompt: 'Trace an ice cube down your partner’s chest, hips, and thighs, immediately warming each trail with your mouth.' },
    { id: 'sl_c_16', category: 'Toys & Sensory Play', title: 'Feather, Nails & Satin', points: 35, prompt: 'Lightly drag fingernails, silk, or a teaser over sensitive spots without letting them grab you.' },
    { id: 'sl_c_17', category: 'Toys & Sensory Play', title: 'Toy Box Pick-Two', points: 45, prompt: 'Let your partner pick any two favorite toys from your collection to combine in one unforgettable scene.' },

    { id: 'sl_c_18', category: 'Edging & Oral', title: 'Three-Edge Denial', points: 55, prompt: 'Bring your partner right to the brink of orgasm three times—stopping just short each time before finally letting go.' },
    { id: 'sl_c_19', category: 'Edging & Oral', title: 'Slow-Motion Oral Devotion', points: 50, prompt: 'Deliver at least 5 minutes of unhurried, enthusiastic oral pleasure using eye contact and dirty encouragement.' },
    { id: 'sl_c_20', category: 'Edging & Oral', title: '69 Endurance Challenge', points: 55, prompt: 'Lock into 69 together and try to make each other lose focus first without breaking rhythm.' },
    { id: 'sl_c_21', category: 'Edging & Oral', title: 'Thigh & Ear Whisper Tease', points: 35, prompt: 'Describe in vivid detail what you want to do to your partner next while kissing just beside where they crave touch most.' },
    { id: 'sl_c_22', category: 'Edging & Oral', title: 'Mutual Finish Synchronization', points: 60, prompt: 'Work together with hands, mouth, toys, or penetration to chase a synchronized or back-to-back finish.' },

    { id: 'sl_c_23', category: 'Roleplay & Exhibition', title: 'Mirror Show & Eye Contact', points: 45, prompt: 'Position yourselves in front of a mirror (or film a private Vault clip) so you both watch every move.' },
    { id: 'sl_c_24', category: 'Roleplay & Exhibition', title: 'Private Lap Dance Strip', points: 40, prompt: 'Put on one favorite song and give your partner an unhurried, hands-on striptease and lap grind.' },
    { id: 'sl_c_25', category: 'Roleplay & Exhibition', title: 'Naughty Inspection Scene', points: 50, prompt: 'Roleplay a strict inspection: pose, turn slowly, and describe every sensation while your partner inspects closely.' },
    { id: 'sl_c_26', category: 'Roleplay & Exhibition', title: 'Stranger Seduction Roleplay', points: 45, prompt: 'Meet in another room as bold strangers—flirt, whisper filthy lines, and take each other right where you stand.' },

    { id: 'sl_c_27', category: 'Impact & Marathon', title: 'Warm Spanking Cadence', points: 45, prompt: 'Deliver playful, consensual spanks (counting aloud together) followed by slow soothing strokes and kisses.' },
    { id: 'sl_c_28', category: 'Impact & Marathon', title: 'Hair Pull & Neck Bite', points: 40, prompt: 'Take a firm, consensual grip at the nape of their hair while kissing/nibbling their neck and collarbone.' },
    { id: 'sl_c_29', category: 'Impact & Marathon', title: 'Three-Position Marathon', points: 60, prompt: 'Switch seamlessly through at least three different positions in one session—ending in your partner’s top pick.' },
    { id: 'sl_c_30', category: 'Impact & Marathon', title: 'Over-the-Edge Aftershock', points: 55, prompt: 'Keep gentle stimulation going right through and just after orgasm to unlock a second wave of sensitivity.' },
  ];

  const SEX_LIFE_DEFAULT_BOARD = [
    { index: 0, title: 'Desire Gate', subtitle: 'START · Pick your piece & spin!', type: 'start', category: 'Domination & Submission', points: 0 },
    { index: 1, title: 'Warm-Up Strip', subtitle: 'Teasing undress & kiss dare', type: 'dare', category: 'Roleplay & Exhibition', points: 25 },
    { index: 2, title: 'Neck & Thigh Tease', subtitle: 'Slow sensory foreplay', type: 'dare', category: 'Edging & Oral', points: 30 },
    { index: 3, title: 'Power Dynamic', subtitle: 'Claim Dom, Sub, or Switch', type: 'role', category: 'Domination & Submission', points: 25 },
    { index: 4, title: 'Blindfold Check', subtitle: 'Eyes covered · pure touch', type: 'dare', category: 'Bondage & Restraints', points: 35 },
    { index: 5, title: 'FORK IN THE ROAD', subtitle: 'STOP! Choose Velvet or Wild path', type: 'stop_fork', category: 'Domination & Submission', points: 40, stop: true },
    { index: 6, title: 'Silk Wrist Ties', subtitle: 'Light bondage & surrender', type: 'dare', category: 'Bondage & Restraints', points: 40 },
    { index: 7, title: 'Heat Payday!', subtitle: '+15 🔥 per earned achievement', type: 'payday', category: 'Toys & Sensory Play', points: 15 },
    { index: 8, title: 'Toy Box Roulette', subtitle: 'Bring out a favorite toy', type: 'dare', category: 'Toys & Sensory Play', points: 45 },
    { index: 9, title: 'Partner’s Choice', subtitle: 'TWIST · Partner picks your card', type: 'twist', category: 'Roleplay & Exhibition', points: 40 },
    { index: 10, title: 'Worship & Praise', subtitle: 'Devotion head-to-toe', type: 'dare', category: 'Domination & Submission', points: 45 },
    { index: 11, title: 'Collar & Lead', subtitle: 'Guided across the room', type: 'dare', category: 'Bondage & Restraints', points: 50 },
    { index: 12, title: 'Fantasy Milestone', subtitle: 'STOP! Unlock Roleplay Achievement', type: 'stop_milestone', category: 'Roleplay & Exhibition', points: 55, stop: true },
    { index: 13, title: 'Edge & Control', subtitle: 'Tease right to the brink', type: 'dare', category: 'Edging & Oral', points: 45 },
    { index: 14, title: 'Heat Payday!', subtitle: '+20 🔥 per earned achievement', type: 'payday', category: 'Impact & Marathon', points: 20 },
    { index: 15, title: 'Role Reversal', subtitle: 'Flip power or tame the brat', type: 'role', category: 'Domination & Submission', points: 35 },
    { index: 16, title: 'Harness & Deep Play', subtitle: 'Pegging / deep toy dare', type: 'dare', category: 'Toys & Sensory Play', points: 65 },
    { index: 17, title: 'Action Token Twist', subtitle: 'TWIST · Bonus dare or token play', type: 'twist', category: 'Domination & Submission', points: 45 },
    { index: 18, title: 'Mirror Watch Show', subtitle: 'Watch every move together', type: 'dare', category: 'Roleplay & Exhibition', points: 45 },
    { index: 19, title: 'Restraint Milestone', subtitle: 'STOP! Bondage & Sensory Goal', type: 'stop_milestone', category: 'Bondage & Restraints', points: 65, stop: true },
    { index: 20, title: 'Ice & Warm Mouth', subtitle: 'Temperature sensation play', type: 'dare', category: 'Toys & Sensory Play', points: 45 },
    { index: 21, title: 'Heat Payday!', subtitle: '+25 🔥 per earned achievement', type: 'payday', category: 'Edging & Oral', points: 25 },
    { index: 22, title: 'Spanking Cadence', subtitle: 'Consensual impact & kisses', type: 'dare', category: 'Impact & Marathon', points: 50 },
    { index: 23, title: 'Custom Wildcard', subtitle: 'TWIST · Custom kink spotlight', type: 'twist', category: 'Custom Kink', points: 55 },
    { index: 24, title: 'Beg & Permission', subtitle: 'Say exactly what you crave', type: 'dare', category: 'Domination & Submission', points: 55 },
    { index: 25, title: 'Marathon Milestone', subtitle: 'STOP! Multi-position climax prep', type: 'stop_milestone', category: 'Impact & Marathon', points: 75, stop: true },
    { index: 26, title: 'Final Foreplay Surge', subtitle: 'One last build before climax', type: 'dare', category: 'Edging & Oral', points: 55 },
    { index: 27, title: 'GRAND FINALE', subtitle: 'Climax Sanctuary · Crown Winner!', type: 'finish', category: 'Impact & Marathon', points: 100, stop: true },
  ];

  function getSexLifeCategoryMeta(catId) {
    return SEX_LIFE_CATEGORIES.find((c) => c.id === catId) || SEX_LIFE_CATEGORIES[0];
  }

  function normalizeSexLifeSchema(sp, pairKey = '') {
    const pairIds = String(pairKey || '').split('__').filter(Boolean);
    if (!sp.sexLifeGame || typeof sp.sexLifeGame !== 'object') {
      sp.sexLifeGame = {
        gameId: uid('sl'),
        status: 'active',
        turnMemberId: pairIds[0] || null,
        round: 1,
        sameDeviceCoop: true,
        lastSpin: null,
        pendingPrompt: null,
        players: {},
        customCards: [],
        customTiles: {},
        history: [],
      };
    }
    const g = sp.sexLifeGame;
    if (!g.gameId) g.gameId = uid('sl');
    if (g.status !== 'active' && g.status !== 'finished') g.status = 'active';
    if (!Number.isFinite(Number(g.round)) || g.round < 1) g.round = 1;
    if (typeof g.sameDeviceCoop !== 'boolean') g.sameDeviceCoop = true;
    if (!g.players || typeof g.players !== 'object') g.players = {};
    if (!Array.isArray(g.customCards)) g.customCards = [];
    if (!g.customTiles || typeof g.customTiles !== 'object') g.customTiles = {};
    if (!Array.isArray(g.history)) g.history = [];
    for (const mid of pairIds) {
      if (!g.players[mid] || typeof g.players[mid] !== 'object') {
        g.players[mid] = {
          position: 0,
          pathRoute: null,
          dynamicRole: 'Switch / Brat',
          heatPoints: 0,
          achievements: [],
          finishedOrder: null,
          skippedCount: 0,
        };
      }
      const pl = g.players[mid];
      pl.position = Math.max(0, Math.min(SEX_LIFE_DEFAULT_BOARD.length - 1, Math.round(Number(pl.position) || 0)));
      if (pl.pathRoute !== 'sensual' && pl.pathRoute !== 'kinky') pl.pathRoute = null;
      if (!pl.dynamicRole) pl.dynamicRole = 'Switch / Brat';
      pl.heatPoints = Math.max(0, Math.round(Number(pl.heatPoints) || 0));
      if (!Array.isArray(pl.achievements)) pl.achievements = [];
      if (pl.finishedOrder !== 1 && pl.finishedOrder !== 2) pl.finishedOrder = null;
      pl.skippedCount = Math.max(0, Math.round(Number(pl.skippedCount) || 0));
    }
    if (!g.turnMemberId || (pairIds.length > 0 && !pairIds.includes(g.turnMemberId))) {
      g.turnMemberId = pairIds[0] || null;
    }
    return g;
  }

  function getSexLifeBoardTile(game, idx) {
    const base = SEX_LIFE_DEFAULT_BOARD[idx] || SEX_LIFE_DEFAULT_BOARD[0];
    const custom = game?.customTiles?.[idx];
    if (!custom || typeof custom !== 'object') return { ...base, isCustomTile: false };
    return {
      ...base,
      title: String(custom.title || base.title),
      subtitle: String(custom.subtitle || base.subtitle),
      type: custom.type || base.type,
      category: custom.category || base.category,
      points: Number.isFinite(Number(custom.points)) ? Math.max(5, Math.round(Number(custom.points))) : base.points,
      customPrompt: String(custom.prompt || '').trim(),
      stop: (custom.type === 'stop_fork' || custom.type === 'stop_milestone' || custom.type === 'finish' || base.stop),
      isCustomTile: true,
    };
  }

  function getSexLifeAllCards(game) {
    const custom = Array.isArray(game?.customCards) ? game.customCards : [];
    return [...custom.map((c) => ({ ...c, isCustom: true })), ...SEX_LIFE_DEFAULT_CARDS.map((c) => ({ ...c, isCustom: false }))];
  }

  function pickSexLifeCard(game, player, tile, excludeCardId = null) {
    const allCards = getSexLifeAllCards(game);
    const earnedIds = new Set((player?.achievements || []).map((a) => a.cardId).filter(Boolean));
    let pool = allCards.filter((c) => c.id !== excludeCardId);

    // Custom Wildcard tile prioritizes custom cards if available
    if (tile.index === 23 && Array.isArray(game.customCards) && game.customCards.length > 0) {
      const customPool = pool.filter((c) => c.isCustom && !earnedIds.has(c.id));
      const fallbackCustom = pool.filter((c) => c.isCustom);
      const chosen = (customPool.length ? customPool : fallbackCustom);
      if (chosen.length) return chosen[Math.floor(Math.random() * chosen.length)];
    }

    const catMatches = pool.filter((c) => c.category === tile.category && !earnedIds.has(c.id));
    if (catMatches.length) return catMatches[Math.floor(Math.random() * catMatches.length)];

    const unowned = pool.filter((c) => !earnedIds.has(c.id));
    if (unowned.length) return unowned[Math.floor(Math.random() * unowned.length)];

    return pool[Math.floor(Math.random() * pool.length)] || allCards[0];
  }

  function computeSexLifeTurnPoints(basePoints, player, category) {
    let pts = Math.max(0, Math.round(Number(basePoints) || 0));
    if (player?.pathRoute === 'sensual') pts += 15;
    else if (player?.pathRoute === 'kinky') {
      const kinkyCats = ['Bondage & Restraints', 'Domination & Submission', 'Toys & Sensory Play', 'Impact & Marathon', 'Custom Kink'];
      pts += kinkyCats.includes(category) ? 25 : 15;
    }
    if (player?.dynamicRole === 'Dom / Top' && (category === 'Domination & Submission' || category === 'Bondage & Restraints')) pts += 10;
    else if (player?.dynamicRole === 'Sub / Bottom' && (category === 'Bondage & Restraints' || category === 'Edging & Oral' || category === 'Domination & Submission')) pts += 10;
    else if (player?.dynamicRole === 'Switch / Brat' && (category === 'Roleplay & Exhibition' || category === 'Toys & Sensory Play' || category === 'Custom Kink')) pts += 10;
    return pts;
  }

  function buildSexLifePromptForTile(game, pair, player, tile, { rerollFromCardId = null } = {}) {
    const member = pair.members.find((m) => m.id === game.turnMemberId) || pair.members[0];
    const promptId = uid('slp');

    if (tile.type === 'finish') {
      const otherMem = pair.members.find((m) => m.id !== member.id);
      const otherFinished = Boolean(otherMem && game.players[otherMem.id]?.finishedOrder);
      const finishOrder = otherFinished ? 2 : 1;
      const baseFinishPts = finishOrder === 1 ? 100 : 60;
      const achBonus = (player.achievements?.length || 0) * 25;
      return {
        id: promptId,
        memberId: member.id,
        tileIndex: tile.index,
        tileTitle: tile.title,
        type: 'finish',
        category: 'Impact & Marathon',
        cardId: `finish_${finishOrder}`,
        title: finishOrder === 1 ? '👑 Grand Climax Champion Arrival' : '✨ Grand Sanctuary Co-Finish',
        prompt: tile.customPrompt || `You reached the Climax Sanctuary! Collect +${baseFinishPts} Finish Heat plus +25 Bonus Heat per Kinky Achievement (${player.achievements.length} × 25 = +${achBonus})!`,
        points: baseFinishPts + achBonus,
        finishOrder,
        isStop: true,
        isCustom: Boolean(tile.isCustomTile),
      };
    }

    if (tile.type === 'stop_fork') {
      return {
        id: promptId,
        memberId: member.id,
        tileIndex: tile.index,
        tileTitle: tile.title,
        type: 'stop_fork',
        category: 'Domination & Submission',
        cardId: 'sl_fork_milestone',
        title: '🛑 Fork in the Road: Choose Your Night’s Route',
        prompt: tile.customPrompt || 'Just like the Game of Life! Pick your route for bonus Heat on every achievement ahead, and claim your First Milestone Achievement.',
        points: computeSexLifeTurnPoints(tile.points || 40, player, 'Domination & Submission'),
        isStop: true,
        isCustom: Boolean(tile.isCustomTile),
      };
    }

    if (tile.type === 'payday') {
      const achCount = player.achievements?.length || 0;
      const perAch = Math.max(10, Number(tile.points) || 15);
      const paydayTotal = Math.max(25, achCount * perAch);
      return {
        id: promptId,
        memberId: member.id,
        tileIndex: tile.index,
        tileTitle: tile.title,
        type: 'payday',
        category: tile.category,
        cardId: null,
        title: `🔥 ${tile.title}`,
        prompt: `You earned +${perAch} 🔥 Heat for each of your ${achCount} unlocked Achievement${achCount === 1 ? '' : 's'} (minimum +25 🔥)!`,
        points: paydayTotal,
        isStop: false,
        isCustom: false,
      };
    }

    if (tile.type === 'role') {
      const card = pickSexLifeCard(game, player, tile, rerollFromCardId);
      return {
        id: promptId,
        memberId: member.id,
        tileIndex: tile.index,
        tileTitle: tile.title,
        type: 'role',
        category: card?.category || tile.category,
        cardId: card?.id || null,
        title: tile.customPrompt ? tile.title : `🎭 ${tile.title}: ${card?.title || 'Dynamic Shift'}`,
        prompt: tile.customPrompt || card?.prompt || 'Pick your dynamic role for the upcoming spaces and complete this cheeky role challenge!',
        points: computeSexLifeTurnPoints(tile.points || card?.points || 35, player, card?.category || tile.category),
        isStop: false,
        isCustom: Boolean(tile.isCustomTile || card?.isCustom),
      };
    }

    if (tile.isCustomTile && tile.customPrompt && !rerollFromCardId) {
      return {
        id: promptId,
        memberId: member.id,
        tileIndex: tile.index,
        tileTitle: tile.title,
        type: tile.type,
        category: tile.category,
        cardId: `custom_tile_${tile.index}`,
        title: tile.title,
        prompt: tile.customPrompt,
        points: computeSexLifeTurnPoints(tile.points || 45, player, tile.category),
        isStop: Boolean(tile.stop),
        isCustom: true,
      };
    }

    const card = pickSexLifeCard(game, player, tile, rerollFromCardId);
    const ptsBase = Math.max(Number(tile.points) || 0, Number(card?.points) || 40);
    return {
      id: promptId,
      memberId: member.id,
      tileIndex: tile.index,
      tileTitle: tile.title,
      type: tile.type,
      category: card?.category || tile.category,
      cardId: card?.id || null,
      title: card?.title || tile.title,
      prompt: card?.prompt || tile.subtitle,
      points: computeSexLifeTurnPoints(ptsBase, player, card?.category || tile.category),
      isStop: Boolean(tile.stop),
      isCustom: Boolean(card?.isCustom),
    };
  }

  function advanceSexLifeTurn(game, pair) {
    const [mA, mB] = pair.members;
    const pA = game.players[mA.id];
    const pB = game.players[mB.id];

    if (pA.finishedOrder && pB.finishedOrder) {
      game.status = 'finished';
      game.pendingPrompt = null;
      return;
    }

    const currentId = game.turnMemberId;
    const other = pair.members.find((m) => m.id !== currentId) || mB;
    const otherPl = game.players[other.id];
    if (!otherPl.finishedOrder) {
      game.turnMemberId = other.id;
      if (other.id === mA.id) game.round += 1;
    } else {
      // Other partner is already at the Finish Sanctuary; active partner finishes their remaining spins
      game.round += 1;
    }
  }

  function resolveSexLifeSpin(pairKey, spinVal) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return;
    const sp = ensurePartnerSpace(pairKey);
    const game = normalizeSexLifeSchema(sp, pairKey);
    if (game.status === 'finished' || game.pendingPrompt) return;

    const activeId = game.turnMemberId;
    const activeMem = pair.members.find((m) => m.id === activeId) || pair.members[0];
    const player = game.players[activeMem.id];
    const fromPos = player.position;
    const maxIdx = SEX_LIFE_DEFAULT_BOARD.length - 1;
    let landedIdx = Math.min(maxIdx, fromPos + spinVal);
    let stoppedEarly = false;

    for (let i = fromPos + 1; i <= landedIdx; i++) {
      const t = getSexLifeBoardTile(game, i);
      if (t.stop || t.type === 'finish' || t.type === 'stop_fork' || t.type === 'stop_milestone') {
        if (i < fromPos + spinVal && i < maxIdx) stoppedEarly = true;
        landedIdx = i;
        break;
      }
    }

    player.position = landedIdx;
    const landedTile = getSexLifeBoardTile(game, landedIdx);
    game.lastSpin = {
      byMemberId: activeMem.id,
      value: spinVal,
      fromTile: fromPos,
      toTile: landedIdx,
      stoppedEarly,
      at: new Date().toISOString(),
    };
    game.pendingPrompt = buildSexLifePromptForTile(game, pair, player, landedTile);
    game.history.unshift({
      id: uid('slh'),
      memberId: activeMem.id,
      text: `Spun ${spinVal} → Tile #${landedIdx + 1} (${landedTile.title})${stoppedEarly ? ' [STOPPED]' : ''}`,
      pointsDelta: 0,
      at: new Date().toISOString(),
    });
    if (game.history.length > 60) game.history.length = 60;
  }

  function spinSexLifeWheel(pairKey) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return;
    const sp = ensurePartnerSpace(pairKey);
    const game = normalizeSexLifeSchema(sp, pairKey);
    if (game.status === 'finished') return showToast('Game finished! Start a new game to play again.');
    if (game.pendingPrompt) return showToast('Complete or pass the active achievement card first.');
    if (appState.sexLifeSpinning) return;

    const coop = game.sameDeviceCoop !== false;
    if (!coop && !isAdmin() && currentMemberId() !== game.turnMemberId) {
      const turnName = getMemberName(game.turnMemberId);
      return showToast(`It’s ${turnName}’s turn! Turn on Co-op Play to spin together on one device.`);
    }

    const spinVal = 1 + Math.floor(Math.random() * 8);
    const curAngle = Number(appState.sexLifeWheelAngle) || 0;
    const targetAngle = Math.floor(curAngle / 360) * 360 + 360 * 4 + (360 - (spinVal - 0.5) * 45);
    appState.sexLifeSpinning = true;
    appState.sexLifeWheelAngle = targetAngle;

    const wheelEl = document.getElementById('sexlife-wheel-el');
    const spinBtn = document.querySelector(`[data-sexlife-spin="${CSS.escape(pairKey)}"]`);
    if (spinBtn) {
      spinBtn.disabled = true;
      spinBtn.textContent = 'Spinning…';
    }
    if (wheelEl) {
      wheelEl.style.transform = `rotate(${targetAngle}deg)`;
    }

    setTimeout(() => {
      appState.sexLifeSpinning = false;
      resolveSexLifeSpin(pairKey, spinVal);
      persistState();
      renderApp();
    }, wheelEl ? 920 : 120);
  }

  function completeSexLifePrompt(pairKey, { pathRoute = null, dynamicRole = null, note = '', logToMoments = false } = {}) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return;
    const sp = ensurePartnerSpace(pairKey);
    const game = normalizeSexLifeSchema(sp, pairKey);
    const prompt = game.pendingPrompt;
    if (!prompt) return;

    const player = game.players[prompt.memberId];
    const member = getMemberById(prompt.memberId);

    if (pathRoute === 'sensual' || pathRoute === 'kinky') {
      player.pathRoute = pathRoute;
    }
    if (dynamicRole) {
      player.dynamicRole = dynamicRole;
    }

    const pts = Math.max(0, Math.round(Number(prompt.points) || 0));
    player.heatPoints += pts;

    if (prompt.type !== 'payday') {
      player.achievements.unshift({
        id: uid('sla'),
        cardId: prompt.cardId || null,
        title: prompt.title,
        category: prompt.category,
        prompt: prompt.prompt,
        points: pts,
        isCustom: Boolean(prompt.isCustom),
        note: String(note || '').trim(),
        earnedAt: new Date().toISOString(),
      });
    }

    if (prompt.type === 'finish' && prompt.finishOrder) {
      player.finishedOrder = prompt.finishOrder;
    }

    if (logToMoments && prompt.type !== 'payday') {
      sp.logs.unshift({
        id: uid('pm'),
        date: todayIso(),
        category: 'Playful & Flirty',
        title: `SEX LIFE: ${prompt.title}`,
        initiator: prompt.memberId,
        trustImpact: 4,
        happinessImpact: 5,
        loveImpact: 4,
        satisfaction: 5,
        notes: [prompt.prompt, note].filter(Boolean).join(' · '),
      });
    }

    game.history.unshift({
      id: uid('slh'),
      memberId: prompt.memberId,
      text: prompt.type === 'payday'
        ? `Collected Heat Payday (+${pts} 🔥)`
        : `Unlocked "${prompt.title}" (+${pts} 🔥)`,
      pointsDelta: pts,
      at: new Date().toISOString(),
    });
    if (game.history.length > 60) game.history.length = 60;

    game.pendingPrompt = null;
    advanceSexLifeTurn(game, pair);
    persistState();
    renderApp();
    showToast(`🔥 ${member?.name?.split(' ')[0] || 'Player'} earned +${pts} Heat!`);
  }

  function skipSexLifePrompt(pairKey) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return;
    const sp = ensurePartnerSpace(pairKey);
    const game = normalizeSexLifeSchema(sp, pairKey);
    const prompt = game.pendingPrompt;
    if (!prompt) return;

    const player = game.players[prompt.memberId];
    if (prompt.type === 'finish') {
      // Reaching finish still completes the run cleanly even if skipping extra challenge text
      player.finishedOrder = prompt.finishOrder || 1;
    } else {
      player.skippedCount += 1;
    }
    game.history.unshift({
      id: uid('slh'),
      memberId: prompt.memberId,
      text: `Safeword / Passed on "${prompt.title}"`,
      pointsDelta: 0,
      at: new Date().toISOString(),
    });
    if (game.history.length > 60) game.history.length = 60;
    game.pendingPrompt = null;
    advanceSexLifeTurn(game, pair);
    persistState();
    renderApp();
    showToast('🤍 Passed cleanly — next turn!');
  }

  function rerollSexLifePrompt(pairKey) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return;
    const sp = ensurePartnerSpace(pairKey);
    const game = normalizeSexLifeSchema(sp, pairKey);
    const prompt = game.pendingPrompt;
    if (!prompt || prompt.type === 'payday' || prompt.type === 'finish' || prompt.type === 'stop_fork') return;
    const player = game.players[prompt.memberId];
    const tile = getSexLifeBoardTile(game, prompt.tileIndex);
    game.pendingPrompt = buildSexLifePromptForTile(game, pair, player, tile, { rerollFromCardId: prompt.cardId });
    persistState();
    renderApp();
    showToast('🎲 Drew a new kinky achievement card!');
  }

  function resetSexLifeGame(pairKey, { preserveCustom = true } = {}) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return;
    const sp = ensurePartnerSpace(pairKey);
    const prev = normalizeSexLifeSchema(sp, pairKey);
    const customCards = preserveCustom ? (prev.customCards || []) : [];
    const customTiles = preserveCustom ? (prev.customTiles || {}) : {};
    const sameDeviceCoop = prev.sameDeviceCoop !== false;
    sp.sexLifeGame = null;
    const next = normalizeSexLifeSchema(sp, pairKey);
    next.customCards = customCards;
    next.customTiles = customTiles;
    next.sameDeviceCoop = sameDeviceCoop;
    next.turnMemberId = pair.members[0]?.id || next.turnMemberId;
    appState.sexLifeWheelAngle = 0;
    appState.sexLifeSpinning = false;
    persistState();
    renderApp();
    showToast('🎲 Started a fresh game of SEX LIFE!');
  }

  function openSexLifeCustomModal(pairKey, { mode = 'achievement', tileIndex = null, cardId = null, replaceActivePrompt = false } = {}) {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const sp = ensurePartnerSpace(pairKey);
    const game = normalizeSexLifeSchema(sp, pairKey);

    const existingCard = cardId ? game.customCards.find((c) => c.id === cardId) : null;
    const isTileMode = mode === 'tile' && Number.isInteger(tileIndex) && tileIndex >= 1 && tileIndex <= 26;
    const tileData = isTileMode ? getSexLifeBoardTile(game, tileIndex) : null;

    const initialTitle = isTileMode ? tileData.title : (existingCard?.title || '');
    const initialCategory = isTileMode ? tileData.category : (existingCard?.category || 'Custom Kink');
    const initialPoints = isTileMode ? (tileData.points || 45) : (existingCard?.points || 50);
    const initialPrompt = isTileMode ? (tileData.customPrompt || tileData.subtitle) : (existingCard?.prompt || '');
    const initialType = isTileMode ? tileData.type : 'dare';

    const modalTitle = isTileMode
      ? `✏️ Customize Tile #${tileIndex + 1}`
      : (existingCard ? '✏️ Edit Custom Achievement' : '✨ Add Custom SEX LIFE Achievement');

    openModal(
      modalTitle,
      `
        <form id="sexlife-custom-form" class="form-grid">
          <div class="field">
            <label for="slc-title">Achievement Title *</label>
            <input id="slc-title" class="input" required maxlength="80" value="${esc(initialTitle)}" placeholder="e.g., Midnight Collar & Vibrator Tease" />
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="slc-category">Kink Category</label>
              <select id="slc-category" class="select-input">
                ${SEX_LIFE_CATEGORIES.map((c) => `<option value="${esc(c.id)}" ${initialCategory === c.id ? 'selected' : ''}>${c.emoji} ${esc(c.id)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="slc-points">Heat Points (🔥)</label>
              <input id="slc-points" type="number" min="5" max="300" step="5" class="input" value="${esc(initialPoints)}" />
            </div>
          </div>

          ${isTileMode ? `
            <div class="field">
              <label for="slc-tile-type">Board Space Type</label>
              <select id="slc-tile-type" class="select-input">
                <option value="dare" ${initialType === 'dare' ? 'selected' : ''}>🩷 Pleasure / Achievement Dare Space</option>
                <option value="stop_milestone" ${initialType === 'stop_milestone' ? 'selected' : ''}>🛑 STOP! Milestone Achievement Space</option>
                <option value="twist" ${initialType === 'twist' ? 'selected' : ''}>⚡ Spin Twist / Wildcard Space</option>
                <option value="role" ${initialType === 'role' ? 'selected' : ''}>🎭 Power Dynamic / Role Shift Space</option>
                <option value="payday" ${initialType === 'payday' ? 'selected' : ''}>🔥 Heat Payday Space (points per achievement)</option>
              </select>
            </div>
          ` : !existingCard && !replaceActivePrompt ? `
            <div class="field">
              <label for="slc-dest">Where to Save This Custom Entry</label>
              <select id="slc-dest" class="select-input">
                <option value="deck">🃏 Add to SEX LIFE Custom Card Deck (plays during spins)</option>
                <option value="tile">🗺️ Put Directly on a Board Tile (customize a tile on the map)</option>
                <option value="award:${esc(mA.id)}">🏆 Log Custom Achievement Now for ${esc(mA.name)}</option>
                <option value="award:${esc(mB.id)}">🏆 Log Custom Achievement Now for ${esc(mB.name)}</option>
              </select>
            </div>
            <div class="field hidden" id="slc-tile-pick-wrap">
              <label for="slc-tile-pick">Choose Board Tile (#2 – #27)</label>
              <select id="slc-tile-pick" class="select-input">
                ${SEX_LIFE_DEFAULT_BOARD.slice(1, 27).map((t) => `<option value="${t.index}">Tile #${t.index + 1}: ${esc(getSexLifeBoardTile(game, t.index).title)}</option>`).join('')}
              </select>
            </div>
          ` : ''}

          <div class="field">
            <label for="slc-prompt">Kinky Achievement Instructions / Goal *</label>
            <textarea id="slc-prompt" class="textarea" required maxlength="360" placeholder="Describe the fantasy, dare, rule, or milestone to unlock this achievement...">${esc(initialPrompt)}</textarea>
          </div>

          <div class="form-actions" style="justify-content:space-between;">
            ${isTileMode && tileData?.isCustomTile ? `
              <button type="button" id="slc-reset-tile" class="btn btn-ghost">↺ Reset Tile to Default</button>
            ` : '<span></span>'}
            <div class="row">
              <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
              <button type="submit" class="btn btn-rose">Save Custom Entry</button>
            </div>
          </div>
        </form>
      `,
      (body) => {
        const destSel = body.querySelector('#slc-dest');
        const tilePickWrap = body.querySelector('#slc-tile-pick-wrap');
        destSel?.addEventListener('change', () => {
          tilePickWrap?.classList.toggle('hidden', destSel.value !== 'tile');
        });

        body.querySelector('#slc-reset-tile')?.addEventListener('click', () => {
          if (isTileMode && game.customTiles) {
            delete game.customTiles[tileIndex];
            persistState();
            closeModal();
            renderApp();
            showToast(`Reset Tile #${tileIndex + 1} to default`);
          }
        });

        body.querySelector('#sexlife-custom-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (!canAccessPairKey(pairKey)) return;
          const title = body.querySelector('#slc-title').value.trim();
          const category = body.querySelector('#slc-category').value;
          const points = Math.max(5, Math.min(300, Math.round(Number(body.querySelector('#slc-points').value) || 50)));
          const prompt = body.querySelector('#slc-prompt').value.trim();
          if (!title || !prompt) return;

          if (replaceActivePrompt && game.pendingPrompt) {
            game.pendingPrompt = {
              ...game.pendingPrompt,
              cardId: uid('slcustom'),
              title,
              category,
              points,
              prompt,
              isCustom: true,
            };
            game.customCards.unshift({
              id: game.pendingPrompt.cardId,
              title,
              category,
              points,
              prompt,
              createdBy: currentMemberId() || 'admin',
              createdAt: new Date().toISOString(),
            });
            persistState();
            closeModal();
            renderApp();
            showToast(`✨ Updated active turn with custom achievement "${title}"!`);
            return;
          }

          if (isTileMode) {
            const tileType = body.querySelector('#slc-tile-type').value;
            game.customTiles[tileIndex] = {
              title,
              subtitle: prompt.slice(0, 44) + (prompt.length > 44 ? '…' : ''),
              type: tileType,
              category,
              points,
              prompt,
            };
            persistState();
            closeModal();
            renderApp();
            showToast(`✏️ Customized Board Tile #${tileIndex + 1}!`);
            return;
          }

          if (existingCard) {
            existingCard.title = title;
            existingCard.category = category;
            existingCard.points = points;
            existingCard.prompt = prompt;
            persistState();
            closeModal();
            renderApp();
            showToast(`Updated custom card "${title}"`);
            return;
          }

          const dest = destSel ? destSel.value : 'deck';
          if (dest === 'tile') {
            const tIdx = Number(body.querySelector('#slc-tile-pick')?.value || 1);
            game.customTiles[tIdx] = {
              title,
              subtitle: prompt.slice(0, 44) + (prompt.length > 44 ? '…' : ''),
              type: SEX_LIFE_DEFAULT_BOARD[tIdx]?.type || 'dare',
              category,
              points,
              prompt,
            };
            persistState();
            closeModal();
            renderApp();
            showToast(`🗺️ Placed "${title}" on Board Tile #${tIdx + 1}!`);
            return;
          }

          if (dest.startsWith('award:')) {
            const targetMid = dest.split(':')[1];
            const pl = game.players[targetMid];
            if (pl) {
              pl.heatPoints += points;
              pl.achievements.unshift({
                id: uid('sla'),
                cardId: uid('slcustom'),
                title,
                category,
                prompt,
                points,
                isCustom: true,
                note: 'Custom achievement logged',
                earnedAt: new Date().toISOString(),
              });
              game.history.unshift({
                id: uid('slh'),
                memberId: targetMid,
                text: `Unlocked custom achievement "${title}" (+${points} 🔥)`,
                pointsDelta: points,
                at: new Date().toISOString(),
              });
              persistState();
              closeModal();
              renderApp();
              showToast(`🏆 Awarded "${title}" (+${points} 🔥) to ${getMemberName(targetMid)}!`);
              return;
            }
          }

          game.customCards.unshift({
            id: uid('slcustom'),
            title,
            category,
            points,
            prompt,
            createdBy: currentMemberId() || 'admin',
            createdAt: new Date().toISOString(),
          });
          persistState();
          closeModal();
          renderApp();
          showToast(`✨ Added "${title}" to your custom SEX LIFE deck!`);
        });
      }
    );
  }

  function openSexLifeDeckModal(pairKey, initialTab = 'custom') {
    const pair = getPairObjByKey(pairKey);
    if (!pair) return showToast('Private Knot & Weave access required');
    const [mA, mB] = pair.members;
    const sp = ensurePartnerSpace(pairKey);
    const game = normalizeSexLifeSchema(sp, pairKey);
    let activeTab = initialTab;

    openModal(
      '🏆 SEX LIFE — Custom Deck & Achievements',
      '',
      (body) => {
        function renderDeckBody() {
          const allEarned = [
            ...(game.players[mA.id]?.achievements || []).map((a) => ({ ...a, member: mA })),
            ...(game.players[mB.id]?.achievements || []).map((a) => ({ ...a, member: mB })),
          ].sort((a, b) => new Date(b.earnedAt || 0) - new Date(a.earnedAt || 0));

          body.innerHTML = `
            <div class="stack" style="gap:14px;">
              <div class="row-between" style="flex-wrap:wrap;gap:8px;">
                <div class="tabs" style="margin:0;">
                  <button type="button" class="tab-btn ${activeTab === 'custom' ? 'active' : ''}" data-sld-tab="custom">✨ Custom Cards (${game.customCards.length})</button>
                  <button type="button" class="tab-btn ${activeTab === 'builtin' ? 'active' : ''}" data-sld-tab="builtin">🎲 Built-in Kinky Deck (${SEX_LIFE_DEFAULT_CARDS.length})</button>
                  <button type="button" class="tab-btn ${activeTab === 'earned' ? 'active' : ''}" data-sld-tab="earned">🏆 Unlocked (${allEarned.length})</button>
                </div>
                <button type="button" class="btn btn-sm btn-rose" id="sld-add-custom">+ Add Custom Achievement</button>
              </div>

              ${activeTab === 'custom' ? `
                ${game.customCards.length === 0
                  ? `<div class="empty-state">No custom achievements added yet! Click <strong>+ Add Custom Achievement</strong> above to write your own kinky goals, dares, toys, or fantasies.</div>`
                  : `<div class="item-list">
                      ${game.customCards.map((c) => {
                        const cm = getSexLifeCategoryMeta(c.category);
                        return `
                          <div class="item-row">
                            <div style="flex:1;min-width:0;">
                              <div class="row" style="gap:6px;">
                                <span class="badge ${cm.badgeClass}">${cm.emoji} ${esc(c.category)}</span>
                                <span class="item-title">${esc(c.title)}</span>
                                <span class="badge badge-ochre">+${c.points} 🔥</span>
                              </div>
                              <div class="item-meta" style="margin-top:4px;">${esc(c.prompt)}</div>
                            </div>
                            <div class="row">
                              <button type="button" class="btn btn-sm btn-ghost" data-sld-edit="${esc(c.id)}">✎ Edit</button>
                              <button type="button" class="icon-btn" title="Delete custom card" data-sld-del="${esc(c.id)}">✕</button>
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>`
                }
              ` : activeTab === 'builtin' ? `
                <div class="item-list" style="max-height:52vh;overflow-y:auto;">
                  ${SEX_LIFE_DEFAULT_CARDS.map((c) => {
                    const cm = getSexLifeCategoryMeta(c.category);
                    return `
                      <div class="item-row">
                        <div style="flex:1;min-width:0;">
                          <div class="row" style="gap:6px;">
                            <span class="badge ${cm.badgeClass}">${cm.emoji} ${esc(c.category)}</span>
                            <span class="item-title">${esc(c.title)}</span>
                            <span class="badge badge-ochre">+${c.points} 🔥</span>
                          </div>
                          <div class="item-meta" style="margin-top:4px;">${esc(c.prompt)}</div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : `
                ${allEarned.length === 0
                  ? `<div class="empty-state">No achievements unlocked in this game yet — spin the wheel to start collecting!</div>`
                  : `<div class="item-list" style="max-height:52vh;overflow-y:auto;">
                      ${allEarned.map((a) => {
                        const cm = getSexLifeCategoryMeta(a.category);
                        return `
                          <div class="item-row">
                            <div class="row" style="align-items:flex-start;gap:10px;flex:1;">
                              ${renderSanctuaryAvatar(pairKey, a.member, { size: 'kw-sm', previewable: false })}
                              <div style="flex:1;min-width:0;">
                                <div class="row" style="gap:6px;">
                                  <strong>${esc(a.member.name.split(' ')[0])}</strong>
                                  <span class="badge ${cm.badgeClass}">${cm.emoji} ${esc(a.category)}</span>
                                  <span class="item-title">${esc(a.title)}</span>
                                  <span class="badge badge-ochre">+${a.points} 🔥</span>
                                  ${a.isCustom ? `<span class="badge badge-sage">✨ Custom</span>` : ''}
                                </div>
                                <div class="item-meta" style="margin-top:4px;">${esc(a.prompt)}${a.note ? ` · Note: “${esc(a.note)}”` : ''}</div>
                              </div>
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>`
                }
              `}
            </div>
          `;

          body.querySelectorAll('[data-sld-tab]').forEach((btn) => {
            btn.addEventListener('click', () => {
              activeTab = btn.dataset.sldTab;
              renderDeckBody();
            });
          });
          body.querySelector('#sld-add-custom')?.addEventListener('click', () => {
            openSexLifeCustomModal(pairKey, { mode: 'achievement' });
          });
          body.querySelectorAll('[data-sld-edit]').forEach((btn) => {
            btn.addEventListener('click', () => {
              openSexLifeCustomModal(pairKey, { mode: 'achievement', cardId: btn.dataset.sldEdit });
            });
          });
          body.querySelectorAll('[data-sld-del]').forEach((btn) => {
            btn.addEventListener('click', () => {
              game.customCards = game.customCards.filter((x) => x.id !== btn.dataset.sldDel);
              persistState();
              renderApp();
              renderDeckBody();
              showToast('Removed custom achievement card');
            });
          });
        }
        renderDeckBody();
      },
      { wide: true }
    );
  }

  function renderSexLifeTab(pair, mA, mB, pm) {
    const sp = pm.space;
    const game = normalizeSexLifeSchema(sp, pair.pairKey);
    const pA = game.players[mA.id];
    const pB = game.players[mB.id];
    const activeMember = pair.members.find((m) => m.id === game.turnMemberId) || mA;
    const activePlayer = game.players[activeMember.id];
    const prompt = game.pendingPrompt;
    const coop = game.sameDeviceCoop !== false;
    const canControlTurn = coop || isAdmin() || currentMemberId() === activeMember.id;
    const customTileCount = Object.keys(game.customTiles || {}).length;
    const customCardCount = (game.customCards || []).length;
    const customizing = Boolean(appState.sexLifeBoardCustomize);

    let winnerText = '';
    if (game.status === 'finished') {
      if (pA.heatPoints > pB.heatPoints) winnerText = `👑 ${mA.name} takes the SEX LIFE Crown!`;
      else if (pB.heatPoints > pA.heatPoints) winnerText = `👑 ${mB.name} takes the SEX LIFE Crown!`;
      else winnerText = `💞 It’s a Tied Grand Climax — You Both Win!`;
    }

    function renderPlayerHudCard(mem, pl, partnerMem) {
      const isTurn = game.status === 'active' && game.turnMemberId === mem.id;
      const tile = getSexLifeBoardTile(game, pl.position);
      const isMe = currentMemberId() === mem.id;
      return `
        <div class="sexlife-player-card ${isTurn ? 'is-active-turn' : ''}">
          <div class="sexlife-player-head">
            <div class="row" style="gap:12px;flex-wrap:nowrap;min-width:0;">
              ${renderSanctuaryAvatar(pair.pairKey, mem, { size: 'kw-md', previewable: true })}
              <div style="min-width:0;">
                <div class="row" style="gap:6px;flex-wrap:wrap;">
                  <strong style="font-size:1.02rem;">${esc(mem.name)}</strong>
                  ${isMe ? '<span class="badge badge-rose">You</span>' : ''}
                  ${isTurn ? '<span class="badge badge-ochre">🎲 Active Turn</span>' : ''}
                  ${pl.finishedOrder ? `<span class="badge badge-sage">🏁 Finished #${pl.finishedOrder}</span>` : ''}
                </div>
                <div class="row" style="gap:6px;margin-top:5px;flex-wrap:wrap;">
                  <span class="badge badge-plum">${esc(pl.dynamicRole)}</span>
                  ${pl.pathRoute ? `<span class="badge badge-indigo">${pl.pathRoute === 'kinky' ? '⛓️ Wild & Kinky' : '🌹 Velvet & Tease'}</span>` : ''}
                </div>
                <div style="font-size:0.76rem;color:var(--text-secondary);margin-top:4px;">
                  Piece on <strong>Tile #${pl.position + 1}</strong> · ${esc(tile.title)}
                </div>
              </div>
            </div>
            <div class="sexlife-score-pill">
              <div class="sexlife-score-val tabular">🔥 ${pl.heatPoints}</div>
              <div class="sexlife-score-sub tabular">${pl.achievements.length} achievement${pl.achievements.length === 1 ? '' : 's'}</div>
            </div>
          </div>
        </div>
      `;
    }

    function renderActiveTurnPanel() {
      if (game.status === 'finished') {
        return `
          <div class="sexlife-prompt-card is-finale">
            <div class="row" style="gap:8px;flex-wrap:wrap;">
              <span class="badge badge-ochre">👑 GRAND FINALE COMPLETE</span>
              <span class="badge badge-rose">${mA.name.split(' ')[0]}: ${pA.heatPoints} 🔥 (${pA.achievements.length} 🏆)</span>
              <span class="badge badge-plum">${mB.name.split(' ')[0]}: ${pB.heatPoints} 🔥 (${pB.achievements.length} 🏆)</span>
            </div>
            <h4 class="sexlife-prompt-title">${esc(winnerText)}</h4>
            <p class="sexlife-prompt-body">
              Both avatar pieces reached the Grand Finale Sanctuary! Celebrate your unlocked kinky achievements below or spin up a fresh round anytime (all custom cards and custom board tiles stay saved).
            </p>
            <div class="row" style="gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-rose" data-sexlife-new-game="${esc(pair.pairKey)}">🔄 Play Again (Keep Custom Entries)</button>
              <button type="button" class="btn btn-secondary" data-sexlife-open-deck="${esc(pair.pairKey)}|earned">🏆 View All Unlocked</button>
            </div>
          </div>
        `;
      }

      if (!prompt) {
        const last = game.lastSpin;
        const lastWho = last ? getMemberName(last.byMemberId).split(' ')[0] : null;
        return `
          <div class="sexlife-prompt-card is-ready">
            <div class="row" style="gap:8px;flex-wrap:wrap;">
              <span class="badge badge-rose">Round ${game.round}</span>
              <span class="badge badge-ochre">${esc(activeMember.name.split(' ')[0])}’s Turn to Spin</span>
              ${last ? `<span class="badge badge-neutral">Last spin: ${esc(lastWho)} spun ${last.value} → Tile #${last.toTile + 1}</span>` : ''}
            </div>
            <h4 class="sexlife-prompt-title">Ready to Spin for ${esc(activeMember.name.split(' ')[0])}’s Next Kinky Milestone?</h4>
            <p class="sexlife-prompt-body">
              Spin the 1–8 SEX LIFE wheel to advance ${esc(activeMember.name.split(' ')[0])}’s avatar piece along the board. Watch out for red <strong>STOP!</strong> spaces that trigger special milestones &amp; path choices!
            </p>
            <div class="row" style="gap:8px;flex-wrap:wrap;">
              ${canControlTurn ? `
                <button type="button" class="btn btn-rose" data-sexlife-spin="${esc(pair.pairKey)}" ${appState.sexLifeSpinning ? 'disabled' : ''}>
                  🎡 Spin the Wheel (1–8)
                </button>
              ` : `
                <button type="button" class="btn btn-secondary" disabled>⏳ Waiting for ${esc(activeMember.name.split(' ')[0])}’s Spin</button>
              `}
              <button type="button" class="btn btn-secondary" data-sexlife-add-custom="${esc(pair.pairKey)}">✨ + Add Custom Achievement</button>
              ${pA.finishedOrder || pB.finishedOrder ? `
                <button type="button" class="btn btn-ghost" data-sexlife-finish-now="${esc(pair.pairKey)}">👑 Crown Winner Now</button>
              ` : ''}
            </div>
          </div>
        `;
      }

      const catMeta = getSexLifeCategoryMeta(prompt.category);
      const isFork = prompt.type === 'stop_fork';
      const isPayday = prompt.type === 'payday';
      const isRole = prompt.type === 'role';
      const isFinish = prompt.type === 'finish';

      return `
        <div class="sexlife-prompt-card ${prompt.isStop ? 'is-stop' : 'is-active'}">
          <div class="row-between" style="gap:8px;flex-wrap:wrap;">
            <div class="row" style="gap:6px;flex-wrap:wrap;">
              <span class="badge badge-neutral">Tile #${prompt.tileIndex + 1}</span>
              <span class="badge ${catMeta.badgeClass}">${catMeta.emoji} ${esc(prompt.category)}</span>
              <span class="badge badge-ochre">+${prompt.points} 🔥 Heat</span>
              ${prompt.isStop ? `<span class="badge badge-danger">🛑 STOP!</span>` : ''}
              ${prompt.isCustom ? `<span class="badge badge-sage">✨ Custom Entry</span>` : ''}
            </div>
            <span style="font-size:0.78rem;font-weight:700;color:var(--rose);">For ${esc(activeMember.name)}</span>
          </div>

          <h4 class="sexlife-prompt-title">${esc(prompt.title)}</h4>
          <p class="sexlife-prompt-body">${esc(prompt.prompt)}</p>

          ${isFork ? `
            <div class="sexlife-choice-grid">
              <button type="button" class="sexlife-choice-btn sensual" data-sexlife-resolve-fork="${esc(pair.pairKey)}|sensual">
                <div class="sexlife-choice-title">🌹 Velvet &amp; Tease Route</div>
                <div class="sexlife-choice-sub">+15 🔥 Bonus Heat on every achievement + claim +${prompt.points} 🔥 Milestone</div>
              </button>
              <button type="button" class="sexlife-choice-btn kinky" data-sexlife-resolve-fork="${esc(pair.pairKey)}|kinky">
                <div class="sexlife-choice-title">⛓️ Wild &amp; Kinky Route</div>
                <div class="sexlife-choice-sub">+25 🔥 Bonus Heat on Bondage/Dom/Toys/Impact/Custom + claim +${prompt.points} 🔥 Milestone</div>
              </button>
            </div>
          ` : isRole ? `
            <div class="sexlife-choice-grid is-3">
              ${SEX_LIFE_ROLE_OPTIONS.map((ro) => `
                <button type="button" class="sexlife-choice-btn role ${activePlayer.dynamicRole === ro.id ? 'is-current' : ''}" data-sexlife-resolve-role="${esc(pair.pairKey)}|${esc(ro.id)}">
                  <div class="sexlife-choice-title">${ro.emoji} ${esc(ro.id)}</div>
                  <div class="sexlife-choice-sub">${esc(ro.desc)}</div>
                </button>
              `).join('')}
            </div>
          ` : isPayday ? `
            <div class="row" style="gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-rose" data-sexlife-complete="${esc(pair.pairKey)}">🔥 Collect +${prompt.points} Heat &amp; End Turn</button>
            </div>
          ` : `
            <div class="stack" style="gap:10px;">
              <div class="row" style="gap:8px;flex-wrap:wrap;">
                <input id="sexlife-prompt-note" class="input" style="flex:1;min-width:180px;" maxlength="160" placeholder="Optional note or how it felt…" />
                <label class="row" style="gap:6px;font-size:0.8rem;color:var(--text-secondary);cursor:pointer;">
                  <input type="checkbox" id="sexlife-log-moment" ${appState.sexLifeLogMoment ? 'checked' : ''} />
                  Also log to Moments
                </label>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-rose" data-sexlife-complete="${esc(pair.pairKey)}">
                  ✓ ${isFinish ? 'Claim Climax Finale' : 'Complete & Collect Achievement'} (+${prompt.points} 🔥)
                </button>
                ${!isFinish ? `
                  <button type="button" class="btn btn-secondary" data-sexlife-reroll="${esc(pair.pairKey)}">🎲 Draw Different Card</button>
                  <button type="button" class="btn btn-secondary" data-sexlife-replace-custom="${esc(pair.pairKey)}">✏️ Custom Entry Here</button>
                ` : ''}
                <button type="button" class="btn btn-ghost" data-sexlife-skip="${esc(pair.pairKey)}">🤍 Safeword / Pass</button>
              </div>
            </div>
          `}
        </div>
      `;
    }

    const recentEarned = [
      ...pA.achievements.map((a) => ({ ...a, member: mA })),
      ...pB.achievements.map((a) => ({ ...a, member: mB })),
    ].sort((a, b) => new Date(b.earnedAt || 0) - new Date(a.earnedAt || 0)).slice(0, 8);

    return `
      <section class="card kw-module-card sexlife-shell" id="knot-weave-sexlife">
        <div class="kw-module-header">
          <div class="kw-module-header-main">
            <div>
              <div class="row" style="gap:8px;flex-wrap:wrap;">
                <h3 class="card-title" style="margin:0;">🎲 SEX LIFE — Couples Kinky Board Game</h3>
                <span class="badge badge-rose">28-Tile Board</span>
                <span class="badge badge-plum">${SEX_LIFE_DEFAULT_CARDS.length + customCardCount} Achievements (${customCardCount} custom)</span>
              </div>
              <p class="card-subtitle" style="margin-top:4px;">
                Spin the wheel, race your permanent avatar pieces across the winding board, hit <strong>STOP!</strong> milestones, unlock kinky sex-themed achievements, and add your own custom entries!
              </p>
            </div>
            <div class="kw-module-header-actions">
              <button type="button" class="btn btn-sm btn-rose" data-sexlife-add-custom="${esc(pair.pairKey)}">✨ + Custom Achievement</button>
              <button type="button" class="btn btn-sm ${customizing ? 'btn-primary' : 'btn-secondary'}" data-sexlife-toggle-customize="${esc(pair.pairKey)}">
                ${customizing ? '✓ Done Customizing Tiles' : `✏️ Customize Board (${customTileCount})`}
              </button>
              <button type="button" class="btn btn-sm btn-secondary" data-sexlife-open-deck="${esc(pair.pairKey)}|custom">🏆 Deck &amp; Trophies</button>
              <button type="button" class="btn btn-sm btn-ghost" data-sexlife-toggle-coop="${esc(pair.pairKey)}" title="Toggle playing together on one device vs strict own-turn lock">
                ${coop ? '🤝 Co-op: Same Device ON' : '🔒 Turn Lock: Own Profile'}
              </button>
              <button type="button" class="btn btn-sm btn-ghost" data-sexlife-new-game="${esc(pair.pairKey)}">🔄 New Game</button>
            </div>
          </div>
        </div>

        ${customizing ? `
          <div class="sexlife-customize-banner">
            ✏️ <strong>Customize Board Mode Active:</strong> Click any tile (#2 – #27) below to edit its title, kink category, Heat points, space type, or custom dare prompt!
          </div>
        ` : ''}

        <!-- Player Avatar Scorecards -->
        <div class="sexlife-hud">
          ${renderPlayerHudCard(mA, pA, mB)}
          ${renderPlayerHudCard(mB, pB, mA)}
        </div>

        <!-- Wheel + Active Turn Control Stage -->
        <div class="sexlife-stage">
          <div class="sexlife-wheel-card">
            <div class="sexlife-wheel-wrap">
              <div class="sexlife-wheel-pointer" aria-hidden="true">▼</div>
              <div id="sexlife-wheel-el" class="sexlife-wheel" style="transform:rotate(${Number(appState.sexLifeWheelAngle) || 0}deg);">
                ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `
                  <span class="sexlife-wheel-num" style="transform:translate(-50%,-50%) rotate(${(n - 0.5) * 45}deg) translateY(-60px);">${n}</span>
                `).join('')}
              </div>
              <button
                type="button"
                class="sexlife-wheel-hub"
                data-sexlife-spin="${esc(pair.pairKey)}"
                ${(!canControlTurn || game.status === 'finished' || Boolean(prompt) || appState.sexLifeSpinning) ? 'disabled' : ''}
                title="Spin the SEX LIFE wheel"
              >
                ${appState.sexLifeSpinning ? '…' : (game.lastSpin && prompt ? `${game.lastSpin.value}` : 'SPIN')}
              </button>
            </div>
            <div style="font-size:0.76rem;color:var(--text-secondary);text-align:center;">
              ${game.lastSpin
                ? `Last spin: <strong>${esc(getMemberName(game.lastSpin.byMemberId).split(' ')[0])}</strong> rolled <strong>${game.lastSpin.value}</strong>`
                : 'Tap SPIN to roll 1–8'}
            </div>
          </div>

          ${renderActiveTurnPanel()}
        </div>

        <!-- Winding 28-Tile Serpentine Game Board -->
        <div class="sexlife-board-wrap">
          <div class="sexlife-board-grid">
            ${SEX_LIFE_DEFAULT_BOARD.map((_, idx) => {
              const tile = getSexLifeBoardTile(game, idx);
              const row = Math.floor(idx / 7);
              const colInRow = idx % 7;
              const col = row % 2 === 0 ? colInRow + 1 : 7 - colInRow;
              const arrow = idx === 27 ? '👑' : (colInRow === 6 ? '↓' : (row % 2 === 0 ? '→' : '←'));
              const hasA = pA.position === idx;
              const hasB = pB.position === idx;
              const isEditableTile = customizing && idx >= 1 && idx <= 26;
              const typeClass = tile.type === 'stop_fork' || tile.type === 'stop_milestone'
                ? 'is-stop'
                : (tile.type === 'finish' ? 'is-finish' : `is-${tile.type}`);

              return `
                <div
                  class="sexlife-tile ${typeClass} ${tile.isCustomTile ? 'is-custom' : ''} ${hasA || hasB ? 'is-occupied' : ''} ${isEditableTile ? 'is-editable' : ''}"
                  style="--sl-col:${col};--sl-row:${row + 1};"
                  ${isEditableTile ? `data-sexlife-edit-tile="${esc(pair.pairKey)}|${idx}" role="button" tabindex="0"` : ''}
                >
                  <div class="sexlife-tile-top">
                    <span class="sexlife-tile-num">#${idx + 1}</span>
                    <span class="sexlife-tile-arrow">${arrow}</span>
                  </div>
                  <div class="sexlife-tile-title">${esc(tile.title)}</div>
                  <div class="sexlife-tile-sub">${esc(tile.subtitle)}</div>
                  <div class="sexlife-tile-foot">
                    ${tile.type === 'payday'
                      ? `<span class="sexlife-tile-pts">+${tile.points}/🏆</span>`
                      : (tile.points > 0 ? `<span class="sexlife-tile-pts">+${tile.points} 🔥</span>` : '<span class="sexlife-tile-pts">GO</span>')}
                    ${tile.isCustomTile ? `<span class="sexlife-custom-dot" title="Custom tile">✨</span>` : ''}
                    ${isEditableTile ? `<span class="sexlife-edit-tag">✎ Edit</span>` : ''}
                  </div>
                  ${hasA || hasB ? `
                    <div class="sexlife-pieces-dock">
                      ${hasA ? `
                        <div class="sexlife-pawn player-a ${game.turnMemberId === mA.id && game.status === 'active' ? 'is-turn' : ''}">
                          ${renderSanctuaryAvatar(pair.pairKey, mA, { size: 'kw-piece', previewable: false })}
                          <span class="sexlife-pawn-name">${esc(mA.name.split(' ')[0])}</span>
                        </div>
                      ` : ''}
                      ${hasB ? `
                        <div class="sexlife-pawn player-b ${game.turnMemberId === mB.id && game.status === 'active' ? 'is-turn' : ''}">
                          ${renderSanctuaryAvatar(pair.pairKey, mB, { size: 'kw-piece', previewable: false })}
                          <span class="sexlife-pawn-name">${esc(mB.name.split(' ')[0])}</span>
                        </div>
                      ` : ''}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Unlocked Kinky Achievements Shelf + Turn History -->
        <div class="grid grid-2" style="margin-top:16px;">
          <div class="sexlife-shelf-card">
            <div class="row-between" style="margin-bottom:10px;">
              <div style="font-weight:700;font-size:0.92rem;color:var(--rose);">🏆 Unlocked Kinky Achievements (${pA.achievements.length + pB.achievements.length})</div>
              <button type="button" class="btn btn-sm btn-ghost" data-sexlife-open-deck="${esc(pair.pairKey)}|earned">View All</button>
            </div>
            ${recentEarned.length === 0
              ? `<div class="empty-state" style="padding:16px;">No achievements unlocked yet — spin the wheel to land on your first kinky goal!</div>`
              : `<div class="item-list">
                  ${recentEarned.map((a) => {
                    const cm = getSexLifeCategoryMeta(a.category);
                    return `
                      <div class="item-row" style="padding:9px 11px;">
                        <div class="row" style="align-items:flex-start;gap:10px;flex:1;flex-wrap:nowrap;">
                          ${renderSanctuaryAvatar(pair.pairKey, a.member, { size: 'kw-sm', previewable: true })}
                          <div style="flex:1;min-width:0;">
                            <div class="row" style="gap:6px;">
                              <strong>${esc(a.member.name.split(' ')[0])}</strong>
                              <span class="badge ${cm.badgeClass}">${cm.emoji} ${esc(a.category)}</span>
                              <span class="badge badge-ochre">+${a.points} 🔥</span>
                              ${a.isCustom ? `<span class="badge badge-sage">✨ Custom</span>` : ''}
                            </div>
                            <div style="font-weight:700;font-size:0.87rem;margin-top:3px;">${esc(a.title)}</div>
                            ${a.note ? `<div style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;">“${esc(a.note)}”</div>` : ''}
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>`
            }
          </div>

          <div class="sexlife-shelf-card">
            <div class="row-between" style="margin-bottom:10px;">
              <div style="font-weight:700;font-size:0.92rem;color:var(--plum);">📜 Game Log (${game.history.length})</div>
              <button type="button" class="btn btn-sm btn-ghost" data-sexlife-open-deck="${esc(pair.pairKey)}|custom">🃏 Custom Deck (${customCardCount})</button>
            </div>
            ${game.history.length === 0
              ? `<div class="empty-state" style="padding:16px;">Board ready! Both avatar pieces are waiting on Tile #1 (Desire Gate).</div>`
              : `<div class="item-list" style="max-height:280px;overflow-y:auto;">
                  ${game.history.slice(0, 12).map((h) => `
                    <div class="item-row" style="padding:8px 11px;">
                      <div style="font-size:0.82rem;flex:1;">
                        <strong>${esc(getMemberName(h.memberId).split(' ')[0])}:</strong> ${esc(h.text)}
                      </div>
                      <span style="font-size:0.73rem;color:var(--text-muted);">${esc(fmtRelativeTime(h.at))}</span>
                    </div>
                  `).join('')}
                </div>`
            }
          </div>
        </div>
      </section>
    `;
  }

  /* =========================
     Personal & Family Advice Resource Card (Reference Tool + Clear Advisory)
     ========================= */

  const ADVICE_RESOURCE_URL = 'https://www.freeainotatherapist.com/';

  function renderAdviceResourceCard({ memberName = null, sanctuary = false } = {}) {
    const scopeLabel = memberName
      ? `Personal & Family Advice Resource for ${memberName}`
      : 'Personal & Family Advice Resource';
    return `
      <section class="card advice-resource-card ${sanctuary ? 'sanctuary-theme' : ''}" aria-label="Personal and Family Advice Resource">
        <div class="advice-card-top">
          <div style="flex:1;min-width:220px;">
            <div class="row" style="gap:8px;flex-wrap:wrap;">
              <h3 class="card-title" style="margin:0;">🧭 ${esc(scopeLabel)}</h3>
              <span class="badge badge-ochre">Reference Tool Only · Not Therapy</span>
            </div>
            <p class="card-subtitle" style="margin-top:5px;">
              Looking for ideas, reflection prompts, or perspective on <strong>personal or family matters</strong>? Chat with
              <button type="button" class="advice-inline-link advice-inline-btn" data-open-advice-chat>freeainotatherapist.com</button>
              directly inside HearthScale without leaving the app.
            </p>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap;">
            <button
              type="button"
              class="btn ${sanctuary ? 'btn-rose' : 'btn-primary'} advice-cta-btn"
              data-open-advice-chat
            >
              💬 Chat in App
            </button>
            <a
              href="${ADVICE_RESOURCE_URL}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary advice-cta-btn"
            >
              Browser ↗
            </a>
          </div>
        </div>

        <div class="advice-advisory-box" role="note" aria-label="Important Advisory">
          <div class="advice-advisory-icon" aria-hidden="true">⚠️</div>
          <div class="advice-advisory-body">
            <div class="advice-advisory-title">Important Advisory — For Reference Only (Not a Real Therapist)</div>
            <p class="advice-advisory-text">
              This embedded tool is provided <strong>strictly for reference</strong> and is <strong>only a supportive tool</strong> to help think through personal and family matters.
              It is <strong>not</strong> a licensed therapist, counselor, or medical service and must <strong>never replace a real therapist</strong> or qualified professional when real therapeutic or clinical help is needed.
              If you or a family member are facing serious emotional distress, trauma, or a mental health emergency, please reach out to a licensed therapist or qualified professional (or call/text <strong>988</strong> in the US &amp; Canada for immediate crisis support).
            </p>
          </div>
        </div>
      </section>
    `;
  }

  function setAdviceChatExpanded(expanded) {
    appState.adviceChatExpanded = Boolean(expanded);
    const card = document.getElementById('advice-embed-card');
    if (card) {
      card.classList.toggle('is-expanded', appState.adviceChatExpanded);
      const btn = card.querySelector('[data-advice-toggle-expand]');
      if (btn) {
        btn.textContent = appState.adviceChatExpanded ? '✕ Exit Full Screen' : '⛶ Full Screen';
      }
    }
  }

  function mountAdviceChatHost() {
    const host = document.getElementById('advice-chat-host');
    if (!host || appState.adviceChatMounted) return;
    host.innerHTML = `
      <section class="card advice-embed-card ${appState.adviceChatExpanded ? 'is-expanded' : ''}" id="advice-embed-card" aria-label="Embedded Free AI (not a) Therapist Chat">
        <div class="advice-embed-toolbar">
          <div style="min-width:0;flex:1;">
            <div class="row" style="gap:8px;flex-wrap:wrap;">
              <h3 class="card-title" style="margin:0;">🧭 Free AI (not a) Therapist</h3>
              <span class="badge badge-ochre">Reference Tool Only · Not Therapy</span>
            </div>
            <p class="card-subtitle" style="margin-top:3px;">
              Chat directly inside HearthScale — your conversation stays open while you switch tabs. If sign-in pop-ups or cookies are restricted in the frame, use <strong>Open in Browser</strong>.
            </p>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-secondary" data-advice-reload title="Reload chat">↻ Reload</button>
            <button type="button" class="btn btn-sm btn-secondary" data-advice-toggle-expand>${appState.adviceChatExpanded ? '✕ Exit Full Screen' : '⛶ Full Screen'}</button>
            <a href="${ADVICE_RESOURCE_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary advice-cta-btn">Open in Browser ↗</a>
          </div>
        </div>
        <div class="advice-embed-frame-wrap">
          <div id="advice-embed-loading" class="advice-embed-loading" role="status" aria-live="polite">
            <div class="advice-embed-spinner" aria-hidden="true"></div>
            <div>Loading Free AI (not a) Therapist…</div>
          </div>
          <iframe
            id="advice-chat-iframe"
            class="advice-embed-iframe"
            src="${ADVICE_RESOURCE_URL}"
            title="Free AI (not a) Therapist — Personal and Family Advice Chat"
            allow="clipboard-read; clipboard-write; microphone; fullscreen"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div class="advice-embed-footer-note" role="note">
          <span>⚠️ <strong>Reference tool only — not a licensed therapist.</strong> Never replaces qualified professional care.</span>
          <span>Need immediate crisis support? Call or text <strong>988</strong> (US &amp; Canada).</span>
        </div>
      </section>

      <div class="advice-advisory-box" role="note" aria-label="Important Advisory">
        <div class="advice-advisory-icon" aria-hidden="true">⚠️</div>
        <div class="advice-advisory-body">
          <div class="advice-advisory-title">Important Advisory — For Reference Only (Not a Real Therapist)</div>
          <p class="advice-advisory-text">
            This embedded chat is provided <strong>strictly for reference</strong> and is <strong>only a supportive tool</strong> to help think through personal and family matters.
            It is <strong>not</strong> a licensed therapist, counselor, or medical service and must <strong>never replace a real therapist</strong> or qualified professional when real therapeutic or clinical help is needed.
            If you or a family member are facing serious emotional distress, trauma, or a mental health emergency, please reach out to a licensed therapist or qualified professional (or call/text <strong>988</strong> in the US &amp; Canada for immediate crisis support).
          </p>
        </div>
      </div>
    `;

    const frame = document.getElementById('advice-chat-iframe');
    const loading = document.getElementById('advice-embed-loading');
    if (frame && loading) {
      frame.addEventListener('load', () => {
        if (frame.getAttribute('src') === 'about:blank') return;
        loading.classList.add('is-hidden');
      });
    }
    appState.adviceChatMounted = true;
  }

  function unmountAdviceChatHost() {
    const host = document.getElementById('advice-chat-host');
    if (host) {
      host.innerHTML = '';
      host.classList.add('hidden');
    }
    appState.adviceChatMounted = false;
    appState.adviceChatExpanded = false;
  }

  /* =========================
     VIEW 1: Family Scales Overview
     ========================= */

  function renderOverviewView() {
    const summary = computeFamilySummary();
    const focused = appState.focusMemberId !== 'all'
      ? summary.metrics.find((m) => m.member.id === appState.focusMemberId)
      : null;

    if (summary.metrics.length === 0) {
      return `
        <div class="stack">
          <div class="card empty-state">
            <h3>Welcome to HearthScale</h3>
            <p>Start by adding your family members to see your Emotional, Household Fulfillment, and Income vs. Resources scales come to life.</p>
            ${isAdmin() ? `<button class="btn btn-primary" data-action="add-member">+ Add First Family Member</button>` : ''}
          </div>
          ${renderAdviceResourceCard()}
        </div>
      `;
    }

    // Scale 1: Emotional Given vs Taken
    const emoLeftVal = focused ? focused.emotionalGiven : summary.totalEmotionalGiven;
    const emoRightVal = focused ? focused.emotionalTaken : summary.totalEmotionalTaken;
    const emoLeftLabel = focused ? 'Emotional Given' : 'Total Support Given';
    const emoRightLabel = focused ? 'Emotional Taken' : 'Total Support Received';
    const emoTitle = focused ? `${focused.member.name}’s Emotional Scale` : 'Emotional Given / Taken Scale';
    const emoSubtitle = focused
      ? `Net balance: ${focused.emotionalNet >= 0 ? '+' : ''}${focused.emotionalNet} pts · ${focused.emotionalStatus}`
      : summary.hasEmotionalData
        ? `Household reciprocity equity: ${summary.emotionalEquityPct}% across ${summary.metrics.length} members`
        : 'No emotional exchanges logged yet';

    // Scale 2: Fulfillment of Needs to Overall Family
    const fulfHasData = focused ? focused.hasFulfillmentData : summary.hasFulfillmentData;
    const fulfLeftVal = focused ? focused.fulfillmentScore : summary.avgFulfillmentScore;
    const fulfRightVal = fulfHasData ? Math.max(0, 100 - fulfLeftVal) : 0;
    const fulfTitle = focused ? `${focused.member.name}’s Family Fulfillment` : 'Overall Family Fulfillment Scale';
    const fulfSubtitle = !fulfHasData
      ? 'Add chores, responsibilities, or care acts to start tracking'
      : focused
        ? `Chores ${focused.choreRate}% · Responsibilities ${focused.respConsistency}% · Helped others ${focused.othersFulfilledCount}×`
        : `${summary.completedChores}/${summary.totalChores} chores done · ${summary.metNeeds}/${summary.totalNeeds} member needs fully met`;

    // Scale 3: Family Budget Balance (Parents Real-Life Budget vs Kids Budget Planner)
    const viewerIsParent = isParentSession();
    const viewerMe = currentMember();
    const focusedIsChild = Boolean(focused && isChildMember(focused.member));
    const showKidOverviewScale = focusedIsChild || (!viewerIsParent && isChildMember(viewerMe));
    const kidScaleId = focusedIsChild ? focused.member.id : (isChildMember(viewerMe) ? viewerMe.id : null);
    const kidScaleSummary = showKidOverviewScale && kidScaleId ? computeKidBudgetSummary(kidScaleId) : null;
    const parentBudget = summary.parentBudget;

    let valLeftVal = 0;
    let valRightVal = 0;
    let valNet = 0;
    let valTitle = 'Household Budget Scale';
    let valSubtitle = '';
    let valLeftLabel = 'Monthly Income';
    let valRightLabel = 'Spent & Paid';
    let valKpiLabel = 'Monthly Budget Balance';
    let valKpiSub = '';
    let valUnitSuffix = '/mo';

    if (showKidOverviewScale && kidScaleSummary) {
      const kName = getMemberName(kidScaleId);
      valLeftVal = kidScaleSummary.allowance;
      valRightVal = kidScaleSummary.totalSpent;
      valNet = kidScaleSummary.cashRemaining;
      valTitle = `${kName}’s Kid Budget Scale`;
      valLeftLabel = 'Budget Given';
      valRightLabel = 'Spent';
      valUnitSuffix = '';
      valKpiLabel = `${kName}’s Budget Left`;
      valKpiSub = kidScaleSummary.allowance > 0
        ? `${fmtMoney(kidScaleSummary.totalSpent)} spent · ${fmtMoney(kidScaleSummary.savingsPlanned)} planned to save`
        : 'Parents haven’t set a budget amount yet';
      valSubtitle = kidScaleSummary.allowance === 0
        ? 'Parents can enter a budget amount in the Kids Budget Planner'
        : `${fmtMoney(kidScaleSummary.allowance)} (${getPeriodLabel(kidScaleSummary.kb.periodType)}) · ${fmtMoney(kidScaleSummary.cashRemaining)} remaining`;
    } else if (viewerIsParent) {
      valLeftVal = parentBudget.totalIncome;
      valRightVal = parentBudget.totalSpent;
      valNet = parentBudget.netCashFlow;
      valTitle = `Parents Budget (${fmtMonthLabel(appState.budgetMonth)})`;
      valLeftLabel = 'Monthly Income';
      valRightLabel = 'Spent & Paid';
      valKpiLabel = 'Monthly Cash Flow';
      valKpiSub = `${fmtMoney(valLeftVal)} income vs. ${fmtMoney(valRightVal)} spent`;
      valSubtitle = valLeftVal === 0 && valRightVal === 0
        ? 'Open Budget Planner to set income, bills, and spending categories'
        : `${parentBudget.spentPctOfIncome}% of income spent · ${fmtSignedMoney(valNet)} remaining`;
    } else {
      valTitle = 'Family Budget Planner';
      valKpiLabel = 'Budget Planner';
      valKpiSub = 'Parents & Kids budgets separated';
      valSubtitle = 'Open Budget Planner to view your personal budget';
    }

    return `
      <div class="stack">
        <!-- Household KPI Bar -->
        <div class="grid grid-4">
          <div class="kpi-card">
            <div class="kpi-label">Emotional Equity</div>
            <div class="kpi-value tabular">${focused ? (focused.emotionalNet >= 0 ? '+' : '') + focused.emotionalNet + ' pts' : (summary.hasEmotionalData ? summary.emotionalEquityPct + '%' : '—')}</div>
            <div class="kpi-sub">${focused ? esc(focused.emotionalStatus) : `${appState.data.emotionalLogs.length} care exchanges logged`}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Household Fulfillment</div>
            <div class="kpi-value tabular">${fulfLeftVal}%</div>
            <div class="kpi-sub">${focused ? `${focused.fulfillmentSharePct}% of total family effort` : `${summary.completedChores} of ${summary.totalChores} chores completed`}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Member Needs Met</div>
            <div class="kpi-value tabular">${focused ? `${focused.needsMet}/${focused.needsTotal}` : `${summary.metNeeds}/${summary.totalNeeds}`}</div>
            <div class="kpi-sub">${focused ? `${focused.othersFulfilledCount} needs fulfilled for others` : `${summary.partialNeeds} partially met · ${appState.data.needFulfillments.length} care acts`}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">${esc(valKpiLabel)}</div>
            <div class="kpi-value tabular" style="color:${valNet >= 0 ? 'var(--pine)' : 'var(--terracotta)'};">${(viewerIsParent || showKidOverviewScale) ? fmtSignedMoney(valNet) : '—'}</div>
            <div class="kpi-sub">${esc(valKpiSub)}</div>
          </div>
        </div>

        <!-- The Three Signature Family Scales -->
        <div class="grid grid-3">
          <section class="card scale-card emotional">
            <div class="card-header">
              <div>
                <h2 class="card-title">${esc(emoTitle)}</h2>
                <p class="card-subtitle">${esc(emoSubtitle)}</p>
              </div>
              <button class="btn btn-sm btn-secondary" data-action="log-emotional">+ Log</button>
            </div>
            <div class="scale-svg-wrap">
              ${renderBalanceScaleSvg({
                leftLabel: emoLeftLabel,
                leftDisplay: `${emoLeftVal} pts`,
                rightLabel: emoRightLabel,
                rightDisplay: `${emoRightVal} pts`,
                leftValue: emoLeftVal,
                rightValue: emoRightVal,
                leftColor: '#4a8b71',
                rightColor: '#c46247',
              })}
            </div>
            <div class="row-between" style="margin-top:12px;">
              <span class="badge ${focused ? focused.emotionalBadge : (summary.hasEmotionalData ? 'badge-sage' : 'badge-neutral')}">${focused ? esc(focused.emotionalStatus) : (summary.hasEmotionalData ? `Equity ${summary.emotionalEquityPct}%` : 'No Logs Yet')}</span>
              <button class="btn btn-sm btn-ghost" data-goto-view="needs">View Exchanges →</button>
            </div>
          </section>

          <section class="card scale-card fulfillment">
            <div class="card-header">
              <div>
                <h2 class="card-title">${esc(fulfTitle)}</h2>
                <p class="card-subtitle">${esc(fulfSubtitle)}</p>
              </div>
              <button class="btn btn-sm btn-secondary" data-action="log-fulfill">+ Care</button>
            </div>
            <div class="scale-svg-wrap">
              ${renderBalanceScaleSvg({
                leftLabel: 'Fulfilled',
                leftDisplay: `${fulfLeftVal}%`,
                rightLabel: 'Remaining Gap',
                rightDisplay: `${fulfRightVal}%`,
                leftValue: fulfLeftVal,
                rightValue: fulfRightVal,
                leftColor: '#2c6e63',
                rightColor: '#d49a3a',
              })}
            </div>
            <div class="row-between" style="margin-top:12px;">
              <span class="badge badge-pine">Chores · Duties · Mutual Care</span>
              <button class="btn btn-sm btn-ghost" data-goto-view="chores">Manage Chores →</button>
            </div>
          </section>

          <section class="card scale-card value">
            <div class="card-header">
              <div>
                <h2 class="card-title">${esc(valTitle)}</h2>
                <p class="card-subtitle">${esc(valSubtitle)}</p>
              </div>
              <button class="btn btn-sm btn-secondary" data-action="${showKidOverviewScale ? 'add-kid-purchase-overview' : 'add-finance'}" ${kidScaleId ? `data-kid-id="${esc(kidScaleId)}"` : ''}>+ Log</button>
            </div>
            <div class="scale-svg-wrap">
              ${renderBalanceScaleSvg({
                leftLabel: valLeftLabel,
                leftDisplay: `${fmtMoney(valLeftVal)}${valUnitSuffix}`,
                rightLabel: valRightLabel,
                rightDisplay: `${fmtMoney(valRightVal)}${valUnitSuffix}`,
                leftValue: valLeftVal,
                rightValue: valRightVal,
                leftColor: showKidOverviewScale ? '#2c6e63' : '#3b5b8a',
                rightColor: '#c68b2c',
              })}
            </div>
            <div class="row-between" style="margin-top:12px;">
              <span class="badge ${showKidOverviewScale ? 'badge-ochre' : 'badge-indigo'}">${showKidOverviewScale ? '🎒 Kids Budget Coach' : '💼 Parents Real-Life Budget'}</span>
              <button class="btn btn-sm btn-ghost" data-goto-view="finances">Budget Planner →</button>
            </div>
          </section>
        </div>

        <!-- Per-Member Complete Scale Comparison Matrix -->
        <section class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Member-by-Member Family Scale Breakdown</h2>
              <p class="card-subtitle">Compare every member’s role, obligations, emotional give/take, household fulfillment share, rewards, and budget status.</p>
            </div>
            ${isAdmin() ? `<button class="btn btn-sm btn-primary" data-action="add-member">+ Add Member</button>` : ''}
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Member &amp; Role</th>
                  <th>Obligations</th>
                  <th>Emotional (Given / Taken)</th>
                  <th>Family Fulfillment</th>
                  <th>Budget Status</th>
                  <th>Points</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${summary.metrics.map((m) => {
                  const hasEmo = m.emotionalTotal > 0;
                  const emoLeftPct = hasEmo ? Math.round(m.emotionalRatio * 100) : 0;
                  const emoRightPct = hasEmo ? 100 - emoLeftPct : 0;
                  const isKidRow = isChildMember(m.member);
                  let budgetCellHtml = '';
                  if (isKidRow) {
                    const ks = computeKidBudgetSummary(m.member.id);
                    budgetCellHtml = ks.allowance > 0
                      ? `
                        <div style="font-weight:700;color:${ks.cashRemaining >= 0 ? 'var(--pine)' : 'var(--terracotta)'};">
                          ${fmtMoney(ks.cashRemaining)} left
                        </div>
                        <div style="font-size:0.76rem;color:var(--text-secondary);">
                          Budget ${fmtMoney(ks.allowance)} · Spent ${fmtMoney(ks.totalSpent)}
                        </div>
                        <div style="font-size:0.74rem;color:var(--text-muted);">Saved plan ${fmtMoney(ks.savingsPlanned)} (${getPeriodLabel(ks.kb.periodType)})</div>
                      `
                      : `<span class="badge badge-neutral">🎒 Kid Budget · Not Set</span>`;
                  } else if (viewerIsParent) {
                    budgetCellHtml = `
                      <div style="font-weight:700;color:${m.netValue >= 0 ? 'var(--indigo)' : 'var(--terracotta)'};">
                        ${fmtSignedMoney(m.netValue)}
                      </div>
                      <div style="font-size:0.76rem;color:var(--text-secondary);">
                        In ${fmtMoney(m.incomeTotal)} · Logged ${fmtMoney(m.resourceTotal)}
                      </div>
                      <div style="font-size:0.74rem;color:var(--text-muted);">Parents Budget (${esc(fmtMonthLabel(appState.budgetMonth))})</div>
                    `;
                  } else {
                    budgetCellHtml = `<span class="badge badge-neutral">🔒 Parents Budget</span>`;
                  }
                  return `
                    <tr>
                      <td>
                        <div class="row" style="flex-wrap:nowrap;">
                          ${renderMemberAvatar(m.member, { size: 'sm' })}
                          <div>
                            <div style="font-weight:700;">${esc(m.member.name)}${currentMemberId() === m.member.id ? ' <span class="badge badge-pine" style="margin-left:4px;">You</span>' : ''}</div>
                            <div style="font-size:0.78rem;color:var(--text-secondary);">${esc(m.member.role)}</div>
                          </div>
                        </div>
                      </td>
                      <td class="tabular">
                        <strong>${m.obligationHours}h</strong>/wk
                        <div style="font-size:0.76rem;color:var(--text-muted);">${m.member.obligations.length} commitment${m.member.obligations.length === 1 ? '' : 's'}</div>
                      </td>
                      <td style="min-width:170px;">
                        <div class="row-between" style="font-size:0.78rem;margin-bottom:4px;">
                          <span style="color:var(--sage);font-weight:600;">Given ${m.emotionalGiven}</span>
                          <span style="color:var(--terracotta);font-weight:600;">Taken ${m.emotionalTaken}</span>
                        </div>
                        <div class="dual-bar">
                          <div class="dual-bar-left" style="width:${emoLeftPct}%;background:var(--sage);"></div>
                          <div class="dual-bar-right" style="width:${emoRightPct}%;background:var(--terracotta);"></div>
                        </div>
                        <div style="margin-top:4px;"><span class="badge ${m.emotionalBadge}">${esc(m.emotionalStatus)}</span></div>
                      </td>
                      <td style="min-width:170px;">
                        <div class="row-between" style="font-size:0.8rem;margin-bottom:4px;">
                          <strong class="tabular">${m.fulfillmentScore}%</strong>
                          <span style="color:var(--text-muted);font-size:0.76rem;">${m.fulfillmentSharePct}% of family share</span>
                        </div>
                        <div class="meter-track">
                          <div class="meter-fill pine" style="width:${m.fulfillmentScore}%;"></div>
                        </div>
                        <div style="font-size:0.75rem;color:var(--text-muted);margin-top:3px;">
                          Chores ${m.choresDone}/${m.choresTotal} · Duties ${m.respConsistency}% · Helped ${m.othersFulfilledCount}×
                        </div>
                      </td>
                      <td class="tabular" style="min-width:165px;">
                        ${budgetCellHtml}
                      </td>
                      <td class="tabular">
                        <span class="badge badge-ochre">★ ${m.availablePoints} pts</span>
                      </td>
                      <td>
                        <button class="btn btn-sm btn-secondary" data-open-member="${esc(m.member.id)}">Profile</button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <!-- Personal & Family Advice Resource -->
        ${renderAdviceResourceCard({ memberName: focused ? focused.member.name : (currentMember()?.name || null) })}
      </div>
    `;
  }

  /* =========================
     VIEW 2: Members & Deep Profile Workspace
     ========================= */

  function renderPartnerLinkCard(member) {
    if (!isParentGuardian(member) || !canEditMember(member.id)) return '';
    const eligible = getEligiblePartnersFor(member.id);
    const mutualPartner = getMutualPartnerFor(member.id);
    const selectedPartner = member.partnerSelectionId ? getMemberById(member.partnerSelectionId) : null;
    const incomingRequests = getIncomingPartnerRequestsFor(member.id);

    return `
      <section class="card partner-link-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">💞 Partner Connection</h3>
            <p class="card-subtitle">Available only for Adult · Parent / Guardian profiles. Mutual selection unlocks your private Knot &amp; Weave.</p>
          </div>
          ${mutualPartner
            ? `<span class="badge badge-rose">💞 Mutually Linked</span>`
            : selectedPartner
              ? `<span class="badge badge-ochre">⏳ Pending Mutual Selection</span>`
              : `<span class="badge badge-neutral">Not Linked</span>`
          }
        </div>

        ${mutualPartner ? `
          <div class="row-between" style="padding:12px 14px;border-radius:var(--radius-md);background:var(--rose-soft);border:1px solid #e7cfd5;margin-bottom:12px;">
            <div class="row" style="gap:10px;">
              ${renderMemberAvatar(mutualPartner, { size: 'sm' })}
              <div>
                <div style="font-weight:700;color:var(--rose);">Linked with ${esc(mutualPartner.name)}</div>
                <div style="font-size:0.8rem;color:var(--text-secondary);">Both partners have selected one another. Private Knot &amp; Weave is unlocked for you, ${esc(mutualPartner.name)}, and Admin.</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-rose" data-goto-view="partners">Open Knot &amp; Weave →</button>
          </div>
        ` : selectedPartner ? `
          <div style="padding:11px 14px;border-radius:var(--radius-md);background:var(--ochre-soft);border:1px solid #eed9ad;margin-bottom:12px;font-size:0.85rem;color:#7a510c;">
            You selected <strong>${esc(selectedPartner.name)}</strong> as your partner. Once ${esc(selectedPartner.name)} also selects you from their profile, your hidden Knot &amp; Weave will automatically unlock.
          </div>
        ` : ''}

        ${incomingRequests.length > 0 ? `
          <div class="item-list" style="margin-bottom:12px;">
            ${incomingRequests.map((req) => `
              <div class="item-row" style="background:var(--rose-soft);border-color:#e7cfd5;">
                <div class="row" style="gap:10px;">
                  ${renderMemberAvatar(req, { size: 'sm' })}
                  <div>
                    <div class="item-title" style="color:var(--rose);">${esc(req.name)} selected you as their partner</div>
                    <div class="item-meta">Select them back to mutually unlock your private Knot &amp; Weave.</div>
                  </div>
                </div>
                <button type="button" class="btn btn-sm btn-rose" data-accept-partner="${esc(member.id)}|${esc(req.id)}">💞 Confirm Partner</button>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="row" style="align-items:flex-end;">
          <div class="field" style="flex:1;min-width:210px;">
            <label for="partner-select-${esc(member.id)}">Selected Partner (Adult · Parent / Guardian)</label>
            <select id="partner-select-${esc(member.id)}" class="select-input">
              <option value="">None</option>
              ${eligible.map((p) => `<option value="${esc(p.id)}" ${member.partnerSelectionId === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.role)})</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn btn-primary" data-save-partner="${esc(member.id)}">Save Partner</button>
          ${member.partnerSelectionId ? `<button type="button" class="btn btn-ghost" data-clear-partner="${esc(member.id)}">Unlink</button>` : ''}
        </div>
        ${eligible.length === 0 ? `<p style="margin:8px 0 0;font-size:0.8rem;color:var(--text-muted);">No other Adult · Parent / Guardian profiles exist yet. Add or sign up another Parent / Guardian profile to link partners.</p>` : ''}
      </section>
    `;
  }

  /* =========================
     Profile Brain Dump & Personal Notepad Workspace
     ========================= */

  function renderBrainDumpItemCard(profileKey, item, canEdit) {
    const isTask = item.category === 'task';
    const isWantNeed = item.category === 'want_need';
    const isIdea = item.category === 'idea';
    const isThought = item.category === 'thought';
    const isMemberProfile = profileKey !== 'admin';
    const keyAttr = `${esc(profileKey)}|${esc(item.id)}`;

    const extraCardClass = [
      item.done ? 'is-done' : '',
      isIdea && item.pinned ? 'is-starred' : '',
      isThought && item.pinned ? 'is-pinned' : '',
    ].filter(Boolean).join(' ');

    return `
      <div class="bd-item-card ${extraCardClass}">
        <div class="bd-item-top">
          ${(isTask || isWantNeed) ? `
            <button type="button"
              class="bd-check-btn ${item.done ? 'checked' : ''}"
              ${canEdit ? `data-bd-toggle-done="${keyAttr}"` : 'disabled'}
              title="${item.done ? 'Mark as open' : 'Mark as done'}"
              aria-label="${item.done ? 'Mark as open' : 'Mark as done'}"
            >${item.done ? '✓' : ''}</button>
          ` : ''}
          <div class="bd-item-text">${esc(item.text)}</div>
        </div>
        <div class="bd-item-footer">
          <div class="bd-item-meta-tags">
            ${isWantNeed ? `
              ${canEdit ? `
                <button type="button" class="bd-micro-btn" data-bd-toggle-wn="${keyAttr}" title="Switch between Need and Want">
                  ${item.wantNeedType === 'want' ? '✨ Want' : '🌱 Need'}
                </button>
              ` : `<span class="badge ${item.wantNeedType === 'want' ? 'badge-rose' : 'badge-terracotta'}">${item.wantNeedType === 'want' ? 'Want' : 'Need'}</span>`}
            ` : ''}
            ${item.reason ? `<span class="bd-reason-tag">${esc(item.reason)}</span>` : ''}
          </div>
          ${canEdit ? `
            <div class="bd-item-actions">
              ${isTask ? `
                <select class="bd-prio-select" data-bd-prio="${keyAttr}" aria-label="Change task priority">
                  <option value="high" ${item.priority === 'high' ? 'selected' : ''}>🔴 High</option>
                  <option value="medium" ${item.priority === 'medium' ? 'selected' : ''}>🟠 Med</option>
                  <option value="low" ${item.priority === 'low' ? 'selected' : ''}>🟢 Low</option>
                </select>
                ${isMemberProfile ? `<button type="button" class="bd-micro-btn" data-bd-promote-chore="${keyAttr}" title="Add to Chores &amp; Work">→ Chore</button>` : ''}
              ` : ''}
              ${isWantNeed && isMemberProfile ? `
                <button type="button" class="bd-micro-btn" data-bd-promote-need="${keyAttr}" title="Add to Personal Needs">→ Needs</button>
              ` : ''}
              ${isIdea ? `
                <button type="button" class="bd-micro-btn ${item.pinned ? 'active-star' : ''}" data-bd-toggle-pin="${keyAttr}" title="${item.pinned ? 'Unstar idea' : 'Star favorite idea'}">${item.pinned ? '★' : '☆'}</button>
                ${isMemberProfile ? `<button type="button" class="bd-micro-btn" data-bd-promote-goal="${keyAttr}" title="Turn into a Goal">→ Goal</button>` : ''}
              ` : ''}
              ${isThought ? `
                <button type="button" class="bd-micro-btn ${item.pinned ? 'active-pin' : ''}" data-bd-toggle-pin="${keyAttr}" title="${item.pinned ? 'Unpin thought' : 'Pin thought'}">📌</button>
              ` : ''}
              ${!isThought ? `
                <button type="button" class="bd-micro-btn" data-bd-to-notepad="${keyAttr}" title="Copy to Personal Self-Notepad">📓</button>
              ` : ''}
              <button type="button" class="bd-micro-btn" data-bd-edit="${keyAttr}" title="Edit or move category">✎</button>
              <button type="button" class="bd-micro-btn danger" data-bd-del="${keyAttr}" title="Delete item">✕</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderProfileMindspaceWorkspace(profileKey, { embedded = false } = {}) {
    const owner = getMindspaceOwnerMeta(profileKey);
    const ms = getProfileMindspace(profileKey, true);
    const canEdit = canEditMindspace(profileKey);
    const canView = canViewMindspace(profileKey);
    const me = currentMember();

    if (!canView) {
      return `
        <div class="card mindspace-private-lock">
          <div style="font-size:2rem;">🔒</div>
          <h3 style="margin:0;font-family:var(--font-serif);">${esc(owner.name)}’s Brain Dump &amp; Notepad is Private</h3>
          <p style="margin:0;color:var(--text-secondary);max-width:460px;">
            ${esc(owner.name)} enabled Private Mode on their Brain Dump &amp; Personal Notepad so only they (and Household Admin) can view it.
          </p>
          ${me ? `<button type="button" class="btn btn-primary" data-open-my-mindspace="${esc(me.id)}" style="margin-top:6px;">Open My Brain Dump &amp; Notepad</button>` : ''}
        </div>
      `;
    }

    const allItems = ms.items || [];
    const tasksAll = allItems.filter((x) => x.category === 'task');
    const wantsAll = allItems.filter((x) => x.category === 'want_need');
    const ideasAll = allItems.filter((x) => x.category === 'idea');
    const thoughtsAll = allItems.filter((x) => x.category === 'thought');

    const openTasksCount = tasksAll.filter((x) => !x.done).length;
    const highTasksOpen = tasksAll.filter((x) => !x.done && x.priority === 'high').length;
    const openWantsCount = wantsAll.filter((x) => !x.done).length;
    const notepadItems = ms.notepad?.items || [];
    const notepadDoneCount = notepadItems.filter((x) => x.done).length;
    const notepadOpenCount = notepadItems.length - notepadDoneCount;
    const notepadPct = notepadItems.length > 0 ? Math.round((notepadDoneCount / notepadItems.length) * 100) : 0;

    // Filter Brain Dump items by search & hideDone
    const q = (appState.mindspaceSearch || '').trim().toLowerCase();
    const filterFn = (it) => {
      if (appState.mindspaceHideDone && it.done) return false;
      if (q && !it.text.toLowerCase().includes(q) && !(it.reason || '').toLowerCase().includes(q)) return false;
      return true;
    };

    const sortTasks = (arr) => [...arr].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      const ra = BRAIN_DUMP_PRIORITIES[a.priority]?.rank ?? 1;
      const rb = BRAIN_DUMP_PRIORITIES[b.priority]?.rank ?? 1;
      if (ra !== rb) return ra - rb;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    const sortPinnedFirst = (arr) => [...arr].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    const filteredTasks = sortTasks(tasksAll.filter(filterFn));
    const highTasks = filteredTasks.filter((t) => t.priority === 'high');
    const medTasks = filteredTasks.filter((t) => t.priority === 'medium');
    const lowTasks = filteredTasks.filter((t) => t.priority === 'low');

    const filteredWants = sortPinnedFirst(wantsAll.filter(filterFn));
    const filteredIdeas = sortPinnedFirst(ideasAll.filter(filterFn));
    const filteredThoughts = sortPinnedFirst(thoughtsAll.filter(filterFn));

    const completedDumpCount = allItems.filter((x) => x.done).length;
    const draftVal = appState.mindspaceDrafts[profileKey] ?? '';
    const liveChunks = splitBrainDumpIntoItems(draftVal);
    const liveCounts = { task: 0, want_need: 0, idea: 0, thought: 0 };
    for (const c of liveChunks) {
      const r = classifyBrainDumpItem(c);
      if (r) liveCounts[r.category] += 1;
    }
    const livePreviewHtml = liveChunks.length === 0
      ? 'Write freely — one per line or a full paragraph. We’ll sort everything automatically.'
      : `<strong>${liveChunks.length} thought${liveChunks.length === 1 ? '' : 's'} detected:</strong> ${[
          liveCounts.task ? `✅ ${liveCounts.task} task${liveCounts.task === 1 ? '' : 's'}` : '',
          liveCounts.want_need ? `💛 ${liveCounts.want_need} want/need${liveCounts.want_need === 1 ? '' : 's'}` : '',
          liveCounts.idea ? `💡 ${liveCounts.idea} idea${liveCounts.idea === 1 ? '' : 's'}` : '',
          liveCounts.thought ? `💭 ${liveCounts.thought} thought${liveCounts.thought === 1 ? '' : 's'}` : '',
        ].filter(Boolean).join(' · ')}`;

    const supportsSpeech = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    const isListeningHere = appState.bdDictatingKey === profileKey;

    const subtab = appState.mindspaceSubtab || 'all';
    const catFilter = appState.mindspaceCategoryFilter || 'all';
    const showBrainDump = subtab === 'all' || subtab === 'braindump';
    const showNotepad = subtab === 'all' || subtab === 'notepad';

    // Filter Personal Notepad items
    const npFilter = appState.notepadFilter || 'all';
    const visibleNotepadItems = [...notepadItems]
      .filter((it) => {
        if (npFilter === 'need') return it.kind === 'need' && !it.done;
        if (npFilter === 'want') return it.kind === 'want' && !it.done;
        if (npFilter === 'done') return it.done;
        return true;
      })
      .sort((a, b) => {
        if (a.done !== b.done) return a.done ? 1 : -1;
        const order = { Today: 0, 'This Week': 1, Someday: 2 };
        const oa = order[a.timeframe] ?? 1;
        const ob = order[b.timeframe] ?? 1;
        if (oa !== ob) return oa - ob;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });

    const freeformText = ms.notepad?.freeform || '';
    const freeformWords = freeformText.trim() ? freeformText.trim().split(/\s+/).length : 0;
    const saveState = appState.notepadSaveState[profileKey] || 'saved';
    const notepadUpdatedLabel = ms.notepad?.updatedAt ? `Updated ${fmtRelativeTime(ms.notepad.updatedAt)}` : 'Auto-saves as you type';

    const showTaskBucket = catFilter === 'all' || catFilter === 'task';
    const showOtherBuckets = catFilter === 'all' || catFilter === 'want_need' || catFilter === 'idea' || catFilter === 'thought';

    return `
      <div class="stack">
        ${!embedded && !canEdit && me ? `
          <div class="readonly-banner">
            <div>
              🔒 <strong>Read-Only View of ${esc(owner.name)}</strong> — You can view their public entries, and switch back to your own profile to dump thoughts or edit your notepad.
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-open-my-mindspace="${esc(me.id)}">Go to My Space</button>
          </div>
        ` : ''}

        <!-- Overview Header & Mode Switcher -->
        <section class="card mindspace-hero-card">
          <div class="row-between">
            <div class="row" style="gap:12px;">
              ${owner.isAdminProfile
                ? renderAdminAvatar({ size: 'md' })
                : (owner.member ? renderMemberAvatar(owner.member, { size: 'md' }) : '')
              }
              <div>
                <h3 class="card-title" style="font-size:1.15rem;">🧠 ${esc(owner.name)}’s Brain Dump &amp; Personal Notepad</h3>
                <p class="card-subtitle">Unload everything on your mind to auto-sort it, plus keep a dedicated personal notepad for what you need &amp; want to do for yourself.</p>
              </div>
            </div>
            <div class="row">
              ${canEdit && !owner.isAdminProfile ? `
                <button type="button" class="btn btn-sm ${ms.privateToOwner ? 'btn-primary' : 'btn-secondary'}" data-bd-toggle-privacy="${esc(profileKey)}" title="Toggle whether other family members can view this Brain Dump &amp; Notepad">
                  ${ms.privateToOwner ? '🔒 Private to Me' : '🔓 Family Read-Only'}
                </button>
              ` : ''}
              ${ms.dumpHistory.length > 0 ? `
                <button type="button" class="btn btn-sm btn-secondary" data-bd-history="${esc(profileKey)}">🕒 History (${ms.dumpHistory.length})</button>
              ` : ''}
            </div>
          </div>

          <div class="mindspace-kpi-row">
            <div class="mindspace-kpi-chip kpi-task">
              <span class="mindspace-kpi-label">✅ Open Tasks</span>
              <span class="mindspace-kpi-val tabular">${openTasksCount}${highTasksOpen > 0 ? ` <span style="font-size:0.74rem;color:var(--terracotta);font-weight:700;">(${highTasksOpen} high)</span>` : ''}</span>
            </div>
            <div class="mindspace-kpi-chip kpi-want">
              <span class="mindspace-kpi-label">💛 Wants &amp; Needs</span>
              <span class="mindspace-kpi-val tabular">${openWantsCount}</span>
            </div>
            <div class="mindspace-kpi-chip kpi-idea">
              <span class="mindspace-kpi-label">💡 Cool Ideas</span>
              <span class="mindspace-kpi-val tabular">${ideasAll.length}</span>
            </div>
            <div class="mindspace-kpi-chip kpi-thought">
              <span class="mindspace-kpi-label">💭 Thoughts</span>
              <span class="mindspace-kpi-val tabular">${thoughtsAll.length}</span>
            </div>
            <div class="mindspace-kpi-chip kpi-notepad">
              <span class="mindspace-kpi-label">📓 For Myself</span>
              <span class="mindspace-kpi-val tabular">${notepadOpenCount} open</span>
            </div>
          </div>

          <div class="mindspace-subtabs">
            <button type="button" class="bd-chip-btn ${subtab === 'all' ? 'active' : ''}" data-ms-subtab="all">✨ Everything (Brain Dump + Notepad)</button>
            <button type="button" class="bd-chip-btn ${subtab === 'braindump' ? 'active' : ''}" data-ms-subtab="braindump">🧠 Brain Dump Sorter (${allItems.length})</button>
            <button type="button" class="bd-chip-btn ${subtab === 'notepad' ? 'active' : ''}" data-ms-subtab="notepad">📓 Personal Self-Notepad (${notepadItems.length})</button>
          </div>
        </section>

        ${showBrainDump ? `
          <!-- Brain Dump Composer -->
          ${canEdit ? `
            <section class="card bd-composer-card">
              <div class="card-header" style="margin-bottom:10px;">
                <div>
                  <h3 class="card-title">🧠 Dump Everything On Your Mind</h3>
                  <p class="card-subtitle">Type or paste messy thoughts, errands, desires, and ideas — HearthScale automatically sorts them into prioritized tasks, personal wants/needs, cool ideas, and random thoughts.</p>
                </div>
                <div class="row">
                  ${supportsSpeech ? `
                    <button type="button" class="btn btn-sm btn-secondary bd-dictate-btn ${isListeningHere ? 'is-listening' : ''}" data-bd-dictate="${esc(profileKey)}">
                      ${isListeningHere ? '⏹ Stop Listening' : '🎤 Dictate'}
                    </button>
                  ` : ''}
                  <button type="button" class="btn btn-sm btn-secondary" data-bd-sample="${esc(profileKey)}">Try Example Dump</button>
                </div>
              </div>

              <textarea
                class="bd-textarea"
                data-bd-draft-key="${esc(profileKey)}"
                placeholder="Example:&#10;URGENT pay the electric bill before 5pm!&#10;Schedule dentist appointment this week&#10;I really need more quiet alone time to recharge&#10;I want to buy new running shoes&#10;What if we set up a backyard movie projector for family nights?&#10;Why do songs always get stuck in your head right at bedtime lol"
              >${esc(draftVal)}</textarea>

              <div class="bd-composer-footer">
                <div class="bd-live-hint" data-bd-live-preview="${esc(profileKey)}">${livePreviewHtml}</div>
                <div class="row">
                  ${draftVal.trim() ? `<button type="button" class="btn btn-sm btn-secondary" data-bd-clear-draft="${esc(profileKey)}">Clear Box</button>` : ''}
                  <button type="button" class="btn btn-primary" data-bd-sort="${esc(profileKey)}">✨ Sort My Brain Dump</button>
                </div>
              </div>

              <div class="bd-syntax-tips">
                <strong>Smart Sorter Tips:</strong> Separate thoughts by new lines or sentences. Use natural words like <em>"urgent"</em>, <em>"today"</em>, <em>"whenever"</em>, <em>"I need"</em>, <em>"I want"</em>, or <em>"what if"</em> — or force a category anytime with prefixes like <code>urgent:</code>, <code>task:</code>, <code>need:</code>, <code>want:</code>, <code>idea:</code>, or <code>thought:</code>.
              </div>
            </section>
          ` : ''}

          <!-- Filter & Search Controls for Sorted Brain Dump -->
          <section class="card" style="padding:14px 18px;">
            <div class="bd-toolbar">
              <div class="bd-filter-pills">
                <button type="button" class="bd-chip-btn ${catFilter === 'all' ? 'active' : ''}" data-bd-cat-filter="all">All (${allItems.length})</button>
                <button type="button" class="bd-chip-btn ${catFilter === 'task' ? 'active' : ''}" data-bd-cat-filter="task">✅ Tasks (${tasksAll.length})</button>
                <button type="button" class="bd-chip-btn ${catFilter === 'want_need' ? 'active' : ''}" data-bd-cat-filter="want_need">💛 Wants &amp; Needs (${wantsAll.length})</button>
                <button type="button" class="bd-chip-btn ${catFilter === 'idea' ? 'active' : ''}" data-bd-cat-filter="idea">💡 Cool Ideas (${ideasAll.length})</button>
                <button type="button" class="bd-chip-btn ${catFilter === 'thought' ? 'active' : ''}" data-bd-cat-filter="thought">💭 Random Thoughts (${thoughtsAll.length})</button>
              </div>
              <div class="row" style="gap:8px;">
                <input id="bd-search" class="text-input" style="width:190px;padding:6px 10px;font-size:0.84rem;" placeholder="Search thoughts…" value="${esc(appState.mindspaceSearch || '')}" />
                <label class="row" style="gap:5px;font-size:0.8rem;color:var(--text-secondary);cursor:pointer;">
                  <input type="checkbox" id="bd-hide-done" ${appState.mindspaceHideDone ? 'checked' : ''} />
                  <span>Hide done</span>
                </label>
                ${canEdit && completedDumpCount > 0 ? `
                  <button type="button" class="btn btn-sm btn-secondary" data-bd-clear-done="${esc(profileKey)}">Clear Done (${completedDumpCount})</button>
                ` : ''}
              </div>
            </div>
          </section>

          <!-- Bucket 1: Tasks Sorted by Priority -->
          ${showTaskBucket ? `
            <section class="card bd-bucket-card bucket-task">
              <div class="card-header" style="margin-bottom:0;">
                <div>
                  <h3 class="card-title">✅ Tasks — Sorted by Priority Level</h3>
                  <p class="card-subtitle">${openTasksCount} open · ${tasksAll.length - openTasksCount} completed · Change any task’s priority or send it straight to Chores &amp; Work</p>
                </div>
                ${canEdit ? `<button type="button" class="btn btn-sm btn-primary" data-bd-add-item="${esc(profileKey)}|task">+ Add Task</button>` : ''}
              </div>

              ${filteredTasks.length === 0
                ? `<div class="empty-state" style="padding:18px;">No tasks here yet. Dump your to-dos above and they’ll be ranked automatically into High, Medium, and Low priority!</div>`
                : `
                  <div class="bd-priority-groups">
                    <div class="bd-priority-col prio-high">
                      <div class="bd-priority-col-head">
                        <span style="color:var(--terracotta);">🔴 High Priority</span>
                        <span class="badge badge-terracotta tabular">${highTasks.length}</span>
                      </div>
                      ${highTasks.length === 0
                        ? `<div style="font-size:0.8rem;color:var(--text-muted);padding:8px 2px;">No urgent tasks right now.</div>`
                        : highTasks.map((t) => renderBrainDumpItemCard(profileKey, t, canEdit)).join('')
                      }
                    </div>

                    <div class="bd-priority-col prio-medium">
                      <div class="bd-priority-col-head">
                        <span style="color:#9a6714;">🟠 Medium Priority</span>
                        <span class="badge badge-ochre tabular">${medTasks.length}</span>
                      </div>
                      ${medTasks.length === 0
                        ? `<div style="font-size:0.8rem;color:var(--text-muted);padding:8px 2px;">No medium-priority tasks.</div>`
                        : medTasks.map((t) => renderBrainDumpItemCard(profileKey, t, canEdit)).join('')
                      }
                    </div>

                    <div class="bd-priority-col prio-low">
                      <div class="bd-priority-col-head">
                        <span style="color:var(--sage);">🟢 Low Priority</span>
                        <span class="badge badge-sage tabular">${lowTasks.length}</span>
                      </div>
                      ${lowTasks.length === 0
                        ? `<div style="font-size:0.8rem;color:var(--text-muted);padding:8px 2px;">No low-priority tasks.</div>`
                        : lowTasks.map((t) => renderBrainDumpItemCard(profileKey, t, canEdit)).join('')
                      }
                    </div>
                  </div>
                `
              }
            </section>
          ` : ''}

          <!-- Buckets 2, 3, 4: Personal Wants & Needs, Cool Ideas, Random Thoughts -->
          ${showOtherBuckets ? `
            <div class="bd-buckets-grid" style="${catFilter !== 'all' ? 'grid-template-columns:1fr;' : ''}">
              ${(catFilter === 'all' || catFilter === 'want_need') ? `
                <section class="card bd-bucket-card bucket-want-need">
                  <div class="card-header" style="margin-bottom:0;">
                    <div>
                      <h3 class="card-title">💛 Personal Wants &amp; Needs</h3>
                      <p class="card-subtitle">${filteredWants.length} item${filteredWants.length === 1 ? '' : 's'}</p>
                    </div>
                    ${canEdit ? `<button type="button" class="btn btn-sm btn-secondary" data-bd-add-item="${esc(profileKey)}|want_need">+ Add</button>` : ''}
                  </div>
                  ${filteredWants.length === 0
                    ? `<div class="empty-state" style="padding:18px;">No personal wants or needs sorted yet.</div>`
                    : `<div class="stack" style="gap:8px;">${filteredWants.map((it) => renderBrainDumpItemCard(profileKey, it, canEdit)).join('')}</div>`
                  }
                </section>
              ` : ''}

              ${(catFilter === 'all' || catFilter === 'idea') ? `
                <section class="card bd-bucket-card bucket-idea">
                  <div class="card-header" style="margin-bottom:0;">
                    <div>
                      <h3 class="card-title">💡 Cool Ideas</h3>
                      <p class="card-subtitle">${filteredIdeas.length} spark${filteredIdeas.length === 1 ? '' : 's'}</p>
                    </div>
                    ${canEdit ? `<button type="button" class="btn btn-sm btn-secondary" data-bd-add-item="${esc(profileKey)}|idea">+ Add</button>` : ''}
                  </div>
                  ${filteredIdeas.length === 0
                    ? `<div class="empty-state" style="padding:18px;">No cool ideas captured yet. Try starting a thought with "What if…" or "Idea:".</div>`
                    : `<div class="stack" style="gap:8px;">${filteredIdeas.map((it) => renderBrainDumpItemCard(profileKey, it, canEdit)).join('')}</div>`
                  }
                </section>
              ` : ''}

              ${(catFilter === 'all' || catFilter === 'thought') ? `
                <section class="card bd-bucket-card bucket-thought">
                  <div class="card-header" style="margin-bottom:0;">
                    <div>
                      <h3 class="card-title">💭 Random Thoughts</h3>
                      <p class="card-subtitle">${filteredThoughts.length} thought${filteredThoughts.length === 1 ? '' : 's'}</p>
                    </div>
                    ${canEdit ? `<button type="button" class="btn btn-sm btn-secondary" data-bd-add-item="${esc(profileKey)}|thought">+ Add</button>` : ''}
                  </div>
                  ${filteredThoughts.length === 0
                    ? `<div class="empty-state" style="padding:18px;">No random thoughts yet — musings, jokes, and reflections land here.</div>`
                    : `<div class="stack" style="gap:8px;">${filteredThoughts.map((it) => renderBrainDumpItemCard(profileKey, it, canEdit)).join('')}</div>`
                  }
                </section>
              ` : ''}
            </div>
          ` : ''}
        ` : ''}

        ${showNotepad ? `
          <!-- Personal Self-Action Notepad Section -->
          <div class="notepad-section-grid">
            <!-- Left: Things I Need & Want to Do for Myself Checklist -->
            <section class="card notepad-list-card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">📓 Things ${esc(owner.name)} Needs &amp; Wants to Do for Themselves</h3>
                  <p class="card-subtitle">A dedicated personal checklist for self-care, personal errands, hobbies, and treats just for you.</p>
                </div>
                ${canEdit && notepadDoneCount > 0 ? `
                  <button type="button" class="btn btn-sm btn-secondary" data-np-clear-done="${esc(profileKey)}">Clear Done (${notepadDoneCount})</button>
                ` : ''}
              </div>

              ${canEdit ? `
                <form class="notepad-quick-form" data-np-quick-form="${esc(profileKey)}">
                  <input
                    type="text"
                    name="text"
                    class="text-input"
                    required
                    placeholder="Add something you need or want to do for yourself… (e.g., Book haircut, Read 20 mins, Solo coffee walk)"
                  />
                  <div class="notepad-quick-controls">
                    <select name="kind" class="select-input compact" style="width:auto;">
                      <option value="need">🌱 Need to Do for Myself</option>
                      <option value="want">✨ Want to Do for Myself</option>
                    </select>
                    <select name="timeframe" class="select-input compact" style="width:auto;">
                      <option value="Today">Today</option>
                      <option value="This Week" selected>This Week</option>
                      <option value="Someday">Someday</option>
                    </select>
                    <button type="submit" class="btn btn-sm btn-primary" style="margin-left:auto;">+ Add to My List</button>
                  </div>
                </form>
              ` : ''}

              ${notepadItems.length > 0 ? `
                <div class="notepad-progress-box">
                  <div class="row-between" style="font-size:0.79rem;color:var(--text-secondary);margin-bottom:5px;">
                    <span>Self-care &amp; personal follow-through</span>
                    <strong class="tabular">${notepadDoneCount} / ${notepadItems.length} done (${notepadPct}%)</strong>
                  </div>
                  <div class="meter-track"><div class="meter-fill pine" style="width:${notepadPct}%;"></div></div>
                </div>
              ` : ''}

              <div class="bd-filter-pills" style="margin-bottom:12px;">
                <button type="button" class="bd-chip-btn ${npFilter === 'all' ? 'active' : ''}" data-np-filter="all">All (${notepadItems.length})</button>
                <button type="button" class="bd-chip-btn ${npFilter === 'need' ? 'active' : ''}" data-np-filter="need">🌱 Needs for Me (${notepadItems.filter((x) => x.kind === 'need' && !x.done).length})</button>
                <button type="button" class="bd-chip-btn ${npFilter === 'want' ? 'active' : ''}" data-np-filter="want">✨ Wants for Me (${notepadItems.filter((x) => x.kind === 'want' && !x.done).length})</button>
                <button type="button" class="bd-chip-btn ${npFilter === 'done' ? 'active' : ''}" data-np-filter="done">✓ Done (${notepadDoneCount})</button>
              </div>

              ${visibleNotepadItems.length === 0
                ? `<div class="empty-state" style="padding:20px;">${notepadItems.length === 0 ? 'Nothing listed yet — add the things you need or want to do just for yourself above!' : 'No items match this filter.'}</div>`
                : `<div class="stack" style="gap:8px;">
                    ${visibleNotepadItems.map((it) => {
                      const npKey = `${esc(profileKey)}|${esc(it.id)}`;
                      return `
                        <div class="bd-item-card ${it.done ? 'is-done' : ''}">
                          <div class="bd-item-top">
                            <button type="button"
                              class="bd-check-btn ${it.done ? 'checked' : ''}"
                              ${canEdit ? `data-np-toggle-done="${npKey}"` : 'disabled'}
                              aria-label="${it.done ? 'Mark incomplete' : 'Mark complete'}"
                            >${it.done ? '✓' : ''}</button>
                            <div class="bd-item-text">${esc(it.text)}</div>
                          </div>
                          <div class="bd-item-footer">
                            <div class="bd-item-meta-tags">
                              <span class="badge ${it.kind === 'want' ? 'badge-rose' : 'badge-indigo'}">${it.kind === 'want' ? '✨ Want for Me' : '🌱 Need for Me'}</span>
                              <span class="badge badge-neutral">${esc(it.timeframe)}</span>
                            </div>
                            ${canEdit ? `
                              <div class="bd-item-actions">
                                <button type="button" class="bd-micro-btn" data-np-toggle-kind="${npKey}" title="Switch Need / Want">⇄</button>
                                <button type="button" class="bd-micro-btn" data-np-edit="${npKey}" title="Edit item">✎</button>
                                <button type="button" class="bd-micro-btn danger" data-np-del="${npKey}" title="Delete item">✕</button>
                              </div>
                            ` : ''}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>`
              }
            </section>

            <!-- Right: Freeform Lined Personal Notepad -->
            <section class="card notepad-paper-card">
              <div class="card-header" style="margin-bottom:10px;">
                <div>
                  <h3 class="card-title">📝 Personal Scratchpad</h3>
                  <p class="card-subtitle">Freeform ruled notepad for lists, reminders, self-care notes, or journaling</p>
                </div>
                <span class="notepad-save-pill ${saveState === 'saving' ? 'is-saving' : ''}" data-np-save-pill="${esc(profileKey)}">
                  ${saveState === 'saving' ? '⏳ Saving…' : '✓ Saved'}
                </span>
              </div>

              ${canEdit ? `
                <div class="row" style="gap:6px;margin-bottom:10px;">
                  <button type="button" class="btn btn-sm btn-secondary" data-np-insert-bullet="${esc(profileKey)}">+ Bullet</button>
                  <button type="button" class="btn btn-sm btn-secondary" data-np-insert-date="${esc(profileKey)}">+ Date</button>
                  <button type="button" class="btn btn-sm btn-secondary" data-np-sort-scratchpad="${esc(profileKey)}" title="Run the Brain Dump auto-sorter on your scratchpad notes">✨ Sort Notes via Brain Dump</button>
                </div>
              ` : ''}

              <div class="notepad-lined-wrap">
                <textarea
                  class="notepad-lined-textarea"
                  data-np-freeform-key="${esc(profileKey)}"
                  ${canEdit ? '' : 'readonly'}
                  placeholder="Jot down anything you need or want to do for yourself…&#10;• Things to buy for myself&#10;• Personal goals or habits&#10;• Self-care reminders &amp; reflections"
                >${esc(freeformText)}</textarea>
              </div>

              <div class="notepad-paper-footer">
                <span data-np-word-count="${esc(profileKey)}">${freeformWords} word${freeformWords === 1 ? '' : 's'}</span>
                <span>${esc(notepadUpdatedLabel)}</span>
              </div>
            </section>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderBrainDumpView() {
    const activeKey = getActiveMindspaceProfileKey();
    const members = appState.data?.members || [];
    const showAdminPill = isAdmin();

    const pills = [];
    if (showAdminPill) {
      const ams = getProfileMindspace('admin', false);
      pills.push({
        key: 'admin',
        name: getAdminName(),
        sub: `Admin · ${ams.items.length} sorted · ${ams.notepad.items.length} notepad`,
        isAdminProfile: true,
        member: null,
        isYou: isAdmin(),
      });
    }
    for (const m of members) {
      const mms = getProfileMindspace(m.id, false);
      const isMe = currentMemberId() === m.id;
      const locked = !canViewMindspace(m.id);
      pills.push({
        key: m.id,
        name: m.name,
        sub: locked ? '🔒 Private' : `${mms.items.length} sorted · ${mms.notepad.items.length} notepad`,
        isAdminProfile: false,
        member: m,
        isYou: isMe,
      });
    }

    if (!activeKey) {
      return `
        <div class="card empty-state">
          <h3>No profile available yet</h3>
          <p>Add a family member or sign in as Admin to use the Brain Dump &amp; Personal Notepad.</p>
        </div>
      `;
    }

    return `
      <div class="stack">
        <div class="mindspace-profile-strip" role="tablist" aria-label="Choose profile">
          ${pills.map((p) => `
            <button type="button" class="mindspace-profile-pill ${p.key === activeKey ? 'active' : ''}" data-ms-select-profile="${esc(p.key)}">
              ${p.isAdminProfile ? renderAdminAvatar({ size: 'sm' }) : renderMemberAvatar(p.member, { size: 'sm' })}
              <div class="mindspace-profile-pill-meta">
                <div class="mindspace-profile-pill-name">
                  ${esc(p.name)} ${p.isYou ? `<span class="badge badge-pine" style="margin-left:4px;font-size:0.68rem;">You</span>` : ''}
                </div>
                <div class="mindspace-profile-pill-sub">${esc(p.sub)}</div>
              </div>
            </button>
          `).join('')}
        </div>

        ${renderProfileMindspaceWorkspace(activeKey, { embedded: false })}
      </div>
    `;
  }

  function renderMembersView() {
    const summary = computeFamilySummary();
    if (summary.metrics.length === 0) {
      return `
        <div class="card empty-state">
          <h3>No family members yet</h3>
          <p>Add everyone in your household to define roles, obligations, responsibilities, needs, chores, goals, and scales.</p>
          ${isAdmin() ? `<button class="btn btn-primary" data-action="add-member">+ Add Family Member</button>` : ''}
        </div>
      `;
    }

    if (!appState.selectedMemberId || !getMemberById(appState.selectedMemberId)) {
      appState.selectedMemberId = currentMemberId() || summary.metrics[0].member.id;
    }
    const active = summary.metrics.find((m) => m.member.id === appState.selectedMemberId) || summary.metrics[0];
    const mem = active.member;
    const canEdit = canEditMember(mem.id);
    const me = currentMember();

    const memMindspace = getProfileMindspace(mem.id, false);
    const memMindCount = (memMindspace.items?.filter((x) => !x.done).length || 0) + (memMindspace.notepad?.items?.filter((x) => !x.done).length || 0);

    const tabs = [
      { id: 'profile', label: 'Role, Responsibilities & Obligations' },
      { id: 'braindump', label: `🧠 Brain Dump & Notepad${canViewMindspace(mem.id) && memMindCount > 0 ? ` (${memMindCount})` : ''}` },
      { id: 'needs', label: `Needs & Fulfilling Others (${mem.needs.length})` },
      { id: 'chores', label: `Chores & Work (${active.choresDone}/${active.choresTotal})` },
      { id: 'goals', label: `Goals, Achievements & Rewards` },
      { id: 'scales', label: 'Personal Scales & Value' },
    ];

    let tabBody = '';

    if (appState.memberTab === 'profile') {
      const partnerLinkHtml = renderPartnerLinkCard(mem);
      tabBody = `
        <div class="stack">
          <div class="grid grid-2">
            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Ongoing Responsibilities</h3>
                  <p class="card-subtitle">Core household duties owned by ${esc(mem.name)} (Avg consistency: ${active.respConsistency}%)</p>
                </div>
                ${canEdit ? `<button class="btn btn-sm btn-primary" data-add-resp="${esc(mem.id)}">+ Add</button>` : ''}
              </div>
              ${mem.responsibilities.length === 0
                ? `<div class="empty-state">No responsibilities defined yet.</div>`
                : `<div class="item-list">
                    ${mem.responsibilities.map((r) => `
                      <div class="item-row">
                        <div style="flex:1;">
                          <div class="row" style="gap:6px;">
                            <span class="item-title">${esc(r.title)}</span>
                            <span class="badge badge-pine">${esc(r.frequency)}</span>
                            <span class="badge badge-neutral">Weight ${r.weight}/5</span>
                          </div>
                          ${r.notes ? `<div class="item-meta">${esc(r.notes)}</div>` : ''}
                          <div class="row" style="margin-top:8px;">
                            <span style="font-size:0.78rem;color:var(--text-secondary);">Consistency:</span>
                            ${canEdit
                              ? `<input type="range" min="0" max="100" step="5" value="${r.consistency}" data-resp-slider="${esc(mem.id)}|${esc(r.id)}" style="width:130px;accent-color:var(--pine);" />`
                              : `<div class="meter-track" style="width:130px;"><div class="meter-fill pine" style="width:${r.consistency}%;"></div></div>`
                            }
                            <strong class="tabular" style="font-size:0.82rem;">${r.consistency}%</strong>
                          </div>
                        </div>
                        ${canEdit ? `<button class="icon-btn" title="Remove responsibility" data-del-resp="${esc(mem.id)}|${esc(r.id)}">✕</button>` : ''}
                      </div>
                    `).join('')}
                  </div>`
              }
            </div>

            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Fixed Obligations</h3>
                  <p class="card-subtitle">Work, school, care & external commitments (${active.obligationHours} hrs/week)</p>
                </div>
                ${canEdit ? `<button class="btn btn-sm btn-primary" data-add-ob="${esc(mem.id)}">+ Add</button>` : ''}
              </div>
              ${mem.obligations.length === 0
                ? `<div class="empty-state">No obligations listed yet.</div>`
                : `<div class="item-list">
                    ${mem.obligations.map((o) => `
                      <div class="item-row">
                        <div>
                          <div class="row" style="gap:6px;">
                            <span class="item-title">${esc(o.title)}</span>
                            <span class="badge badge-indigo">${esc(o.category)}</span>
                            <span class="badge badge-neutral tabular">${o.hoursPerWeek} hrs/wk</span>
                          </div>
                          ${o.notes ? `<div class="item-meta">${esc(o.notes)}</div>` : ''}
                        </div>
                        ${canEdit ? `<button class="icon-btn" title="Remove obligation" data-del-ob="${esc(mem.id)}|${esc(o.id)}">✕</button>` : ''}
                      </div>
                    `).join('')}
                  </div>`
              }
            </div>
          </div>
          ${partnerLinkHtml}
        </div>
      `;
    } else if (appState.memberTab === 'braindump') {
      tabBody = renderProfileMindspaceWorkspace(mem.id, { embedded: true });
    } else if (appState.memberTab === 'needs') {
      const fulfilledByMem = appState.data.needFulfillments.filter((nf) => nf.helperId === mem.id);
      tabBody = `
        <div class="grid grid-2">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${esc(mem.name)}’s Personal Needs</h3>
                <p class="card-subtitle">${active.needsMet} Met · ${active.needsPartial} Partially Met · ${active.needsUnmet} Unmet</p>
              </div>
              ${canEdit ? `<button class="btn btn-sm btn-primary" data-add-need-for="${esc(mem.id)}">+ Add Need</button>` : ''}
            </div>
            ${mem.needs.length === 0
              ? `<div class="empty-state">No needs listed yet.</div>`
              : `<div class="item-list">
                  ${mem.needs.map((n) => `
                    <div class="item-row">
                      <div style="flex:1;">
                        <div class="row" style="gap:6px;">
                          <span class="item-title">${esc(n.title)}</span>
                          <span class="badge badge-neutral">${esc(n.category)}</span>
                          <span class="badge ${n.priority === 'High' ? 'badge-terracotta' : 'badge-ochre'}">${esc(n.priority)}</span>
                        </div>
                        ${n.notes ? `<div class="item-meta">${esc(n.notes)}</div>` : ''}
                        <div class="row" style="margin-top:8px;">
                          ${canEdit
                            ? `<select class="select-input compact" style="width:auto;" data-need-status="${esc(mem.id)}|${esc(n.id)}">
                                ${['Unmet', 'Partially Met', 'Met'].map((st) => `<option value="${st}" ${n.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                              </select>`
                            : `<span class="badge ${n.status === 'Met' ? 'badge-sage' : n.status === 'Partially Met' ? 'badge-ochre' : 'badge-terracotta'}">${esc(n.status)}</span>`
                          }
                          ${(isAdmin() || currentMemberId() !== mem.id)
                            ? `<button class="btn btn-sm btn-secondary" data-fulfill-specific="${esc(mem.id)}|${esc(n.id)}">${isAdmin() ? 'Log Someone Fulfilling This' : 'Log That I Fulfilled This'}</button>`
                            : ''
                          }
                        </div>
                      </div>
                      ${canEdit ? `<button class="icon-btn" title="Delete need" data-del-need="${esc(mem.id)}|${esc(n.id)}">✕</button>` : ''}
                    </div>
                  `).join('')}
                </div>`
            }
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Fulfilling Other Members’ Needs</h3>
                <p class="card-subtitle">Ways ${esc(mem.name)} has shown up for others (${fulfilledByMem.length} recorded)</p>
              </div>
              ${canEdit ? `<button class="btn btn-sm btn-primary" data-log-fulfill-as="${esc(mem.id)}">+ Record Care</button>` : ''}
            </div>
            ${fulfilledByMem.length === 0
              ? `<div class="empty-state">No acts of fulfilling others’ needs recorded yet.</div>`
              : `<div class="item-list">
                  ${fulfilledByMem.map((nf) => `
                    <div class="item-row">
                      <div>
                        <div class="row" style="gap:6px;">
                          <span class="item-title">Helped ${esc(getMemberName(nf.recipientId))}</span>
                          <span class="badge badge-sage">${esc(nf.category)}</span>
                          <span class="badge badge-neutral">Impact ${nf.impact}/5</span>
                        </div>
                        <div class="item-meta">${esc(nf.description)} · ${esc(nf.date)}</div>
                      </div>
                      ${canDeleteFulfillment(nf) ? `<button class="icon-btn" title="Delete entry" data-del-fulfill="${esc(nf.id)}">✕</button>` : ''}
                    </div>
                  `).join('')}
                </div>`
            }
          </div>
        </div>
      `;
    } else if (appState.memberTab === 'chores') {
      const memChores = appState.data.chores.filter((c) => c.assignedTo === mem.id);
      tabBody = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Chores &amp; Work Assigned to ${esc(mem.name)}</h3>
              <p class="card-subtitle">${active.choresDone} of ${active.choresTotal} completed (${active.choreRate}% weighted effort)</p>
            </div>
            ${canEdit ? `<button class="btn btn-sm btn-primary" data-add-chore-for="${esc(mem.id)}">${isAdmin() ? '+ Assign Work' : '+ Add My Task'}</button>` : ''}
          </div>
          ${memChores.length === 0
            ? `<div class="empty-state">No chores assigned yet.</div>`
            : `<div class="item-list">${memChores.map(renderChoreRow).join('')}</div>`
          }
        </div>
      `;
    } else if (appState.memberTab === 'goals') {
      const memGoals = appState.data.goals.filter((g) => g.memberId === mem.id);
      const memRedemptions = appState.data.redemptions.filter((r) => r.memberId === mem.id);
      tabBody = `
        <div class="grid grid-2">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Goals &amp; Achievements</h3>
                <p class="card-subtitle">${active.goalsDone} achievements unlocked · ${active.goalsTotal - active.goalsDone} active</p>
              </div>
              ${canEdit ? `<button class="btn btn-sm btn-primary" data-add-goal-for="${esc(mem.id)}">+ Add Goal</button>` : ''}
            </div>
            ${memGoals.length === 0
              ? `<div class="empty-state">No goals set yet.</div>`
              : `<div class="item-list">${memGoals.map(renderGoalRow).join('')}</div>`
            }
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Completion &amp; Rewards Wallet</h3>
                <p class="card-subtitle">Available: <strong>${active.availablePoints} pts</strong> (Earned ${active.lifetimePoints} · Spent ${active.pointsSpent})</p>
              </div>
              <button class="btn btn-sm btn-secondary" data-goto-view="rewards">Reward Shop →</button>
            </div>
            ${appState.data.rewards.length === 0
              ? `<div class="empty-state">No rewards in the catalog yet.</div>`
              : `<div class="item-list">
                  ${appState.data.rewards.map((rw) => {
                    const canAfford = active.availablePoints >= rw.costPoints;
                    return `
                      <div class="item-row">
                        <div>
                          <div class="item-title">${esc(rw.title)}</div>
                          <div class="item-meta">${esc(rw.description || rw.category)} · <strong>${rw.costPoints} pts</strong></div>
                        </div>
                        ${canEdit ? `
                          <button class="btn btn-sm ${canAfford ? 'btn-primary' : 'btn-secondary'}" ${canAfford ? '' : 'disabled'} data-redeem="${esc(mem.id)}|${esc(rw.id)}">
                            ${canAfford ? 'Redeem' : `Need ${rw.costPoints - active.availablePoints}`}
                          </button>
                        ` : `<span class="badge badge-neutral">★ ${rw.costPoints} pts</span>`}
                      </div>
                    `;
                  }).join('')}
                </div>`
            }
            ${memRedemptions.length > 0 ? `
              <h4 style="margin:16px 0 8px;font-size:0.86rem;color:var(--text-secondary);">Recent Redemptions</h4>
              <div class="item-list">
                ${memRedemptions.map((rd) => `
                  <div class="item-row">
                    <div>
                      <div class="item-title">${esc(rd.rewardTitle)}</div>
                      <div class="item-meta">-${rd.costPoints} pts · ${esc(rd.date)}</div>
                    </div>
                    <span class="badge ${rd.status === 'Fulfilled' ? 'badge-sage' : 'badge-ochre'}">${esc(rd.status)}</span>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
    } else if (appState.memberTab === 'scales') {
      const memFin = appState.data.financialItems.filter((f) => f.memberId === mem.id);
      tabBody = `
        <div class="stack">
          <div class="grid grid-3">
            <div class="card scale-card emotional">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Emotional Given / Taken</h3>
                  <p class="card-subtitle">${esc(active.emotionalStatus)}</p>
                </div>
                ${canEdit ? `<button class="btn btn-sm btn-secondary" data-log-emotional-as="${esc(mem.id)}">+ Log</button>` : ''}
              </div>
              <div class="scale-svg-wrap">
                ${renderBalanceScaleSvg({
                  leftLabel: 'Given',
                  leftDisplay: `${active.emotionalGiven} pts`,
                  rightLabel: 'Taken',
                  rightDisplay: `${active.emotionalTaken} pts`,
                  leftValue: active.emotionalGiven,
                  rightValue: active.emotionalTaken,
                  leftColor: '#4a8b71',
                  rightColor: '#c46247',
                })}
              </div>
            </div>

            <div class="card scale-card fulfillment">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Family Fulfillment</h3>
                  <p class="card-subtitle">${active.fulfillmentSharePct}% share of family output</p>
                </div>
              </div>
              <div class="scale-svg-wrap">
                ${renderBalanceScaleSvg({
                  leftLabel: 'Fulfillment',
                  leftDisplay: `${active.fulfillmentScore}%`,
                  rightLabel: 'Gap',
                  rightDisplay: `${active.hasFulfillmentData ? 100 - active.fulfillmentScore : 0}%`,
                  leftValue: active.fulfillmentScore,
                  rightValue: active.hasFulfillmentData ? 100 - active.fulfillmentScore : 0,
                  leftColor: '#2c6e63',
                  rightColor: '#d49a3a',
                })}
              </div>
            </div>

            <div class="card scale-card value">
              ${(() => {
                const memIsKid = isChildMember(mem);
                const viewerIsParent = isParentSession();
                if (memIsKid) {
                  const ks = computeKidBudgetSummary(mem.id);
                  return `
                    <div class="card-header">
                      <div>
                        <h3 class="card-title">Kid Budget Balance</h3>
                        <p class="card-subtitle">${ks.allowance > 0 ? `${fmtMoney(ks.cashRemaining)} left of ${fmtMoney(ks.allowance)}` : 'No budget amount set yet'}</p>
                      </div>
                      <button class="btn btn-sm btn-secondary" data-open-kid-budget="${esc(mem.id)}">Open →</button>
                    </div>
                    <div class="scale-svg-wrap">
                      ${renderBalanceScaleSvg({
                        leftLabel: 'Budget Given',
                        leftDisplay: fmtMoney(ks.allowance),
                        rightLabel: 'Spent',
                        rightDisplay: fmtMoney(ks.totalSpent),
                        leftValue: ks.allowance,
                        rightValue: ks.totalSpent,
                        leftColor: '#2c6e63',
                        rightColor: '#c68b2c',
                      })}
                    </div>
                  `;
                }
                if (!viewerIsParent) {
                  return `
                    <div class="card-header">
                      <div>
                        <h3 class="card-title">Parents Real-Life Budget</h3>
                        <p class="card-subtitle">Managed privately by Parents &amp; Admin</p>
                      </div>
                      <span class="badge badge-neutral">🔒 Private</span>
                    </div>
                    <div class="empty-state" style="margin-top:8px;">
                      Parents’ real-life budget details are visible to Parent / Guardian &amp; Admin profiles.
                    </div>
                  `;
                }
                return `
                  <div class="card-header">
                    <div>
                      <h3 class="card-title">Parent Budget Activity</h3>
                      <p class="card-subtitle">${esc(fmtMonthLabel(appState.budgetMonth))} · Net ${fmtSignedMoney(active.netValue)}</p>
                    </div>
                    <button class="btn btn-sm btn-secondary" data-open-parent-budget>Open →</button>
                  </div>
                  <div class="scale-svg-wrap">
                    ${renderBalanceScaleSvg({
                      leftLabel: 'Income Logged',
                      leftDisplay: fmtMoney(active.incomeTotal),
                      rightLabel: 'Expenses Logged',
                      rightDisplay: fmtMoney(active.resourceTotal),
                      leftValue: active.incomeTotal,
                      rightValue: active.resourceTotal,
                      leftColor: '#3b5b8a',
                      rightColor: '#c68b2c',
                    })}
                  </div>
                `;
              })()}
            </div>
          </div>

          ${(() => {
            const memIsKid = isChildMember(mem);
            const viewerIsParent = isParentSession();
            if (memIsKid) {
              const ks = computeKidBudgetSummary(mem.id);
              return `
                <div class="card">
                  <div class="card-header">
                    <div>
                      <h3 class="card-title">🎒 ${esc(mem.name)}’s Kid Budget Planner Summary</h3>
                      <p class="card-subtitle">
                        Budget Given by Parents: <strong>${fmtMoney(ks.allowance)}</strong> (${getPeriodLabel(ks.kb.periodType)}) · Spent ${fmtMoney(ks.totalSpent)} · Planned Savings ${fmtMoney(ks.savingsPlanned)}
                      </p>
                    </div>
                    <div class="row">
                      ${canManageKidBudgetAllowance() ? `<button class="btn btn-sm btn-secondary" data-kid-set-allowance="${esc(mem.id)}">✎ Set Amount</button>` : ''}
                      <button class="btn btn-sm btn-primary" data-open-kid-budget="${esc(mem.id)}">Open Kid Budget →</button>
                    </div>
                  </div>
                  <div class="grid grid-2">
                    ${ks.categoryRows.map((c) => `
                      <div style="padding:12px;border:1px solid var(--border-light);border-radius:var(--radius-md);background:#fcfbf8;">
                        <div class="row-between" style="margin-bottom:6px;">
                          <strong>${esc(c.icon)} ${esc(c.name)}</strong>
                          <span class="tabular" style="font-size:0.82rem;font-weight:700;color:${c.overBudget ? 'var(--terracotta)' : 'var(--pine)'};">
                            ${c.kind === 'savings' ? `${fmtMoney(c.pool)} pool` : `${fmtMoney(c.spent)} / ${fmtMoney(c.planned)}`}
                          </span>
                        </div>
                        <div class="meter-track">
                          <div class="meter-fill ${c.overBudget ? 'terracotta' : (c.kind === 'savings' ? 'ochre' : 'pine')}" style="width:${Math.min(100, c.pct)}%;"></div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `;
            }
            if (!viewerIsParent) return '';
            const mData = getParentMonthData(appState.budgetMonth, false);
            const myIncomes = mData ? mData.incomes.filter((i) => i.memberId === mem.id) : [];
            const myExpenses = mData ? mData.expenses.filter((e) => e.memberId === mem.id) : [];
            const catMap = Object.fromEntries((appState.data.budgetPlanner?.parent?.categories || []).map((c) => [c.id, c]));
            return `
              <div class="card">
                <div class="card-header">
                  <div>
                    <h3 class="card-title">💼 ${esc(mem.name)}’s Parents Budget Entries (${esc(fmtMonthLabel(appState.budgetMonth))})</h3>
                    <p class="card-subtitle">Income ${fmtMoney(active.incomeTotal)} · Logged Expenses ${fmtMoney(active.resourceTotal)}</p>
                  </div>
                  <button class="btn btn-sm btn-primary" data-open-parent-budget>Open Parents Budget →</button>
                </div>
                ${myIncomes.length === 0 && myExpenses.length === 0
                  ? `<div class="empty-state">No entries attributed directly to ${esc(mem.name)} for ${esc(fmtMonthLabel(appState.budgetMonth))}. Check Shared Household entries in the Parents Budget Planner.</div>`
                  : `<div class="item-list">
                      ${myIncomes.map((inc) => `
                        <div class="item-row">
                          <div>
                            <div class="row" style="gap:6px;">
                              <span class="badge badge-indigo">Income</span>
                              <span class="item-title">${esc(inc.title)}</span>
                            </div>
                            ${inc.notes ? `<div class="item-meta">${esc(inc.notes)}</div>` : ''}
                          </div>
                          <strong class="tabular" style="color:var(--indigo);">+${fmtMoney(inc.monthlyAmount ?? inc.amount)}</strong>
                        </div>
                      `).join('')}
                      ${myExpenses.map((exp) => {
                        const cat = catMap[exp.categoryId];
                        return `
                          <div class="item-row">
                            <div>
                              <div class="row" style="gap:6px;">
                                <span class="badge badge-ochre">Expense</span>
                                <span class="item-title">${esc(exp.title)}</span>
                                ${cat ? `<span class="badge badge-neutral">${esc(cat.icon)} ${esc(cat.name)}</span>` : ''}
                              </div>
                              ${exp.notes ? `<div class="item-meta">${esc(exp.notes)}</div>` : ''}
                            </div>
                            <strong class="tabular" style="color:var(--terracotta);">-${fmtMoney(exp.amount)}</strong>
                          </div>
                        `;
                      }).join('')}
                    </div>`
                }
              </div>
            `;
          })()}
          ${(() => {
            const partner = getMutualPartnerFor(mem.id);
            if (!partner) return '';
            const pairKey = getPairKey(mem.id, partner.id);
            if (!canAccessPairKey(pairKey)) return '';
            const pm = computePartnerSpaceMetrics(pairKey, mem, partner);
            const selfStats = pm.memberA;
            const liveStatus = getMemberLiveStatus(pairKey, mem.id);
            const liveHorn = typeof liveStatus.horniness === 'number' ? getHorninessInfo(liveStatus.horniness) : null;
            return `
              <div class="card partner-link-card">
                <div class="card-header">
                  <div>
                    <h3 class="card-title">💞 Partner Intimacy Contribution — Trust, Happiness &amp; Love</h3>
                    <p class="card-subtitle">Private view for ${esc(mem.name)}, ${esc(partner.name)} &amp; Admin · Attributes from Knot &amp; Weave</p>
                  </div>
                  <div class="row">
                    ${liveStatus.mood ? `<span class="badge badge-rose">${esc(liveStatus.moodEmoji)} ${esc(liveStatus.mood)}</span>` : ''}
                    ${liveHorn ? `<span class="badge badge-plum">${liveHorn.emoji} Horniness ${liveStatus.horniness}/10</span>` : ''}
                    <span class="badge badge-rose">🔒 Private</span>
                    <button type="button" class="btn btn-sm btn-rose" data-goto-view="partners">Open Knot &amp; Weave →</button>
                  </div>
                </div>
                <div class="grid grid-4">
                  <div class="partner-meter-row">
                    <div class="partner-meter-label"><span>Trust</span><strong class="tabular">${selfStats.trust !== null ? `${selfStats.trust}%` : '—'}</strong></div>
                    <div class="meter-track"><div class="meter-fill indigo" style="width:${selfStats.trust || 0}%;"></div></div>
                  </div>
                  <div class="partner-meter-row">
                    <div class="partner-meter-label"><span>Happiness</span><strong class="tabular">${selfStats.happiness !== null ? `${selfStats.happiness}%` : '—'}</strong></div>
                    <div class="meter-track"><div class="meter-fill ochre" style="width:${selfStats.happiness || 0}%;"></div></div>
                  </div>
                  <div class="partner-meter-row">
                    <div class="partner-meter-label"><span>Love</span><strong class="tabular">${selfStats.love !== null ? `${selfStats.love}%` : '—'}</strong></div>
                    <div class="meter-track"><div class="meter-fill rose" style="width:${selfStats.love || 0}%;"></div></div>
                  </div>
                  <div class="partner-meter-row">
                    <div class="partner-meter-label"><span>Intimate Vitality</span><strong class="tabular">${selfStats.intimacy !== null ? `${selfStats.intimacy}%` : '—'}</strong></div>
                    <div class="meter-track"><div class="meter-fill plum" style="width:${selfStats.intimacy || 0}%;"></div></div>
                  </div>
                </div>
              </div>
            `;
          })()}
        </div>
      `;
    }

    return `
      <div class="stack">
        <!-- Member Selector Cards -->
        <div class="grid grid-4">
          ${summary.metrics.map((m) => `
            <div class="card member-card ${m.member.id === mem.id ? 'selected' : ''}" data-select-member="${esc(m.member.id)}">
              <div class="row" style="flex-wrap:nowrap;">
                ${renderMemberAvatar(m.member)}
                <div style="min-width:0;flex:1;">
                  <div class="row" style="gap:6px;flex-wrap:nowrap;">
                    <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.member.name)}</div>
                    ${currentMemberId() === m.member.id ? `<span class="badge badge-pine">You</span>` : ''}
                  </div>
                  <div style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.member.role)}</div>
                  <div style="font-size:0.71rem;color:var(--text-muted);margin-top:2px;">${esc(getMemberCategoryBadge(m.member))}</div>
                </div>
              </div>
              <div class="member-mini-scales">
                <div>
                  <div class="mini-stat-label">Emotional</div>
                  <div class="mini-stat-value tabular">${m.emotionalGiven}/${m.emotionalTaken}</div>
                </div>
                <div>
                  <div class="mini-stat-label">Fulfill</div>
                  <div class="mini-stat-value tabular">${m.fulfillmentScore}%</div>
                </div>
                <div>
                  <div class="mini-stat-label">Budget</div>
                  ${isChildMember(m.member)
                    ? `<div class="mini-stat-value tabular" style="color:${m.netValue >= 0 ? 'var(--pine)' : 'var(--terracotta)'};">${fmtMoney(Math.max(0, m.netValue))}</div>`
                    : (isParentSession()
                      ? `<div class="mini-stat-value tabular" style="color:${m.netValue >= 0 ? 'var(--pine)' : 'var(--terracotta)'};">${fmtSignedMoney(m.netValue)}</div>`
                      : `<div class="mini-stat-value" style="color:var(--text-muted);">🔒</div>`
                    )
                  }
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        ${!canEdit && me ? `
          <div class="readonly-banner">
            <div>
              🔒 <strong>Read-Only View of ${esc(mem.name)}</strong> — You are signed in as <strong>${esc(me.name)}</strong> and can only update or add information on your own profile.
            </div>
            <button class="btn btn-sm btn-primary" data-open-member="${esc(me.id)}">Go to My Profile</button>
          </div>
        ` : ''}

        <!-- Selected Member Header -->
        <section class="card">
          <div class="row-between">
            <div class="row" style="gap:14px;">
              ${renderMemberAvatar(mem, {
                size: 'lg',
                editable: canEdit,
                editAttrs: `data-edit-avatar="${esc(mem.id)}"`,
                editTitle: `Change ${mem.name}’s main profile avatar`,
              })}
              <div>
                <div class="row" style="gap:8px;">
                  <h2 style="margin:0;font-family:var(--font-serif);font-size:1.35rem;">${esc(mem.name)}</h2>
                  <span class="badge badge-pine">${esc(mem.role)}</span>
                  <span class="badge ${mem.memberCategory === 'Child' ? 'badge-terracotta' : 'badge-neutral'}">${esc(getMemberCategoryBadge(mem))}</span>
                  <span class="badge badge-ochre tabular">★ ${active.availablePoints} reward pts</span>
                </div>
                <p style="margin:5px 0 0;color:var(--text-secondary);font-size:0.9rem;">${esc(mem.bio || 'No role description added yet.')}</p>
              </div>
            </div>
            <div class="row">
              ${canEdit ? `<button class="btn btn-sm btn-secondary" data-edit-avatar="${esc(mem.id)}">📷 Avatar</button>` : ''}
              ${canEdit ? `<button class="btn btn-sm btn-secondary" data-edit-member="${esc(mem.id)}">${isAdmin() ? 'Edit Member' : 'Edit My Profile'}</button>` : ''}
              ${isAdmin() ? `<button class="btn btn-sm btn-danger" data-delete-member="${esc(mem.id)}">Remove</button>` : ''}
            </div>
          </div>

          <div class="tabs" style="margin-top:18px;margin-bottom:0;">
            ${tabs.map((t) => `<button class="tab-btn ${appState.memberTab === t.id ? 'active' : ''}" data-member-tab="${t.id}">${esc(t.label)}</button>`).join('')}
          </div>
        </section>

        ${tabBody}

        <!-- Personal & Family Advice Resource -->
        ${renderAdviceResourceCard({ memberName: mem.name })}
      </div>
    `;
  }

  /* =========================
     VIEW 3: Chores & Work Board
     ========================= */

  function renderChoreRow(c) {
    const done = c.status === 'Completed';
    const allowToggle = canToggleChore(c);
    const allowDelete = canDeleteChore(c);
    return `
      <div class="item-row ${done ? 'completed' : ''}">
        <div class="row" style="align-items:flex-start;flex:1;flex-wrap:nowrap;">
          ${allowToggle
            ? `<button class="checkbox-btn ${done ? 'checked' : ''}" data-toggle-chore="${esc(c.id)}" aria-label="Toggle chore completion">${done ? '✓' : ''}</button>`
            : `<span class="checkbox-btn readonly ${done ? 'checked' : ''}" title="Only ${esc(getMemberName(c.assignedTo))} or Admin can update">${done ? '✓' : ''}</span>`
          }
          <div style="flex:1;min-width:0;">
            <div class="row" style="gap:6px;">
              <span class="item-title" style="${done ? 'text-decoration:line-through;' : ''}">${esc(c.title)}</span>
              <span class="badge ${done ? 'badge-sage' : c.status === 'In Progress' ? 'badge-indigo' : 'badge-ochre'}">${esc(c.status)}</span>
              <span class="badge badge-neutral">${esc(c.frequency)}</span>
              <span class="badge badge-pine">Effort ${c.effortWeight}/5</span>
              <span class="badge badge-ochre">★ +${c.rewardPoints} pts</span>
            </div>
            <div class="item-meta">
              Assigned to <strong>${esc(getMemberName(c.assignedTo))}</strong>
              · Given by ${esc(getMemberName(c.assignedBy))}
              · Due ${esc(c.dueDate)}
              ${c.notes ? ` · ${esc(c.notes)}` : ''}
            </div>
          </div>
        </div>
        ${allowDelete ? `<button class="icon-btn" title="Delete chore" data-del-chore="${esc(c.id)}">✕</button>` : ''}
      </div>
    `;
  }

  function formatBlueprintRoleLabels(text, roles) {
    let out = String(text || '');
    const mName = roles.mother?.name ? roles.mother.name.split(' ')[0] : 'Mother';
    const sName = roles.stepdad?.name ? roles.stepdad.name.split(' ')[0] : 'Stepdad';
    const dName = roles.daughter?.name ? roles.daughter.name.split(' ')[0] : 'Daughter';
    if (roles.mother?.name) out = out.replace(/\bMother\b/g, mName).replace(/\bMom\b/g, mName);
    if (roles.stepdad?.name) out = out.replace(/\bStepdad\b/g, sName);
    if (roles.daughter?.name) out = out.replace(/\bDaughter\b/g, dName);
    return out;
  }

  function renderHouseholdBlueprintCard() {
    const roles = resolveBlueprintRoles(appState.data?.members);
    const mLabel = roles.mother ? `${roles.mother.name.split(' ')[0]} (Mother)` : 'Mother';
    const sLabel = roles.stepdad ? `${roles.stepdad.name.split(' ')[0]} (Stepdad)` : 'Stepdad';
    const dLabel = roles.daughter ? `${roles.daughter.name.split(' ')[0]} (Daughter, 11)` : 'Daughter (Age 11)';

    const activeWeek = [1, 2, 3].includes(Number(appState.data?.householdBlueprint?.activeRotationWeek))
      ? Number(appState.data.householdBlueprint.activeRotationWeek)
      : 1;
    const activeTab = appState.blueprintTab || 'rotation';
    const canSyncRotation = isAdmin() || isParentGuardian(currentMember());

    const bpTabs = [
      { id: 'rotation', label: '3-Week Rotation' },
      { id: 'daily', label: 'Daily & Weekend Reset' },
      { id: 'matrix', label: 'Full Chore & Obligation Matrix' },
      { id: 'principles', label: 'Principles & Rhythm' },
    ];

    let tabHtml = '';
    if (activeTab === 'rotation') {
      tabHtml = `
        <div class="table-wrap">
          <table class="data-table blueprint-table">
            <thead>
              <tr>
                <th>Task / Zone (Mon–Fri)</th>
                <th class="${activeWeek === 1 ? 'blueprint-active-col' : ''}">Week 1 ${activeWeek === 1 ? '<span class="badge badge-pine">Active</span>' : ''}</th>
                <th class="${activeWeek === 2 ? 'blueprint-active-col' : ''}">Week 2 ${activeWeek === 2 ? '<span class="badge badge-pine">Active</span>' : ''}</th>
                <th class="${activeWeek === 3 ? 'blueprint-active-col' : ''}">Week 3 ${activeWeek === 3 ? '<span class="badge badge-pine">Active</span>' : ''}</th>
              </tr>
            </thead>
            <tbody>
              ${HOUSEHOLD_BLUEPRINT.rotationSchedule.map((row) => `
                <tr>
                  <td>
                    <strong>${esc(row.task)}</strong>
                    ${row.subtitle ? `<div style="font-size:0.78rem;color:var(--text-secondary);">${esc(row.subtitle)}</div>` : ''}
                  </td>
                  <td class="${activeWeek === 1 ? 'blueprint-active-col' : ''}">${esc(formatBlueprintRoleLabels(row.week1, roles))}</td>
                  <td class="${activeWeek === 2 ? 'blueprint-active-col' : ''}">${esc(formatBlueprintRoleLabels(row.week2, roles))}</td>
                  <td class="${activeWeek === 3 ? 'blueprint-active-col' : ''}">${esc(formatBlueprintRoleLabels(row.week3, roles))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (activeTab === 'daily') {
      const renderRoleListCard = (label, badgeClass, items) => `
        <div class="blueprint-col-card">
          <div class="row-between" style="margin-bottom:8px;">
            <strong style="font-family:var(--font-serif);font-size:0.94rem;">${esc(label)}</strong>
            <span class="badge ${badgeClass}">${items.length} duties</span>
          </div>
          <ul class="blueprint-bullet-list">
            ${items.map((it) => `<li>${esc(formatBlueprintRoleLabels(it, roles))}</li>`).join('')}
          </ul>
        </div>
      `;
      tabHtml = `
        <div class="stack" style="gap:16px;">
          <div>
            <div class="blueprint-section-label">Daily Non-Negotiables (Every Day)</div>
            <div class="blueprint-columns-3">
              ${renderRoleListCard(mLabel, 'badge-pine', HOUSEHOLD_BLUEPRINT.dailyBaselines.mother)}
              ${renderRoleListCard(sLabel, 'badge-indigo', HOUSEHOLD_BLUEPRINT.dailyBaselines.stepdad)}
              ${renderRoleListCard(dLabel, 'badge-terracotta', HOUSEHOLD_BLUEPRINT.dailyBaselines.daughter)}
            </div>
          </div>
          <div>
            <div class="blueprint-section-label">Weekend Reset &amp; Deep Cleaning — Saturday Morning “Power Hour” (60–90 min)</div>
            <div class="blueprint-columns-3">
              ${renderRoleListCard(mLabel, 'badge-pine', HOUSEHOLD_BLUEPRINT.weekendReset.mother)}
              ${renderRoleListCard(sLabel, 'badge-indigo', HOUSEHOLD_BLUEPRINT.weekendReset.stepdad)}
              ${renderRoleListCard(dLabel, 'badge-terracotta', HOUSEHOLD_BLUEPRINT.weekendReset.daughter)}
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'matrix') {
      tabHtml = `
        <div class="table-wrap">
          <table class="data-table blueprint-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>${esc(mLabel)}</th>
                <th>${esc(sLabel)}</th>
                <th>${esc(dLabel)}</th>
              </tr>
            </thead>
            <tbody>
              ${HOUSEHOLD_BLUEPRINT.matrix.map((row) => `
                <tr>
                  <td><strong>${esc(row.category)}</strong></td>
                  <td><ul class="blueprint-bullet-list compact">${row.mother.map((it) => `<li>${esc(formatBlueprintRoleLabels(it, roles))}</li>`).join('')}</ul></td>
                  <td><ul class="blueprint-bullet-list compact">${row.stepdad.map((it) => `<li>${esc(formatBlueprintRoleLabels(it, roles))}</li>`).join('')}</ul></td>
                  <td><ul class="blueprint-bullet-list compact">${row.daughter.map((it) => `<li>${esc(formatBlueprintRoleLabels(it, roles))}</li>`).join('')}</ul></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      tabHtml = `
        <div class="stack" style="gap:16px;">
          <p class="card-subtitle" style="margin:0;">${esc(HOUSEHOLD_BLUEPRINT.principlesIntro)}</p>
          <div>
            <div class="blueprint-section-label">Blended Family Dynamics &amp; Core Principles</div>
            <div class="blueprint-callout-grid">
              ${HOUSEHOLD_BLUEPRINT.principles.map((p) => `
                <div class="blueprint-callout ${p.wide ? 'is-wide' : ''}">
                  <div class="blueprint-callout-title">${esc(formatBlueprintRoleLabels(p.title, roles))}</div>
                  <div class="blueprint-callout-body">${esc(formatBlueprintRoleLabels(p.body, roles))}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div>
            <div class="blueprint-section-label">How to Customize &amp; Keep It Running</div>
            <div class="blueprint-columns-3">
              ${HOUSEHOLD_BLUEPRINT.keepItRunning.map((tip) => `
                <div class="blueprint-callout">
                  <div class="blueprint-callout-title">${esc(tip.title)}</div>
                  <div class="blueprint-callout-body">${esc(tip.body)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    return `
      <section class="card blueprint-card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Household Blueprint &amp; 3-Week Rotation</h2>
            <p class="card-subtitle">Complete household system for Mother, Stepdad &amp; Daughter (Age 11) — daily baselines, 3-week Mon–Fri rotation, weekend Power Hour, and obligation matrix.</p>
          </div>
          <div class="row" style="gap:8px;">
            <div class="blueprint-week-pills" role="group" aria-label="Active rotation week">
              ${[1, 2, 3].map((wk) => `
                <button type="button" class="btn btn-sm ${activeWeek === wk ? 'btn-primary' : 'btn-secondary'}" data-blueprint-week="${wk}">
                  Week ${wk}
                </button>
              `).join('')}
            </div>
            ${canSyncRotation ? `<button type="button" class="btn btn-sm btn-secondary" data-blueprint-sync-week>↻ Sync Week ${activeWeek} Chores</button>` : ''}
            ${isAdmin() ? `<button type="button" class="btn btn-sm btn-ghost" data-blueprint-merge title="Add any missing blueprint duties, needs, goals, or rewards without removing existing items">+ Fill Missing Items</button>` : ''}
          </div>
        </div>

        <div class="blueprint-summary-strip">
          ${HOUSEHOLD_BLUEPRINT.summary.map((s) => `
            <div class="blueprint-summary-pill">
              <div class="kpi-label">${esc(s.label)}</div>
              <div class="blueprint-summary-val">${esc(s.value)}</div>
              <div class="blueprint-summary-sub">${esc(s.sub)}</div>
            </div>
          `).join('')}
        </div>

        <div class="tabs" style="margin-top:14px;">
          ${bpTabs.map((t) => `
            <button type="button" class="tab-btn ${activeTab === t.id ? 'active' : ''}" data-blueprint-tab="${t.id}">
              ${esc(t.label)}
            </button>
          `).join('')}
        </div>

        ${tabHtml}
      </section>
    `;
  }

  function renderChoresView() {
    let chores = [...appState.data.chores];
    if (appState.focusMemberId !== 'all') {
      chores = chores.filter((c) => c.assignedTo === appState.focusMemberId);
    }
    const filtered = appState.choresFilterStatus === 'all'
      ? chores
      : chores.filter((c) => c.status === appState.choresFilterStatus);

    const doneCount = chores.filter((c) => c.status === 'Completed').length;
    const openCount = chores.length - doneCount;
    const pct = chores.length > 0 ? Math.round((doneCount / chores.length) * 100) : 0;

    return `
      <div class="stack">
        <div class="grid grid-3">
          <div class="kpi-card">
            <div class="kpi-label">Chore Completion Rate</div>
            <div class="kpi-value tabular">${pct}%</div>
            <div class="kpi-sub">${doneCount} completed · ${openCount} open</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Reward Points Available</div>
            <div class="kpi-value tabular">★ ${chores.filter((c) => c.status !== 'Completed').reduce((s, c) => s + (c.rewardPoints || 0), 0)}</div>
            <div class="kpi-sub">Earned automatically when checked off</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Weighted Effort Completed</div>
            <div class="kpi-value tabular">${chores.filter((c) => c.status === 'Completed').reduce((s, c) => s + (c.effortWeight || 1), 0)} / ${chores.reduce((s, c) => s + (c.effortWeight || 1), 0)}</div>
            <div class="kpi-sub">Feeds directly into Family Fulfillment Scale</div>
          </div>
        </div>

        <section class="card">
          <div class="card-header">
            <div class="row">
              <h2 class="card-title">Household Chores &amp; Assigned Work</h2>
              <div class="row" style="gap:6px;">
                ${['all', 'Pending', 'In Progress', 'Completed'].map((st) => `
                  <button class="btn btn-sm ${appState.choresFilterStatus === st ? 'btn-primary' : 'btn-secondary'}" data-chore-filter="${st}">
                    ${st === 'all' ? 'All' : st}
                  </button>
                `).join('')}
              </div>
            </div>
            <button class="btn btn-primary" data-action="add-chore">${isAdmin() ? '+ Assign Chore' : '+ Add My Task'}</button>
          </div>
          ${filtered.length === 0
            ? `<div class="empty-state">${chores.length === 0 ? 'No chores assigned yet.' : 'No chores match this filter.'}</div>`
            : `<div class="item-list">${filtered.map(renderChoreRow).join('')}</div>`
          }
        </section>

        ${renderHouseholdBlueprintCard()}
      </div>
    `;
  }

  /* =========================
     VIEW 4: Needs & Emotional Care
     ========================= */

  function renderNeedsView() {
    const members = appState.focusMemberId === 'all'
      ? appState.data.members
      : appState.data.members.filter((m) => m.id === appState.focusMemberId);

    const fulfillments = appState.focusMemberId === 'all'
      ? appState.data.needFulfillments
      : appState.data.needFulfillments.filter((nf) => nf.helperId === appState.focusMemberId || nf.recipientId === appState.focusMemberId);

    const emoLogs = appState.focusMemberId === 'all'
      ? appState.data.emotionalLogs
      : appState.data.emotionalLogs.filter((e) => e.giverId === appState.focusMemberId || e.receiverId === appState.focusMemberId);

    return `
      <div class="stack">
        <!-- Needs Matrix -->
        <section class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Every Member’s Needs &amp; Current Status</h2>
              <p class="card-subtitle">Make unspoken needs visible so the whole family can step up and fulfill them.</p>
            </div>
            <div class="row">
              <button class="btn btn-secondary" data-action="log-fulfill">🤝 Fulfill a Need</button>
              <button class="btn btn-primary" data-action="add-need">${isAdmin() ? '+ Add Need' : '+ Add My Need'}</button>
            </div>
          </div>

          ${members.length === 0
            ? `<div class="empty-state">Add family members first.</div>`
            : `<div class="grid grid-2">
                ${members.map((m) => `
                  <div style="border:1px solid var(--border-light);border-radius:var(--radius-md);padding:14px;background:#fcfbf8;">
                    <div class="row-between" style="margin-bottom:10px;">
                      <div class="row">
                        ${renderMemberAvatar(m, { size: 'sm' })}
                        <div>
                          <strong>${esc(m.name)}${currentMemberId() === m.id ? ' <span class="badge badge-pine" style="margin-left:4px;">You</span>' : ''}</strong>
                          <div style="font-size:0.76rem;color:var(--text-secondary);">${esc(m.role)}</div>
                        </div>
                      </div>
                      ${canEditMember(m.id) ? `<button class="btn btn-sm btn-ghost" data-add-need-for="${esc(m.id)}">+ Need</button>` : ''}
                    </div>
                    ${m.needs.length === 0
                      ? `<div style="font-size:0.84rem;color:var(--text-muted);">No needs listed.</div>`
                      : `<div class="item-list">
                          ${m.needs.map((n) => `
                            <div class="item-row" style="background:#ffffff;">
                              <div style="flex:1;">
                                <div class="row" style="gap:6px;">
                                  <span class="item-title" style="font-size:0.9rem;">${esc(n.title)}</span>
                                  <span class="badge ${n.status === 'Met' ? 'badge-sage' : n.status === 'Partially Met' ? 'badge-ochre' : 'badge-terracotta'}">${esc(n.status)}</span>
                                </div>
                                <div class="item-meta">${esc(n.category)} · ${esc(n.priority)} Priority${n.notes ? ` · ${esc(n.notes)}` : ''}</div>
                              </div>
                              ${(isAdmin() || currentMemberId() !== m.id)
                                ? `<button class="btn btn-sm btn-secondary" data-fulfill-specific="${esc(m.id)}|${esc(n.id)}">Fulfill</button>`
                                : ''
                              }
                            </div>
                          `).join('')}
                        </div>`
                    }
                  </div>
                `).join('')}
              </div>`
          }
        </section>

        <!-- Mutual Fulfillment & Emotional Ledger -->
        <div class="grid grid-2">
          <section class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Fulfillment of Others’ Needs Log</h2>
                <p class="card-subtitle">Concrete acts of care that directly raise the Family Fulfillment Scale.</p>
              </div>
              <button class="btn btn-sm btn-primary" data-action="log-fulfill">+ Log Care</button>
            </div>
            ${fulfillments.length === 0
              ? `<div class="empty-state">No need fulfillments logged yet.</div>`
              : `<div class="item-list">
                  ${fulfillments.map((nf) => `
                    <div class="item-row">
                      <div>
                        <div class="row" style="gap:6px;">
                          <span class="item-title">${esc(getMemberName(nf.helperId))} → ${esc(getMemberName(nf.recipientId))}</span>
                          <span class="badge badge-pine">${esc(nf.category)}</span>
                          <span class="badge badge-neutral">Impact ${nf.impact}/5</span>
                        </div>
                        <div class="item-meta">${esc(nf.description)} · ${esc(nf.date)}</div>
                      </div>
                      ${canDeleteFulfillment(nf) ? `<button class="icon-btn" data-del-fulfill="${esc(nf.id)}" title="Delete">✕</button>` : ''}
                    </div>
                  `).join('')}
                </div>`
            }
          </section>

          <section class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Emotional Given / Taken Ledger</h2>
                <p class="card-subtitle">Tracks who is pouring emotional energy out and who is receiving care.</p>
              </div>
              <button class="btn btn-sm btn-primary" data-action="log-emotional">+ Log Exchange</button>
            </div>
            ${emoLogs.length === 0
              ? `<div class="empty-state">No emotional exchanges logged yet.</div>`
              : `<div class="item-list">
                  ${emoLogs.map((el) => `
                    <div class="item-row">
                      <div>
                        <div class="row" style="gap:6px;">
                          <span class="item-title">${esc(getMemberName(el.giverId))} gave to ${esc(getMemberName(el.receiverId))}</span>
                          <span class="badge badge-sage">${esc(el.category)}</span>
                          <span class="badge badge-terracotta">Weight ${el.weight}/5</span>
                        </div>
                        <div class="item-meta">${esc(el.note)} · ${esc(el.date)}</div>
                      </div>
                      ${canDeleteEmotionalLog(el) ? `<button class="icon-btn" data-del-emo="${esc(el.id)}" title="Delete">✕</button>` : ''}
                    </div>
                  `).join('')}
                </div>`
            }
          </section>
        </div>
      </div>
    `;
  }

  /* =========================
     VIEW 5: Goals, Achievements & Rewards
     ========================= */

  function renderGoalRow(g) {
    const done = g.status === 'Completed';
    const allowEdit = canEditMember(g.memberId);
    return `
      <div class="item-row ${done ? 'completed' : ''}">
        <div style="flex:1;">
          <div class="row" style="gap:6px;">
            <span class="item-title">${done ? '🏆 ' : '🎯 '}${esc(g.title)}</span>
            <span class="badge ${done ? 'badge-sage' : 'badge-indigo'}">${esc(g.status)}</span>
            <span class="badge badge-neutral">${esc(g.category)}</span>
            <span class="badge badge-ochre">★ ${g.rewardPoints} pts</span>
          </div>
          <div class="item-meta">
            <strong>${esc(getMemberName(g.memberId))}</strong> · Target ${esc(g.targetDate)}${g.notes ? ` · ${esc(g.notes)}` : ''}
          </div>
          <div class="row" style="margin-top:8px;">
            ${allowEdit
              ? `<input type="range" min="0" max="100" step="5" value="${g.progress}" data-goal-progress="${esc(g.id)}" style="width:150px;accent-color:var(--pine);" />`
              : `<div class="meter-track" style="width:150px;"><div class="meter-fill pine" style="width:${g.progress}%;"></div></div>`
            }
            <strong class="tabular" style="font-size:0.84rem;">${g.progress}%</strong>
            ${allowEdit && !done ? `<button class="btn btn-sm btn-primary" data-complete-goal="${esc(g.id)}">Mark Completed</button>` : ''}
          </div>
        </div>
        ${allowEdit ? `<button class="icon-btn" data-del-goal="${esc(g.id)}" title="Delete goal">✕</button>` : ''}
      </div>
    `;
  }

  function renderRewardsView() {
    const summary = computeFamilySummary();
    const goals = appState.focusMemberId === 'all'
      ? appState.data.goals
      : appState.data.goals.filter((g) => g.memberId === appState.focusMemberId);

    const activeGoals = goals.filter((g) => g.status !== 'Completed');
    const achievements = goals.filter((g) => g.status === 'Completed');
    const meId = currentMemberId();
    const meMetric = meId ? summary.metrics.find((m) => m.member.id === meId) : null;
    const redeemingMemberId = isAdmin()
      ? (appState.focusMemberId !== 'all' ? appState.focusMemberId : (appState.data.members[0]?.id || ''))
      : (meId || '');

    return `
      <div class="stack">
        <!-- Member Points Wallets -->
        <div class="grid grid-4">
          ${summary.metrics.map((m) => `
            <div class="kpi-card">
              <div class="row" style="gap:8px;">
                ${renderMemberAvatar(m.member, { size: 'sm' })}
                <div class="kpi-label">${esc(m.member.name)}</div>
              </div>
              <div class="kpi-value tabular" style="color:var(--ochre);">★ ${m.availablePoints} pts</div>
              <div class="kpi-sub">${m.goalsDone} achievements · ${m.choresDone} chores done</div>
            </div>
          `).join('')}
        </div>

        <div class="grid grid-2">
          <!-- Active Goals & Achievements -->
          <div class="stack">
            <section class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">Active Goals</h2>
                  <p class="card-subtitle">Slide progress or mark completed to unlock achievements & reward points.</p>
                </div>
                <button class="btn btn-sm btn-primary" data-action="add-goal">+ New Goal</button>
              </div>
              ${activeGoals.length === 0
                ? `<div class="empty-state">${goals.length === 0 ? 'No goals added yet.' : 'All current goals completed! Add a new goal.'}</div>`
                : `<div class="item-list">${activeGoals.map(renderGoalRow).join('')}</div>`
              }
            </section>

            <section class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">Achievements Wall</h2>
                  <p class="card-subtitle">Completed milestones celebrated by the family.</p>
                </div>
              </div>
              ${achievements.length === 0
                ? `<div class="empty-state">No completed achievements yet.</div>`
                : `<div class="item-list">${achievements.map(renderGoalRow).join('')}</div>`
              }
            </section>
          </div>

          <!-- Completion & Reward Catalog -->
          <div class="stack">
            <section class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">Family Reward Catalog</h2>
                  <p class="card-subtitle">Redeem points earned from chores & completed goals.</p>
                </div>
                ${isAdmin() ? `<button class="btn btn-sm btn-primary" data-action="add-reward">+ Add Reward</button>` : ''}
              </div>
              ${isAdmin() && appState.data.members.length > 0 ? `
                <div class="row" style="margin-bottom:12px;">
                  <label for="redeem-as-select" style="font-size:0.84rem;font-weight:600;color:var(--text-secondary);">Redeeming for:</label>
                  <select id="redeem-as-select" class="select-input compact" style="width:auto;">
                    ${summary.metrics.map((m) => `<option value="${esc(m.member.id)}" ${m.member.id === redeemingMemberId ? 'selected' : ''}>${esc(m.member.name)} (★ ${m.availablePoints} pts)</option>`).join('')}
                  </select>
                </div>
              ` : meMetric ? `
                <div class="row" style="margin-bottom:12px;">
                  <span style="font-size:0.84rem;color:var(--text-secondary);">Redeeming as <strong>${esc(meMetric.member.name)}</strong></span>
                  <span class="badge badge-ochre tabular">★ ${meMetric.availablePoints} pts available</span>
                  <input type="hidden" id="redeem-as-select" value="${esc(meId)}" />
                </div>
              ` : ''}
              ${appState.data.rewards.length === 0
                ? `<div class="empty-state">${isAdmin() ? 'No rewards in the catalog yet. Add rewards members can redeem with earned points.' : 'No rewards in the catalog yet. Ask the Household Admin to add rewards.'}</div>`
                : `<div class="item-list">
                    ${appState.data.rewards.map((rw) => `
                      <div class="item-row">
                        <div>
                          <div class="row" style="gap:6px;">
                            <span class="item-title">${esc(rw.title)}</span>
                            <span class="badge badge-ochre tabular">★ ${rw.costPoints} pts</span>
                            <span class="badge badge-neutral">${esc(rw.category)}</span>
                          </div>
                          ${rw.description ? `<div class="item-meta">${esc(rw.description)}</div>` : ''}
                        </div>
                        <div class="row">
                          <button class="btn btn-sm btn-primary" data-redeem-shop="${esc(rw.id)}">Claim</button>
                          ${isAdmin() ? `<button class="icon-btn" data-del-reward="${esc(rw.id)}" title="Delete reward">✕</button>` : ''}
                        </div>
                      </div>
                    `).join('')}
                  </div>`
              }
            </section>

            <section class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">Reward Redemptions Log</h2>
                  <p class="card-subtitle">${isAdmin() ? 'Mark claimed rewards as fulfilled once delivered.' : 'Rewards claimed by family members.'}</p>
                </div>
              </div>
              ${appState.data.redemptions.length === 0
                ? `<div class="empty-state">No rewards claimed yet.</div>`
                : `<div class="item-list">
                    ${appState.data.redemptions.map((rd) => `
                      <div class="item-row">
                        <div>
                          <div class="item-title">${esc(getMemberName(rd.memberId))} — ${esc(rd.rewardTitle)}</div>
                          <div class="item-meta">-${rd.costPoints} pts · ${esc(rd.date)}</div>
                        </div>
                        <div class="row">
                          ${isAdmin() ? `
                            <button class="btn btn-sm ${rd.status === 'Fulfilled' ? 'btn-secondary' : 'btn-primary'}" data-toggle-redemption="${esc(rd.id)}">
                              ${rd.status === 'Fulfilled' ? '✓ Fulfilled' : 'Mark Fulfilled'}
                            </button>
                            <button class="icon-btn" data-del-redemption="${esc(rd.id)}" title="Refund / Remove">✕</button>
                          ` : `<span class="badge ${rd.status === 'Fulfilled' ? 'badge-sage' : 'badge-ochre'}">${esc(rd.status)}</span>`}
                        </div>
                      </div>
                    `).join('')}
                  </div>`
              }
            </section>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================
     VIEW 6: Budget Planner (Parents Real-Life Budget & Kids Budget Coach)
     ========================= */

  function renderParentsBudgetView() {
    const pb = computeParentBudgetSummary(appState.budgetMonth);
    const cur = appState.data.currency || '$';
    const sub = appState.budgetParentSubtab || 'overview';
    const catMap = Object.fromEntries(pb.categoryRows.map((c) => [c.id, c]));
    const unpaidBillsCount = pb.billsCount - pb.billsPaidCount;

    const prevMonthKey = shiftMonthIso(appState.budgetMonth, -1);
    const prevMonthData = getParentMonthData(prevMonthKey, false);
    const hasPrevData = Boolean(
      prevMonthData && (prevMonthData.incomes.length > 0 || prevMonthData.bills.length > 0 || Object.keys(prevMonthData.categoryBudgets).length > 0)
    );

    const groupMeta = [
      { key: 'needs', title: 'Needs (Essentials)', badge: 'badge-pine', target: 'Target ~50%' },
      { key: 'wants', title: 'Wants (Lifestyle & Fun)', badge: 'badge-ochre', target: 'Target ~30%' },
      { key: 'savings', title: 'Savings & Debt Payoff', badge: 'badge-indigo', target: 'Target ~20%' },
    ];

    let subBodyHtml = '';

    if (sub === 'overview') {
      subBodyHtml = `
        <div class="grid grid-2" style="align-items:start;">
          <!-- Monthly Income Streams -->
          <section class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">💵 Monthly Take-Home Income</h3>
                <p class="card-subtitle">${pb.mData.incomes.length} source${pb.mData.incomes.length === 1 ? '' : 's'} · Received ${fmtMoney(pb.receivedIncome)} of ${fmtMoney(pb.totalIncome)}</p>
              </div>
              <button class="btn btn-sm btn-primary" data-p-add-income>+ Add Income</button>
            </div>
            ${pb.mData.incomes.length === 0
              ? `<div class="empty-state">
                  Add your real-life paychecks, side income, or benefits for ${esc(fmtMonthLabel(appState.budgetMonth))} to start your monthly budget.
                  <div style="margin-top:10px;"><button class="btn btn-sm btn-primary" data-p-add-income>+ Add First Income</button></div>
                </div>`
              : `<div class="item-list">
                  ${pb.mData.incomes.map((inc) => {
                    const who = inc.memberId === 'shared' ? 'Shared Household' : getMemberName(inc.memberId);
                    const freqBadge = inc.frequency === 'biweekly' ? 'Bi-Weekly' : inc.frequency === 'weekly' ? 'Weekly' : inc.frequency === 'onetime' ? 'One-Time' : 'Monthly';
                    return `
                      <div class="item-row">
                        <div class="row" style="gap:10px;align-items:flex-start;flex-wrap:nowrap;">
                          <button type="button" class="bill-check-btn" style="${inc.received ? 'background:var(--pine);border-color:var(--pine);' : ''}" data-p-toggle-income-rec="${esc(inc.id)}" title="${inc.received ? 'Received' : 'Mark as received'}">
                            ${inc.received ? '✓' : ''}
                          </button>
                          <div>
                            <div class="row" style="gap:6px;">
                              <span class="item-title">${esc(inc.title)}</span>
                              <span class="badge badge-indigo">${freqBadge}</span>
                              <span class="badge ${inc.received ? 'badge-sage' : 'badge-neutral'}">${inc.received ? 'Received' : 'Expected'}</span>
                            </div>
                            <div class="item-meta">
                              ${esc(who)}${inc.frequency === 'biweekly' || inc.frequency === 'weekly' ? ` · ${fmtMoney(inc.amount)} per pay` : ''}${inc.notes ? ` · ${esc(inc.notes)}` : ''}
                            </div>
                          </div>
                        </div>
                        <div class="row" style="gap:6px;">
                          <strong class="tabular" style="color:var(--indigo);">+${fmtMoney(inc.monthlyAmount ?? inc.amount)}</strong>
                          <button class="icon-btn" data-p-edit-income="${esc(inc.id)}" title="Edit">✎</button>
                          <button class="icon-btn" data-p-del-income="${esc(inc.id)}" title="Delete">✕</button>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>`
            }
          </section>

          <!-- 50/30/20 Real-Life Guideline & Zero-Based Health -->
          <section class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">📊 Real-Life 50 / 30 / 20 Breakdown</h3>
                <p class="card-subtitle">Compare your planned &amp; actual spending against a healthy household benchmark.</p>
              </div>
              <span class="badge ${pb.leftToBudget === 0 && pb.totalIncome > 0 ? 'badge-sage' : (pb.leftToBudget < 0 ? 'badge-danger' : 'badge-ochre')}">
                ${pb.leftToBudget === 0 && pb.totalIncome > 0
                  ? '✓ Zero-Based Balanced'
                  : pb.leftToBudget < 0
                    ? `Over-Planned ${fmtMoney(Math.abs(pb.leftToBudget))}`
                    : `${fmtMoney(pb.leftToBudget)} Left to Plan`
                }
              </span>
            </div>
            <div class="stack" style="gap:10px;">
              ${groupMeta.map((gm) => {
                const g = pb.groups[gm.key];
                const barPct = pb.totalIncome > 0 ? Math.min(100, Math.round((g.spent / pb.totalIncome) * 100)) : 0;
                return `
                  <div class="budget-rule-row">
                    <div class="row-between" style="margin-bottom:5px;">
                      <div class="row" style="gap:6px;">
                        <strong>${esc(gm.title)}</strong>
                        <span class="badge badge-neutral" style="font-size:0.7rem;">${gm.target}</span>
                      </div>
                      <span class="tabular" style="font-size:0.84rem;">
                        <strong>${g.spentPct}%</strong> spent (${g.plannedPct}% planned)
                      </span>
                    </div>
                    <div class="meter-track">
                      <div class="meter-fill ${g.color}" style="width:${barPct}%;"></div>
                    </div>
                    <div class="row-between" style="font-size:0.77rem;color:var(--text-secondary);margin-top:4px;">
                      <span>Actual: <strong class="tabular">${fmtMoney(g.spent)}</strong></span>
                      <span>Planned: <strong class="tabular">${fmtMoney(g.planned)}</strong></span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="row-between" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-light);">
              <label class="toggle-label">
                <input type="checkbox" data-toggle-include-kids-allowance ${pb.includeKids ? 'checked' : ''} />
                <span>Include kids’ monthly budgets (${fmtMoney(pb.kidsAllowanceMonthly)}/mo) in Needs</span>
              </label>
              <button class="btn btn-sm btn-ghost" data-budget-tab="kids">Kids Budgets →</button>
            </div>
          </section>
        </div>

        <!-- Monthly Budget Categories (Planned vs Actual) -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🗂️ Monthly Budget Categories — Planned vs. Actual</h3>
              <p class="card-subtitle">Set your monthly limit for each category and track real-life spending as the month unfolds.</p>
            </div>
            <div class="row">
              <button class="btn btn-sm btn-secondary" data-p-add-cat>+ Add Category</button>
              <button class="btn btn-sm btn-primary" data-p-add-expense>+ Log Expense</button>
            </div>
          </div>

          ${groupMeta.map((gm) => {
            const rows = pb.categoryRows.filter((r) => r.group === gm.key);
            if (rows.length === 0) return '';
            const grpSpent = roundMoney(rows.reduce((s, r) => s + r.spent, 0));
            const grpPlanned = roundMoney(rows.reduce((s, r) => s + r.planned, 0));
            return `
              <div class="budget-cat-group-title">
                <span>${esc(gm.title)}</span>
                <span class="tabular">${fmtMoney(grpSpent)} spent / ${fmtMoney(grpPlanned)} planned</span>
              </div>
              <div class="stack" style="gap:8px;">
                ${rows.map((cat) => {
                  const fillColor = cat.overBudget ? 'terracotta' : (cat.pct >= 85 ? 'ochre' : (cat.group === 'savings' ? 'indigo' : 'pine'));
                  return `
                    <div class="budget-cat-row ${cat.overBudget ? 'is-over' : ''}">
                      <div class="budget-cat-top">
                        <div class="budget-cat-name">
                          <span>${esc(cat.icon)}</span>
                          <span>${esc(cat.name)}</span>
                          ${cat.overBudget ? `<span class="badge badge-danger">Over by ${fmtMoney(Math.abs(cat.remaining))}</span>` : ''}
                        </div>
                        <div class="budget-cat-numbers tabular">
                          <span style="color:var(--text-secondary);">Spent: <strong style="color:${cat.overBudget ? 'var(--terracotta)' : 'var(--text-primary)'};">${fmtMoney(cat.spent)}</strong></span>
                          <span style="color:var(--text-muted);">/</span>
                          <label class="row" style="gap:4px;" title="Monthly planned budget limit">
                            <span style="font-size:0.78rem;color:var(--text-muted);">Plan ${esc(cur)}</span>
                            <input type="number" min="0" step="5" class="budget-inline-input" data-p-cat-limit="${esc(cat.id)}" value="${roundMoney(cat.planned)}" aria-label="Planned limit for ${esc(cat.name)}" />
                          </label>
                          <span style="min-width:86px;text-align:right;font-weight:700;color:${cat.remaining < 0 ? 'var(--terracotta)' : 'var(--pine)'};">
                            ${cat.remaining < 0 ? `-${fmtMoney(Math.abs(cat.remaining))}` : `${fmtMoney(cat.remaining)} left`}
                          </span>
                          <button class="btn btn-sm btn-secondary" data-p-add-expense-cat="${esc(cat.id)}" title="Log expense in ${esc(cat.name)}">+ Expense</button>
                          <button class="icon-btn" data-p-edit-cat="${esc(cat.id)}" title="Edit category">✎</button>
                          <button class="icon-btn" data-p-del-cat="${esc(cat.id)}" title="Delete category">✕</button>
                        </div>
                      </div>
                      <div class="meter-track">
                        <div class="meter-fill ${fillColor}" style="width:${Math.min(100, cat.pct)}%;"></div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `;
          }).join('')}

          ${pb.includeKids && pb.kidsAllowanceMonthly > 0 ? `
            <div class="budget-cat-group-title">
              <span>Linked Kids’ Budgets</span>
              <span class="tabular">${fmtMoney(pb.kidsAllowanceMonthly)}/mo</span>
            </div>
            <div class="budget-cat-row">
              <div class="budget-cat-top">
                <div class="budget-cat-name">
                  <span>🎒</span>
                  <span>Kids’ Monthly Budget Allowances (Auto-Linked)</span>
                  <span class="badge badge-pine">Needs</span>
                </div>
                <div class="budget-cat-numbers tabular">
                  <strong>${fmtMoney(pb.kidsAllowanceMonthly)}/mo</strong>
                  <button class="btn btn-sm btn-secondary" data-budget-tab="kids">Manage Kids’ Budgets →</button>
                </div>
              </div>
            </div>
          ` : ''}
        </section>
      `;
    } else if (sub === 'expenses') {
      const searchQ = (appState.budgetExpenseSearch || '').trim().toLowerCase();
      const filteredExpenses = pb.mData.expenses.filter((exp) => {
        if (appState.budgetExpenseFilterCat !== 'all' && exp.categoryId !== appState.budgetExpenseFilterCat) return false;
        if (searchQ) {
          const catName = catMap[exp.categoryId]?.name || '';
          const hay = `${exp.title} ${exp.notes || ''} ${catName}`.toLowerCase();
          if (!hay.includes(searchQ)) return false;
        }
        return true;
      });
      const filteredSum = roundMoney(filteredExpenses.reduce((s, e) => s + (Number(e.amount) || 0), 0));

      subBodyHtml = `
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🧾 Expense Ledger — ${esc(fmtMonthLabel(appState.budgetMonth))}</h3>
              <p class="card-subtitle">${filteredExpenses.length} transaction${filteredExpenses.length === 1 ? '' : 's'} shown · Total <strong class="tabular">${fmtMoney(filteredSum)}</strong></p>
            </div>
            <div class="row">
              <select id="p-exp-filter-cat" class="select-input compact" style="width:auto;min-width:170px;">
                <option value="all" ${appState.budgetExpenseFilterCat === 'all' ? 'selected' : ''}>All Categories</option>
                ${pb.categoryRows.map((c) => `<option value="${esc(c.id)}" ${appState.budgetExpenseFilterCat === c.id ? 'selected' : ''}>${esc(c.icon)} ${esc(c.name)}</option>`).join('')}
              </select>
              <input id="p-exp-search" class="input" style="width:175px;padding:6px 10px;" value="${esc(appState.budgetExpenseSearch || '')}" placeholder="Search expenses…" />
              <button class="btn btn-sm btn-primary" data-p-add-expense>+ Log Expense</button>
            </div>
          </div>
          ${filteredExpenses.length === 0
            ? `<div class="empty-state">No expenses logged for ${esc(fmtMonthLabel(appState.budgetMonth))} matching this filter.</div>`
            : `<div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Description</th>
                      <th>Category</th>
                      <th>Paid By</th>
                      <th>Amount</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filteredExpenses.map((exp) => {
                      const cat = catMap[exp.categoryId];
                      const who = exp.memberId === 'shared' ? 'Shared' : getMemberName(exp.memberId);
                      return `
                        <tr>
                          <td class="tabular" style="white-space:nowrap;font-size:0.84rem;color:var(--text-secondary);">${esc(exp.date || '')}</td>
                          <td>
                            <div style="font-weight:600;">${esc(exp.title)}</div>
                            ${exp.notes ? `<div style="font-size:0.76rem;color:var(--text-muted);">${esc(exp.notes)}</div>` : ''}
                          </td>
                          <td>${cat ? `<span class="badge badge-neutral">${esc(cat.icon)} ${esc(cat.name)}</span>` : '<span class="badge badge-neutral">Uncategorized</span>'}</td>
                          <td style="font-size:0.84rem;">${esc(who)}</td>
                          <td class="tabular" style="font-weight:700;color:var(--terracotta);">-${fmtMoney(exp.amount)}</td>
                          <td style="white-space:nowrap;">
                            <button class="icon-btn" data-p-edit-expense="${esc(exp.id)}" title="Edit">✎</button>
                            <button class="icon-btn" data-p-del-expense="${esc(exp.id)}" title="Delete">✕</button>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>`
          }
        </section>
      `;
    } else if (sub === 'bills') {
      const sortedBills = [...pb.mData.bills].sort((a, b) => (Number(a.dueDay) || 1) - (Number(b.dueDay) || 1));
      subBodyHtml = `
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📅 Monthly Bills &amp; Due Dates — ${esc(fmtMonthLabel(appState.budgetMonth))}</h3>
              <p class="card-subtitle">
                ${pb.billsPaidCount} of ${pb.billsCount} bills paid · Paid <strong class="tabular">${fmtMoney(pb.billsPaidTotal)}</strong> / Total Due <strong class="tabular">${fmtMoney(pb.billsTotal)}</strong>
                (Checking a bill as Paid automatically updates its category’s actual spending)
              </p>
            </div>
            <button class="btn btn-sm btn-primary" data-p-add-bill>+ Add Bill</button>
          </div>
          ${sortedBills.length === 0
            ? `<div class="empty-state">
                Track fixed monthly bills like Mortgage/Rent, Electric, Internet, Car Payment, and Insurance here so nothing slips through the cracks.
                <div style="margin-top:10px;"><button class="btn btn-sm btn-primary" data-p-add-bill>+ Add First Bill</button></div>
              </div>`
            : `<div class="stack" style="gap:8px;">
                ${sortedBills.map((b) => {
                  const cat = catMap[b.categoryId];
                  return `
                    <div class="bill-row ${b.paid ? 'is-paid' : ''}">
                      <div class="row" style="gap:12px;">
                        <button type="button" class="bill-check-btn" data-p-toggle-bill="${esc(b.id)}" aria-label="Toggle paid status for ${esc(b.title)}">
                          ${b.paid ? '✓' : ''}
                        </button>
                        <div>
                          <div class="row" style="gap:6px;">
                            <strong style="${b.paid ? 'text-decoration:line-through;color:var(--text-secondary);' : ''}">${esc(b.title)}</strong>
                            <span class="badge ${b.paid ? 'badge-sage' : 'badge-ochre'}">Due ${ordinalDay(b.dueDay)}</span>
                            ${b.autopay ? `<span class="badge badge-indigo">Auto-Pay</span>` : ''}
                            ${cat ? `<span class="badge badge-neutral">${esc(cat.icon)} ${esc(cat.name)}</span>` : ''}
                          </div>
                          <div style="font-size:0.76rem;color:var(--text-muted);margin-top:2px;">
                            ${b.paid ? `Paid${b.paidDate ? ` on ${b.paidDate}` : ''}` : 'Unpaid — check off once paid'}
                          </div>
                        </div>
                      </div>
                      <div class="row" style="gap:8px;">
                        <strong class="tabular" style="font-size:1rem;">${fmtMoney(b.amount)}</strong>
                        <button class="icon-btn" data-p-edit-bill="${esc(b.id)}" title="Edit bill">✎</button>
                        <button class="icon-btn" data-p-del-bill="${esc(b.id)}" title="Delete bill">✕</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>
      `;
    } else if (sub === 'savings') {
      subBodyHtml = `
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🏦 Household Savings Goals &amp; Sinking Funds</h3>
              <p class="card-subtitle">Total saved: <strong class="tabular">${fmtMoney(pb.totalSavingsSaved)}</strong> of <strong class="tabular">${fmtMoney(pb.totalSavingsTarget)}</strong> across ${pb.savingsGoals.length} fund${pb.savingsGoals.length === 1 ? '' : 's'}</p>
            </div>
            <button class="btn btn-sm btn-primary" data-p-add-sav>+ New Savings Fund</button>
          </div>
          ${pb.savingsGoals.length === 0
            ? `<div class="empty-state">
                Create real-life sinking funds for your Emergency Fund, Car Repairs, Holidays, or Family Vacations.
                <div style="margin-top:10px;"><button class="btn btn-sm btn-primary" data-p-add-sav>+ Create First Savings Fund</button></div>
              </div>`
            : `<div class="grid grid-2">
                ${pb.savingsGoals.map((g) => {
                  const pct = g.targetAmount > 0 ? Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100)) : 0;
                  const rem = Math.max(0, roundMoney(g.targetAmount - g.currentAmount));
                  const monthsEta = g.monthlyTarget > 0 && rem > 0 ? Math.ceil(rem / g.monthlyTarget) : null;
                  return `
                    <div class="budget-savings-card">
                      <div class="row-between">
                        <div class="row" style="gap:10px;">
                          <span style="font-size:1.45rem;">${esc(g.icon || '🛡️')}</span>
                          <div>
                            <div style="font-weight:700;font-size:0.98rem;">${esc(g.title)}</div>
                            ${g.notes ? `<div style="font-size:0.77rem;color:var(--text-secondary);">${esc(g.notes)}</div>` : ''}
                          </div>
                        </div>
                        <div class="row" style="gap:4px;">
                          <button class="icon-btn" data-p-edit-sav="${esc(g.id)}" title="Edit">✎</button>
                          <button class="icon-btn" data-p-del-sav="${esc(g.id)}" title="Delete">✕</button>
                        </div>
                      </div>
                      <div class="row-between tabular" style="font-size:0.88rem;">
                        <span><strong>${fmtMoney(g.currentAmount)}</strong> saved</span>
                        <span style="color:var(--text-secondary);">Goal: <strong>${fmtMoney(g.targetAmount)}</strong> (${pct}%)</span>
                      </div>
                      <div class="meter-track">
                        <div class="meter-fill ${pct >= 100 ? 'sage' : 'indigo'}" style="width:${pct}%;"></div>
                      </div>
                      <div class="row-between" style="font-size:0.78rem;color:var(--text-secondary);">
                        <span>
                          ${rem === 0
                            ? '🎉 Goal fully funded!'
                            : `${fmtMoney(rem)} to go${monthsEta ? ` · ~${monthsEta} mo at ${fmtMoney(g.monthlyTarget)}/mo` : ''}`
                          }
                        </span>
                        <button class="btn btn-sm btn-primary" data-p-contrib-sav="${esc(g.id)}">+ Add Funds</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>
      `;
    }

    return `
      <div class="stack">
        <!-- Month Selector & Quick Actions Bar -->
        <div class="budget-month-bar">
          <div class="budget-month-nav">
            <button class="btn btn-sm btn-secondary" data-budget-month-shift="-1" title="Previous month">‹ Prev</button>
            <div class="budget-month-label">${esc(fmtMonthLabel(appState.budgetMonth))}</div>
            <button class="btn btn-sm btn-secondary" data-budget-month-shift="1" title="Next month">Next ›</button>
            <input type="month" id="budget-month-picker" class="budget-month-picker" value="${esc(appState.budgetMonth)}" aria-label="Choose budget month" />
            ${appState.budgetMonth !== localCurrentMonthIso() ? `<button class="btn btn-sm btn-ghost" data-budget-month-today>This Month</button>` : ''}
          </div>
          <div class="row">
            ${hasPrevData ? `<button class="btn btn-sm btn-secondary" data-copy-prev-month title="Copy income, category plans, and bills from ${esc(fmtMonthLabel(prevMonthKey))}">📋 Copy ${esc(fmtMonthLabel(prevMonthKey).split(' ')[0])}</button>` : ''}
            <button class="btn btn-sm btn-secondary" data-p-add-bill>+ Bill</button>
            <button class="btn btn-sm btn-secondary" data-p-add-income>+ Income</button>
            <button class="btn btn-sm btn-primary" data-p-add-expense>+ Expense</button>
          </div>
        </div>

        <!-- KPI Summary Row -->
        <div class="grid grid-4">
          <div class="kpi-card">
            <div class="kpi-label">Monthly Income</div>
            <div class="kpi-value tabular" style="color:var(--indigo);">${fmtMoney(pb.totalIncome)}</div>
            <div class="kpi-sub">${fmtMoney(pb.receivedIncome)} received · ${pb.mData.incomes.length} source${pb.mData.incomes.length === 1 ? '' : 's'}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Planned Budget</div>
            <div class="kpi-value tabular">${fmtMoney(pb.totalPlanned)}</div>
            <div class="kpi-sub" style="color:${pb.leftToBudget < 0 ? 'var(--terracotta)' : 'var(--text-secondary)'};">
              ${pb.leftToBudget >= 0 ? `${fmtMoney(pb.leftToBudget)} left to assign` : `Over income by ${fmtMoney(Math.abs(pb.leftToBudget))}`}
            </div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Actual Spent &amp; Paid</div>
            <div class="kpi-value tabular" style="color:var(--terracotta);">${fmtMoney(pb.totalSpent)}</div>
            <div class="kpi-sub">${pb.spentPctOfIncome}% of income · ${pb.billsPaidCount}/${pb.billsCount} bills paid</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Cash Flow</div>
            <div class="kpi-value tabular" style="color:${pb.netCashFlow >= 0 ? 'var(--pine)' : 'var(--terracotta)'};">${fmtSignedMoney(pb.netCashFlow)}</div>
            <div class="kpi-sub">${pb.netCashFlow >= 0 ? 'Positive monthly balance' : 'Spending exceeds income'}</div>
          </div>
        </div>

        <!-- Parents Sub-Navigation Tabs -->
        <div class="tabs">
          <button class="tab-btn ${sub === 'overview' ? 'active' : ''}" data-parent-subtab="overview">📊 Categories &amp; Income</button>
          <button class="tab-btn ${sub === 'expenses' ? 'active' : ''}" data-parent-subtab="expenses">🧾 Expenses (${pb.mData.expenses.length})</button>
          <button class="tab-btn ${sub === 'bills' ? 'active' : ''}" data-parent-subtab="bills">📅 Bills &amp; Due Dates ${unpaidBillsCount > 0 ? `(${unpaidBillsCount} unpaid)` : `(${pb.billsCount})`}</button>
          <button class="tab-btn ${sub === 'savings' ? 'active' : ''}" data-parent-subtab="savings">🏦 Savings &amp; Sinking Funds (${pb.savingsGoals.length})</button>
        </div>

        ${subBodyHtml}
      </div>
    `;
  }

  function renderKidsBudgetView() {
    const kids = getChildMembers();
    const viewerMe = currentMember();
    const viewerIsKid = isChildMember(viewerMe);
    const isParent = canManageKidBudgetAllowance();

    if (kids.length === 0) {
      return `
        <section class="card">
          <div class="empty-state">
            <div style="font-size:2rem;margin-bottom:8px;">🎒</div>
            <strong>No Kid Profiles Yet</strong>
            <p style="margin:6px 0 14px;color:var(--text-secondary);">
              Add a Child family member (Daughter, Son, etc.) in <strong>Members &amp; Roles</strong> to create their personal Kids Budget Planner!
            </p>
            ${isAdmin() ? `<button class="btn btn-primary" data-action="add-member">+ Add Child Member</button>` : ''}
          </div>
        </section>
      `;
    }

    let selectedKidId = viewerIsKid ? viewerMe.id : appState.budgetSelectedKidId;
    if (!selectedKidId || !kids.some((k) => k.id === selectedKidId)) {
      selectedKidId = kids[0].id;
      appState.budgetSelectedKidId = selectedKidId;
    }

    const kid = getMemberById(selectedKidId);
    const ks = computeKidBudgetSummary(selectedKidId);
    const canEdit = canEditKidBudget(selectedKidId);
    const cur = appState.data.currency || '$';
    const catMap = Object.fromEntries(ks.categoryRows.map((c) => [c.id, c]));

    // Needs vs Wants vs Savings proportions for visual learning bar
    const totalActivity = roundMoney(ks.needsSpent + ks.wantsSpent + ks.savingsPlanned);
    const needsPct = totalActivity > 0 ? Math.round((ks.needsSpent / totalActivity) * 100) : 0;
    const wantsPct = totalActivity > 0 ? Math.round((ks.wantsSpent / totalActivity) * 100) : 0;
    const savePct = totalActivity > 0 ? Math.max(0, 100 - needsPct - wantsPct) : 0;

    const purchaseFilter = appState.budgetKidPurchaseFilter || 'all';
    const visiblePurchases = ks.kb.purchases.filter((p) => {
      if (purchaseFilter === 'need') return p.needOrWant !== 'want';
      if (purchaseFilter === 'want') return p.needOrWant === 'want';
      return true;
    });

    const activeWishGoals = ks.kb.savingsGoals.filter((g) => !g.purchased);
    const purchasedWishGoals = ks.kb.savingsGoals.filter((g) => g.purchased);

    return `
      <div class="stack">
        <!-- Kid Selector Strip (visible to Parents/Admin when managing kids) -->
        ${isParent ? `
          <div class="kid-selector-strip">
            ${kids.map((k) => {
              const s = computeKidBudgetSummary(k.id);
              return `
                <button type="button" class="kid-pill-btn ${k.id === selectedKidId ? 'active' : ''}" data-select-kid-budget="${esc(k.id)}">
                  ${renderMemberAvatar(k, { size: 'sm' })}
                  <div>
                    <div style="font-weight:700;font-size:0.92rem;">${esc(k.name)}</div>
                    <div class="tabular" style="font-size:0.76rem;color:var(--text-secondary);">
                      ${s.allowance > 0 ? `${fmtMoney(s.allowance)} ${getPeriodLabel(s.kb.periodType)} · ${fmtMoney(s.cashRemaining)} left` : 'Tap to set budget amount'}
                    </div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        ` : ''}

        <!-- Kid Budget Hero Banner -->
        <section class="kid-hero-banner">
          <div class="kid-hero-top">
            <div class="row" style="gap:14px;">
              ${renderMemberAvatar(kid, { size: 'lg' })}
              <div>
                <h2 class="kid-hero-title">🎒 ${esc(kid.name)}’s Budget Planner</h2>
                <p class="kid-hero-sub">
                  ${getPeriodLabel(ks.kb.periodType)} Budget · Started ${esc(fmtPrettyDate(ks.kb.periodStartedAt) || ks.kb.periodStartedAt)}
                  ${ks.rolloverSavings > 0 ? ` · +${fmtMoney(ks.rolloverSavings)} bonus rolled-over savings` : ''}
                </p>
              </div>
            </div>
            <div class="row" style="gap:8px;">
              ${isParent ? `
                <button class="btn btn-sm kid-hero-btn" data-kid-set-allowance="${esc(kid.id)}">✎ ${ks.allowance > 0 ? 'Change Budget Amount' : 'Enter Kid Budget Amount'}</button>
                <button class="btn btn-sm kid-hero-btn-ghost" data-kid-new-period="${esc(kid.id)}">↻ New Period</button>
              ` : `
                <span class="badge" style="background:rgba(255,255,255,0.16);color:#ffffff;">🔒 Budget Amount Set by Parents</span>
              `}
            </div>
          </div>

          ${ks.kb.parentNote ? `
            <div class="kid-hero-note">
              💬 <strong>From Parents:</strong> ${esc(ks.kb.parentNote)}
            </div>
          ` : ''}

          <div class="kid-hero-stats tabular">
            <div class="kid-hero-stat">
              <div class="kid-hero-stat-label">Budget Given</div>
              <div class="kid-hero-stat-val">${fmtMoney(ks.allowance)}</div>
              <div class="kid-hero-stat-sub">${getPeriodLabel(ks.kb.periodType)} amount</div>
            </div>
            <div class="kid-hero-stat">
              <div class="kid-hero-stat-label">Spent So Far</div>
              <div class="kid-hero-stat-val">${fmtMoney(ks.totalSpent)}</div>
              <div class="kid-hero-stat-sub">${ks.kb.purchases.length} purchase${ks.kb.purchases.length === 1 ? '' : 's'} logged</div>
            </div>
            <div class="kid-hero-stat">
              <div class="kid-hero-stat-label">Saving for Wants</div>
              <div class="kid-hero-stat-val">${fmtMoney(ks.totalSavingsPool)}</div>
              <div class="kid-hero-stat-sub">${fmtMoney(ks.availableSavingsToAssign)} ready for goals</div>
            </div>
            <div class="kid-hero-stat">
              <div class="kid-hero-stat-label">Still Available</div>
              <div class="kid-hero-stat-val">${fmtMoney(ks.cashRemaining)}</div>
              <div class="kid-hero-stat-sub">${ks.unassignedToPlan > 0 ? `${fmtMoney(ks.unassignedToPlan)} left to plan` : (ks.overPlanned > 0 ? `Over-planned ${fmtMoney(ks.overPlanned)}` : 'Every dollar planned!')}</div>
            </div>
          </div>
        </section>

        <!-- Educational Budget Coach Card -->
        <section class="card kid-coach-card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🌟 Budget Coach — Learn as You Go</h3>
              <p class="card-subtitle">Complete all 4 budgeting habits to master managing your own money!</p>
            </div>
            <span class="badge ${ks.completedSteps === 4 ? 'badge-sage' : 'badge-ochre'}">
              ${ks.completedSteps}/4 Habits On Track
            </span>
          </div>

          <div class="kid-coach-checklist">
            ${ks.coachSteps.map((st) => `
              <div class="kid-coach-step ${st.done ? 'done' : ''}">
                <div class="kid-coach-step-title">${st.done ? '✅' : '⭕'} ${esc(st.title)}</div>
                <div style="color:var(--text-secondary);font-size:0.78rem;">${esc(st.detail)}</div>
              </div>
            `).join('')}
          </div>

          ${ks.tips.length > 0 ? `
            <div class="stack" style="gap:8px;margin-top:12px;">
              ${ks.tips.map((t) => `
                <div class="kid-coach-tip ${t.tone === 'warn' ? 'is-warn' : (t.tone === 'good' ? 'is-good' : '')}">
                  ${t.tone === 'warn' ? '⚠️' : (t.tone === 'good' ? '🎉' : '💡')} ${esc(t.text)}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${totalActivity > 0 ? `
            <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-light);">
              <div class="row-between" style="font-size:0.8rem;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
                <strong>Where Your Money Is Going (Needs vs. Wants vs. Savings)</strong>
                <div class="row tabular" style="gap:10px;font-size:0.78rem;">
                  <span style="color:var(--pine);font-weight:700;">● Needs Spent: ${fmtMoney(ks.needsSpent)} (${needsPct}%)</span>
                  <span style="color:var(--terracotta);font-weight:700;">● Wants Spent: ${fmtMoney(ks.wantsSpent)} (${wantsPct}%)</span>
                  <span style="color:var(--ochre);font-weight:700;">● Planned Savings: ${fmtMoney(ks.savingsPlanned)} (${savePct}%)</span>
                </div>
              </div>
              <div class="tri-bar">
                <div class="tri-bar-seg" style="width:${needsPct}%;background:var(--pine);"></div>
                <div class="tri-bar-seg" style="width:${wantsPct}%;background:var(--terracotta);"></div>
                <div class="tri-bar-seg" style="width:${savePct}%;background:var(--ochre);"></div>
              </div>
            </div>
          ` : ''}
        </section>

        <!-- Step 1 & 2: Budget Buckets (Groceries, Personal Hygiene, Clothes, Saving for Things I Want) -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📦 Step 1 &amp; 2: Plan Your Buckets &amp; Track Spending</h3>
              <p class="card-subtitle">
                Divide your <strong>${fmtMoney(ks.allowance)}</strong> across Groceries, Personal Hygiene, Clothes, and Saving for Things I Want.
                Planned: <strong class="tabular">${fmtMoney(ks.totalPlanned)}</strong> ·
                ${ks.overPlanned > 0
                  ? `<span style="color:var(--terracotta);font-weight:700;">Over-planned by ${fmtMoney(ks.overPlanned)}!</span>`
                  : `<span style="color:var(--pine);font-weight:700;">${fmtMoney(Math.max(0, ks.unassignedToPlan))} left to plan</span>`
                }
              </p>
            </div>
            ${canEdit ? `
              <div class="row">
                <button class="btn btn-sm btn-secondary" data-kid-smart-split="${esc(kid.id)}" title="Auto-fill a balanced starter budget">✨ Smart Split</button>
                <button class="btn btn-sm btn-secondary" data-kid-plan-all="${esc(kid.id)}">✎ Plan All</button>
                <button class="btn btn-sm btn-secondary" data-kid-add-bucket="${esc(kid.id)}">+ Bucket</button>
                <button class="btn btn-sm btn-primary" data-kid-add-purchase="${esc(kid.id)}">+ Log Purchase</button>
              </div>
            ` : ''}
          </div>

          <div class="grid grid-2">
            ${ks.categoryRows.map((cat) => {
              const isSavings = cat.kind === 'savings';
              const maxSlider = Math.max(ks.allowance, cat.planned, 20);
              const fillColor = cat.overBudget ? 'terracotta' : (isSavings ? 'ochre' : (cat.pct >= 85 ? 'ochre' : 'pine'));
              return `
                <div class="kid-bucket-card ${isSavings ? 'is-savings' : ''} ${cat.overBudget ? 'is-over' : ''}">
                  <div class="kid-bucket-head">
                    <div class="row" style="gap:10px;align-items:flex-start;">
                      <div class="kid-bucket-icon">${esc(cat.icon)}</div>
                      <div>
                        <div class="row" style="gap:6px;">
                          <strong style="font-size:0.98rem;">${esc(cat.name)}</strong>
                          <span class="badge ${isSavings ? 'badge-ochre' : (cat.kind === 'want' ? 'badge-plum' : 'badge-pine')}">
                            ${isSavings ? 'Savings' : (cat.kind === 'want' ? 'Want' : 'Need')}
                          </span>
                        </div>
                        ${cat.description ? `<div style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;">${esc(cat.description)}</div>` : ''}
                      </div>
                    </div>
                    ${canEdit ? `
                      <div class="row" style="gap:4px;">
                        <button class="icon-btn" data-kid-edit-bucket="${esc(kid.id)}|${esc(cat.id)}" title="Edit bucket">✎</button>
                        ${!isSavings && !['kc_groceries', 'kc_hygiene', 'kc_clothes'].includes(cat.id) ? `<button class="icon-btn" data-kid-del-bucket="${esc(kid.id)}|${esc(cat.id)}" title="Delete bucket">✕</button>` : ''}
                      </div>
                    ` : ''}
                  </div>

                  ${canEdit ? `
                    <div class="kid-bucket-slider-row">
                      <span style="font-size:0.76rem;font-weight:700;color:var(--text-secondary);">Plan:</span>
                      <input
                        type="range"
                        min="0"
                        max="${Math.ceil(maxSlider)}"
                        step="1"
                        value="${Math.round(cat.planned)}"
                        data-kid-bucket-slider="${esc(kid.id)}|${esc(cat.id)}"
                        aria-label="Planned dollars for ${esc(cat.name)}"
                      />
                      <span style="font-size:0.8rem;color:var(--text-muted);">${esc(cur)}</span>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        class="budget-inline-input"
                        style="width:78px;"
                        value="${roundMoney(cat.planned)}"
                        data-kid-bucket-plan="${esc(kid.id)}|${esc(cat.id)}"
                        aria-label="Planned amount for ${esc(cat.name)}"
                      />
                    </div>
                  ` : ''}

                  <div>
                    <div class="row-between tabular" style="font-size:0.84rem;margin-bottom:5px;">
                      ${isSavings
                        ? `<span>Moved to Wishes: <strong>${fmtMoney(cat.spent)}</strong></span>
                           <span style="font-weight:700;color:var(--pine);">${fmtMoney(cat.remaining)} ready to save</span>`
                        : `<span>Spent: <strong>${fmtMoney(cat.spent)}</strong> of <strong>${fmtMoney(cat.planned)}</strong></span>
                           <span style="font-weight:700;color:${cat.overBudget ? 'var(--terracotta)' : 'var(--pine)'};">
                             ${cat.overBudget ? `Over by ${fmtMoney(Math.abs(cat.remaining))}!` : `${fmtMoney(cat.remaining)} left`}
                           </span>`
                      }
                    </div>
                    <div class="meter-track">
                      <div class="meter-fill ${fillColor}" style="width:${Math.min(100, cat.pct)}%;"></div>
                    </div>
                    ${isSavings && ks.rolloverSavings > 0 ? `
                      <div style="font-size:0.75rem;color:var(--text-muted);margin-top:4px;">
                        Includes +${fmtMoney(ks.rolloverSavings)} rolled over from last period (Total pool: ${fmtMoney(cat.pool)})
                      </div>
                    ` : ''}
                  </div>

                  ${canEdit ? `
                    <div class="row-between" style="margin-top:2px;">
                      <span style="font-size:0.75rem;color:var(--text-muted);">
                        ${ks.allowance > 0 ? `${Math.round((cat.planned / ks.allowance) * 100)}% of budget` : 'Set budget amount to begin'}
                      </span>
                      ${isSavings
                        ? `<button class="btn btn-sm btn-primary" data-kid-save-transfer="${esc(kid.id)}">🐷 Put Into Wish Goal</button>`
                        : `<button class="btn btn-sm btn-secondary" data-kid-add-purchase="${esc(kid.id)}|${esc(cat.id)}">+ Log Purchase</button>`
                      }
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Step 3: Saving for Things I Want (Wish Goals & Savings Jars) -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🐷 Step 3: Saving for Things I Want</h3>
              <p class="card-subtitle">
                Available in Savings Bucket: <strong class="tabular" style="color:var(--pine);">${fmtMoney(ks.availableSavingsToAssign)}</strong> ·
                Total saved in active wishes: <strong class="tabular">${fmtMoney(ks.totalSavedInGoals)}</strong>
              </p>
            </div>
            ${canEdit ? `
              <div class="row">
                ${activeWishGoals.length > 0 ? `<button class="btn btn-sm btn-secondary" data-kid-save-transfer="${esc(kid.id)}">🐷 Move Savings</button>` : ''}
                <button class="btn btn-sm btn-primary" data-kid-add-wish="${esc(kid.id)}">+ Add Something I Want</button>
              </div>
            ` : ''}
          </div>

          ${ks.kb.savingsGoals.length === 0
            ? `<div class="empty-state">
                What is something fun you want to save up for? Add a wish item (like headphones, sneakers, art supplies, or a game) and watch your savings jar fill up!
                ${canEdit ? `<div style="margin-top:10px;"><button class="btn btn-sm btn-primary" data-kid-add-wish="${esc(kid.id)}">+ Add My First Wish Goal</button></div>` : ''}
              </div>`
            : `<div class="grid grid-2">
                ${[...activeWishGoals, ...purchasedWishGoals].map((g) => {
                  const pct = g.targetAmount > 0 ? Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100)) : 0;
                  const toGo = Math.max(0, roundMoney(g.targetAmount - g.savedAmount));
                  const isReady = !g.purchased && toGo <= 0;
                  const periodsToGo = !g.purchased && toGo > 0 && ks.savingsPlanned > 0
                    ? Math.ceil(toGo / ks.savingsPlanned)
                    : null;
                  const unitWord = ks.kb.periodType === 'weekly' ? 'week' : (ks.kb.periodType === 'biweekly' ? 'pay period' : 'month');
                  return `
                    <div class="kid-wish-card ${g.purchased ? 'is-purchased' : (isReady ? 'is-ready' : '')}">
                      <div class="row-between">
                        <div class="row" style="gap:10px;">
                          <span style="font-size:1.55rem;">${esc(g.icon || '✨')}</span>
                          <div>
                            <div class="row" style="gap:6px;">
                              <strong style="font-size:0.98rem;">${esc(g.title)}</strong>
                              ${g.purchased ? `<span class="badge badge-sage">🎉 Bought!</span>` : (isReady ? `<span class="badge badge-pine">✓ Ready to Buy!</span>` : '')}
                            </div>
                            ${g.notes ? `<div style="font-size:0.78rem;color:var(--text-secondary);">${esc(g.notes)}</div>` : ''}
                          </div>
                        </div>
                        ${canEdit ? `
                          <div class="row" style="gap:4px;">
                            <button class="icon-btn" data-kid-edit-wish="${esc(kid.id)}|${esc(g.id)}" title="Edit wish">✎</button>
                            <button class="icon-btn" data-kid-del-wish="${esc(kid.id)}|${esc(g.id)}" title="Delete wish">✕</button>
                          </div>
                        ` : ''}
                      </div>

                      <div class="row-between tabular" style="font-size:0.86rem;">
                        <span>Saved: <strong>${fmtMoney(g.savedAmount)}</strong></span>
                        <span style="color:var(--text-secondary);">Price: <strong>${fmtMoney(g.targetAmount)}</strong> (${pct}%)</span>
                      </div>
                      <div class="meter-track">
                        <div class="meter-fill ${g.purchased || isReady ? 'sage' : 'ochre'}" style="width:${pct}%;"></div>
                      </div>

                      <div class="row-between" style="font-size:0.78rem;color:var(--text-secondary);">
                        <span>
                          ${g.purchased
                            ? `Achieved${g.purchasedAt ? ` on ${g.purchasedAt}` : ''}!`
                            : isReady
                              ? 'You saved the full price!'
                              : `${fmtMoney(toGo)} to go${periodsToGo ? ` · ~${periodsToGo} ${unitWord}${periodsToGo === 1 ? '' : 's'} at ${fmtMoney(ks.savingsPlanned)}/${unitWord}` : ''}`
                          }
                        </span>
                        ${canEdit && !g.purchased ? `
                          <div class="row" style="gap:6px;">
                            ${isReady
                              ? `<button class="btn btn-sm btn-primary" data-kid-buy-wish="${esc(kid.id)}|${esc(g.id)}">🎉 Mark Purchased</button>`
                              : `<button class="btn btn-sm btn-primary" data-kid-save-transfer="${esc(kid.id)}|${esc(g.id)}">+ Add Savings</button>`
                            }
                          </div>
                        ` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>

        <!-- Step 4: Purchase Log & Spending Diary -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🧾 Purchases &amp; Spending Diary</h3>
              <p class="card-subtitle">
                ${ks.kb.purchases.length} purchase${ks.kb.purchases.length === 1 ? '' : 's'} this period ·
                Needs: <strong class="tabular">${fmtMoney(ks.needsSpent)}</strong> · Wants: <strong class="tabular">${fmtMoney(ks.wantsSpent)}</strong>
              </p>
            </div>
            <div class="row">
              <div class="tabs" style="margin:0;">
                <button class="tab-btn ${purchaseFilter === 'all' ? 'active' : ''}" data-kid-purchase-filter="all">All</button>
                <button class="tab-btn ${purchaseFilter === 'need' ? 'active' : ''}" data-kid-purchase-filter="need">Needs</button>
                <button class="tab-btn ${purchaseFilter === 'want' ? 'active' : ''}" data-kid-purchase-filter="want">Wants</button>
              </div>
              ${canEdit ? `<button class="btn btn-sm btn-primary" data-kid-add-purchase="${esc(kid.id)}">+ Log Purchase</button>` : ''}
            </div>
          </div>

          ${visiblePurchases.length === 0
            ? `<div class="empty-state">No purchases logged yet for this period. Whenever you buy groceries, hygiene items, or clothes, log them here to see how much is left in each bucket!</div>`
            : `<div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Item</th>
                      <th>Bucket</th>
                      <th>Need / Want</th>
                      <th>Cost</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    ${visiblePurchases.map((p) => {
                      const cat = catMap[p.categoryId];
                      return `
                        <tr>
                          <td class="tabular" style="white-space:nowrap;font-size:0.84rem;color:var(--text-secondary);">${esc(p.date || '')}</td>
                          <td>
                            <div style="font-weight:600;">${esc(p.title)}</div>
                            ${p.reflection ? `<div style="font-size:0.76rem;color:var(--text-muted);">“${esc(p.reflection)}”</div>` : ''}
                          </td>
                          <td>${cat ? `<span class="badge badge-neutral">${esc(cat.icon)} ${esc(cat.name)}</span>` : '<span class="badge badge-neutral">Other</span>'}</td>
                          <td><span class="badge ${p.needOrWant === 'want' ? 'badge-ochre' : 'badge-sage'}">${p.needOrWant === 'want' ? '✨ Want' : '✅ Need'}</span></td>
                          <td class="tabular" style="font-weight:700;color:var(--terracotta);">-${fmtMoney(p.amount)}</td>
                          <td style="white-space:nowrap;">
                            ${canEdit ? `
                              <button class="icon-btn" data-kid-edit-purchase="${esc(kid.id)}|${esc(p.id)}" title="Edit">✎</button>
                              <button class="icon-btn" data-kid-del-purchase="${esc(kid.id)}|${esc(p.id)}" title="Delete">✕</button>
                            ` : ''}
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>`
          }
        </section>

        ${ks.kb.periodHistory.length > 0 ? `
          <section class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">📚 Past Budget Periods</h3>
                <p class="card-subtitle">Track how ${esc(kid.name)}’s budgeting habits grow over time.</p>
              </div>
            </div>
            <div class="item-list">
              ${ks.kb.periodHistory.slice(0, 6).map((h) => `
                <div class="item-row">
                  <div>
                    <div class="item-title">${esc(h.startedAt)} → ${esc(h.endedAt)} <span class="badge badge-neutral">${getPeriodLabel(h.periodType)}</span></div>
                    <div class="item-meta">Budget: ${fmtMoney(h.allowanceAmount)} · Spent: ${fmtMoney(h.totalSpent)} · Saved to Wishes: ${fmtMoney(h.totalSavedToGoals)}</div>
                  </div>
                  ${h.rolledOver > 0 ? `<span class="badge badge-sage">+${fmtMoney(h.rolledOver)} rolled to savings</span>` : `<span class="badge badge-neutral">Completed</span>`}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  }

  function renderFinancesView() {
    ensureBudgetSchema(appState.data);
    const viewerIsParent = canManageParentBudget();
    const activeTab = viewerIsParent ? (appState.budgetTab === 'kids' ? 'kids' : 'parents') : 'kids';
    const kids = getChildMembers();
    const pb = viewerIsParent ? computeParentBudgetSummary(appState.budgetMonth) : null;

    return `
      <div class="stack">
        ${viewerIsParent ? `
          <div class="budget-mode-switcher" role="tablist" aria-label="Budget Planner Mode">
            <button type="button" role="tab" aria-selected="${activeTab === 'parents'}" class="budget-mode-card parents-mode ${activeTab === 'parents' ? 'active' : ''}" data-budget-tab="parents">
              <div class="budget-mode-icon">💼</div>
              <div style="min-width:0;flex:1;">
                <div class="budget-mode-title">
                  <span>Parents Budget Planner</span>
                  ${pb ? `<span class="badge ${pb.netCashFlow >= 0 ? 'badge-indigo' : 'badge-danger'} tabular">${fmtSignedMoney(pb.netCashFlow)}</span>` : ''}
                </div>
                <div class="budget-mode-desc">Real-life monthly income, 50/30/20 categories, bills, expenses &amp; sinking funds</div>
              </div>
            </button>
            <button type="button" role="tab" aria-selected="${activeTab === 'kids'}" class="budget-mode-card kids-mode ${activeTab === 'kids' ? 'active' : ''}" data-budget-tab="kids">
              <div class="budget-mode-icon">🎒</div>
              <div style="min-width:0;flex:1;">
                <div class="budget-mode-title">
                  <span>Kids Budget Planner</span>
                  <span class="badge badge-pine">${kids.length} kid${kids.length === 1 ? '' : 's'}</span>
                </div>
                <div class="budget-mode-desc">Enter kid budget amounts &amp; teach groceries, personal hygiene, clothes &amp; saving for wants</div>
              </div>
            </button>
          </div>
        ` : ''}

        ${activeTab === 'parents' && viewerIsParent ? renderParentsBudgetView() : renderKidsBudgetView()}
      </div>
    `;
  }

  /* =========================
     VIEW 7: Profiles & Access Control
     ========================= */

  function renderAccessView() {
    const adminName = getAdminName();
    const adminHasPin = Boolean(appState.data.auth?.admin?.pinHash);

    if (!isAdmin()) {
      const me = currentMember();
      if (!me) return '';
      const hasPin = Boolean(appState.data.auth?.memberPins?.[me.id]);
      const partnerCardHtml = renderPartnerLinkCard(me);
      return `
        <div class="stack">
          <div class="grid grid-2">
            <section class="card">
              <div class="card-header">
                <div class="row" style="gap:12px;">
                  ${renderMemberAvatar(me, {
                    size: 'lg',
                    editable: true,
                    editAttrs: `data-edit-avatar="${esc(me.id)}"`,
                    editTitle: 'Change my main profile avatar',
                  })}
                  <div>
                    <h2 class="card-title">${esc(me.name)}</h2>
                    <p class="card-subtitle">${esc(me.role)}</p>
                  </div>
                </div>
                <span class="badge ${me.memberCategory === 'Child' ? 'badge-terracotta' : 'badge-pine'}">${esc(getMemberCategoryBadge(me))}</span>
              </div>
              <div class="stack" style="gap:12px;">
                <p style="margin:0;font-size:0.9rem;color:var(--text-secondary);">
                  Your personal PIN is currently <strong>${hasPin ? 'active' : 'not set'}</strong>. Use it to sign into your profile on any family device.
                </p>
                <div class="row">
                  <button class="btn btn-primary" data-open-change-pin>🔑 Change My PIN</button>
                  <button class="btn btn-secondary" data-edit-avatar="${esc(me.id)}">📷 Change Avatar</button>
                  <button class="btn btn-secondary" data-edit-member="${esc(me.id)}">✎ Edit My Profile</button>
                  <button class="btn btn-secondary" data-sign-out>⇄ Switch Profile / Sign Out</button>
                </div>
              </div>
            </section>

            <section class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">Your Personal Access Scope</h2>
                  <p class="card-subtitle">Keeps everyone’s household data accurate and protected.</p>
                </div>
              </div>
              <div class="item-list">
                <div class="item-row">
                  <div>
                    <div class="item-title">✓ What You Can Update</div>
                    <div class="item-meta">Your own profile details, responsibilities, obligations, personal needs, self-added tasks, checking off your assigned chores, your goals, your budget planner, redeeming your own points, and logging your own care &amp; emotional exchanges.</div>
                  </div>
                </div>
                <div class="item-row">
                  <div>
                    <div class="item-title">🔒 Protected by ${esc(adminName)}</div>
                    <div class="item-meta">Editing other members’ profiles, assigning chores to others, managing the reward catalog, fulfilling/refunding redemptions, household settings, backups, and resetting member PINs.</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
          ${partnerCardHtml}
        </div>
      `;
    }

    return `
      <div class="stack">
        <div class="grid grid-2">
          <section class="card">
            <div class="card-header">
              <div class="row" style="gap:12px;">
                ${renderAdminAvatar({
                  size: 'lg',
                  dark: true,
                  editable: true,
                  editAttrs: 'data-edit-admin-avatar',
                  editTitle: 'Change Admin profile avatar',
                })}
                <div>
                  <h2 class="card-title">${esc(adminName)}</h2>
                  <p class="card-subtitle">Full control over every member profile, chore, reward, financial entry &amp; setting.</p>
                </div>
              </div>
              <span class="badge badge-ochre">Admin Profile</span>
            </div>
            <div class="form-grid">
              <div class="field">
                <label for="set-admin-name">Admin Profile Display Name</label>
                <input id="set-admin-name" class="input" value="${esc(adminName)}" placeholder="e.g., Household Admin or Kadee (Admin)" />
              </div>
              <div class="row">
                <button class="btn btn-primary" data-save-admin-name>Save Admin Name</button>
                <button class="btn btn-secondary" data-edit-admin-avatar>📷 Admin Avatar</button>
                <button class="btn btn-secondary" data-open-change-pin>🔑 ${adminHasPin ? 'Change Admin PIN' : 'Set Admin PIN'}</button>
                <button class="btn btn-secondary" data-sign-out>⇄ Switch Profile / Sign Out</button>
              </div>
            </div>
          </section>

          <section class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">How Profile Access Works</h2>
                <p class="card-subtitle">Clear boundaries across every device on your local network.</p>
              </div>
            </div>
            <div class="item-list">
              <div class="item-row">
                <div>
                  <div class="item-title">🛡️ Admin Profile (${esc(adminName)})</div>
                  <div class="item-meta">Controls all household info: add/edit/remove members, assign chores to anyone, manage rewards, approve redemptions, adjust any entry, manage backups, access mutually linked Knot &amp; Weave spaces, and set or reset any member’s PIN.</div>
                </div>
              </div>
              <div class="item-row">
                <div>
                  <div class="item-title">👤 Personal Member Profiles</div>
                  <div class="item-meta">Each member signs into their own profile with their personal PIN. Adult · Parent / Guardian profiles can mutually select one another as partners to unlock their private Knot &amp; Weave (hidden from all other members).</div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Personal Member Profiles &amp; PINs</h2>
              <p class="card-subtitle">Manage sign-in access, Adult/Child roles, and partner links for ${esc(appState.data.familyName)}.</p>
            </div>
            <button class="btn btn-sm btn-primary" data-action="add-member">+ Add Member</button>
          </div>
          ${appState.data.members.length === 0
            ? `<div class="empty-state">No member profiles yet. Add your first family member above.</div>`
            : `<div class="item-list">
                ${appState.data.members.map((m) => {
                  const hasPin = Boolean(appState.data.auth?.memberPins?.[m.id]);
                  const mutual = getMutualPartnerFor(m.id);
                  const pending = !mutual && m.partnerSelectionId ? getMemberById(m.partnerSelectionId) : null;
                  return `
                    <div class="item-row">
                      <div class="row" style="gap:12px;">
                        ${renderMemberAvatar(m, {
                          editable: true,
                          editAttrs: `data-edit-avatar="${esc(m.id)}"`,
                          editTitle: `Change ${m.name}’s main profile avatar`,
                        })}
                        <div>
                          <div class="row" style="gap:6px;">
                            <span class="item-title">${esc(m.name)}</span>
                            <span class="badge ${m.memberCategory === 'Child' ? 'badge-terracotta' : 'badge-pine'}">${esc(getMemberCategoryBadge(m))}</span>
                            <span class="badge ${hasPin ? 'badge-sage' : 'badge-ochre'}">${hasPin ? '🔒 PIN Active' : '✨ Needs Setup'}</span>
                            ${mutual ? `<span class="badge badge-rose">💞 Partner: ${esc(mutual.name)}</span>` : ''}
                            ${pending ? `<span class="badge badge-neutral">⏳ Selected: ${esc(pending.name)}</span>` : ''}
                          </div>
                          <div class="item-meta">${esc(m.role)} · Can edit only their own profile</div>
                        </div>
                      </div>
                      <div class="row">
                        <button class="btn btn-sm btn-secondary" data-edit-avatar="${esc(m.id)}">📷 Avatar</button>
                        <button class="btn btn-sm btn-secondary" data-admin-set-pin="${esc(m.id)}">🔑 ${hasPin ? 'Reset PIN' : 'Set PIN'}</button>
                        ${hasPin ? `<button class="btn btn-sm btn-ghost" data-admin-clear-pin="${esc(m.id)}">Clear PIN</button>` : ''}
                        <button class="btn btn-sm btn-secondary" data-open-member="${esc(m.id)}">Open Profile</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>
      </div>
    `;
  }

  /* =========================
     VIEW 7B: Hidden Partner Sanctuary (Mutually Linked Partners & Admin Only)
     ========================= */

  function renderPartnersView() {
    const pairs = getAccessiblePartnerPairs();
    if (pairs.length === 0) return '';

    if (!appState.selectedPartnerPairKey || !pairs.some((p) => p.pairKey === appState.selectedPartnerPairKey)) {
      appState.selectedPartnerPairKey = pairs[0].pairKey;
    }
    const pair = pairs.find((p) => p.pairKey === appState.selectedPartnerPairKey) || pairs[0];
    const [mA, mB] = pair.members;
    const pm = computePartnerSpaceMetrics(pair.pairKey, mA, mB);
    const space = pm.space;

    const PARTNER_ARIA_URL = 'https://aria.bonded.me/';
    const slGame = normalizeSexLifeSchema(space, pair.pairKey);

    // Live context strings for Dashboard Icon Launcher buttons
    const viewerMem = !isAdmin() && currentMemberId()
      ? (pair.members.find((m) => m.id === currentMemberId()) || mA)
      : mA;
    const otherMem = pair.members.find((m) => m.id !== viewerMem.id) || mB;
    const otherVibe = getMemberLiveStatus(pair.pairKey, otherMem.id);
    const otherFirst = otherMem.name.split(' ')[0];
    let vibeStatusText = `${(space.alerts || []).length} alert${(space.alerts || []).length === 1 ? '' : 's'}`;
    if (typeof otherVibe.horniness === 'number') {
      const hInfo = getHorninessInfo(otherVibe.horniness);
      vibeStatusText = `${otherFirst}: ${hInfo.emoji} ${otherVibe.horniness}/10 · ${(space.alerts || []).length} alerts`;
    } else if (otherVibe.mood) {
      vibeStatusText = `${otherFirst}: ${otherVibe.moodEmoji} ${otherVibe.mood}`;
    }

    const todayQa = ensureTodayQaEntry(pair.pairKey, mA, mB);
    const qaHasViewer = Boolean(todayQa.answers?.[viewerMem.id]?.answer);
    const qaHasOther = Boolean(todayQa.answers?.[otherMem.id]?.answer);
    const qaStatusText = qaHasViewer && qaHasOther
      ? '✓ Both answered today'
      : qaHasOther
        ? `✨ ${otherFirst} answered!`
        : qaHasViewer
          ? `Waiting on ${otherFirst}`
          : 'Today’s prompt ready';

    const dashboardModules = [
      {
        id: 'vibe',
        artKey: 'vibe',
        emoji: '🔥',
        title: 'Live Mood & Alerts',
        shortTitle: 'Mood & Alerts',
        subtitle: 'Mood, horniness & Poke/Purr buzzes',
        statusText: vibeStatusText,
        badgeClass: 'badge-rose',
      },
      {
        id: 'qa',
        artKey: 'qa',
        emoji: '💬',
        title: 'Daily Random Q&A',
        shortTitle: 'Daily Q&A',
        subtitle: 'Fresh daily couple prompt & history',
        statusText: qaStatusText,
        badgeClass: qaHasOther ? 'badge-sage' : 'badge-plum',
      },
      {
        id: 'sexlife',
        artKey: null,
        isSexLifeIcon: true,
        emoji: '🎲',
        title: 'SEX LIFE Game',
        shortTitle: 'SEX LIFE',
        subtitle: 'Kinky board game with avatar pieces',
        statusText: `${pm.sexLifeAchievementsCount} unlocked · Rd ${slGame.round}`,
        badgeClass: 'badge-ochre',
      },
      {
        id: 'moments',
        artKey: 'moments',
        emoji: '💞',
        title: 'Intimate Moments',
        shortTitle: 'Moments',
        subtitle: 'Romantic & sexual connection log',
        statusText: `${pm.logsCount} logged`,
        badgeClass: 'badge-rose',
      },
      {
        id: 'vault',
        artKey: 'vault',
        emoji: '🔒',
        title: 'Private Media Vault',
        shortTitle: 'Vault',
        subtitle: 'Private photos, videos & shoots',
        statusText: `${pm.mediaCount} items · ${pm.shootsCount} shoots`,
        badgeClass: 'badge-plum',
      },
      {
        id: 'notes',
        artKey: 'notes',
        emoji: '💌',
        title: 'Love Notes & Tokens',
        shortTitle: 'Notes & Tokens',
        subtitle: 'Affirmations & redeemable tokens',
        statusText: `${pm.notesCount} notes · ${pm.tokensAvailableTotal}🎟️`,
        badgeClass: 'badge-ochre',
      },
      {
        id: 'checkins',
        artKey: 'checkins',
        emoji: '✨',
        title: 'Pulse Check-Ins',
        shortTitle: 'Check-Ins',
        subtitle: 'Trust, happiness, love & intimacy',
        statusText: `${pm.checkInsCount} check-in${pm.checkInsCount === 1 ? '' : 's'}`,
        badgeClass: 'badge-indigo',
      },
      {
        id: 'wishes',
        artKey: 'wishes',
        emoji: '🌙',
        title: 'Wishes & Boundaries',
        shortTitle: 'Wishes',
        subtitle: 'Desires, ideas & comfort limits',
        statusText: `${pm.wishesOpen} open · ${pm.wishesEnjoyed} enjoyed`,
        badgeClass: 'badge-rose',
      },
      {
        id: 'scale',
        artKey: 'scale',
        emoji: '⚖️',
        title: 'Intimate Care Scale',
        shortTitle: 'Care Scale',
        subtitle: 'Mutual initiation & effort balance',
        statusText: `${pm.aCarePoints} vs ${pm.bCarePoints} pts`,
        badgeClass: 'badge-plum',
      },
      {
        id: 'partners',
        artKey: 'partners',
        emoji: '💗',
        title: 'Partner Bond Meters',
        shortTitle: 'Bond Meters',
        subtitle: 'Individual Trust, Happiness & Love',
        statusText: `Bond ${pm.overall !== null ? `${pm.overall}%` : '—'}`,
        badgeClass: 'badge-sage',
      },
      {
        id: 'aria',
        artKey: 'aria',
        emoji: '✨',
        title: 'Aria (Bonded)',
        shortTitle: 'Aria',
        subtitle: 'Embedded private AI companion',
        statusText: 'AI Companion',
        badgeClass: 'badge-indigo',
      },
    ];

    const validModuleIds = new Set(dashboardModules.map((m) => m.id));
    const activeModuleId = appState.partnerModule && validModuleIds.has(appState.partnerModule)
      ? appState.partnerModule
      : null;

    function renderModuleThumbHtml(mod) {
      if (mod.isSexLifeIcon) {
        const srcA = getMemberSanctuaryAvatar(pair.pairKey, mA.id);
        const srcB = getMemberSanctuaryAvatar(pair.pairKey, mB.id);
        if (isValidAvatarSrc(srcA) && isValidAvatarSrc(srcB)) {
          return `
            <div class="kw-launcher-sexlife-pair">
              <img src="${esc(srcA)}" alt="${esc(mA.name)}" class="kw-launcher-pair-img" />
              <span class="kw-launcher-vs-badge" aria-hidden="true">🎲</span>
              <img src="${esc(srcB)}" alt="${esc(mB.name)}" class="kw-launcher-pair-img" />
            </div>
          `;
        }
        return `<div class="kw-launcher-fallback-emoji" aria-hidden="true">🎲</div>`;
      }
      const art = KW_MODULE_ARTWORK[mod.artKey];
      if (!art) return `<div class="kw-launcher-fallback-emoji" aria-hidden="true">${mod.emoji}</div>`;
      return `<img src="${esc(art.src)}" alt="${esc(mod.title)}" class="kw-launcher-icon-img" />`;
    }

    function renderQuickPillThumb(mod) {
      if (mod.isSexLifeIcon) {
        return `<span class="kw-quick-emoji" aria-hidden="true">🎲</span>`;
      }
      const art = KW_MODULE_ARTWORK[mod.artKey];
      if (!art) return `<span class="kw-quick-emoji" aria-hidden="true">${mod.emoji}</span>`;
      return `<img src="${esc(art.src)}" alt="" class="kw-quick-thumb" />`;
    }

    let activeModuleHtml = '';

    if (activeModuleId === 'vibe') {
      activeModuleHtml = renderPartnerVibeAndAlertCard(pair, mA, mB);
    } else if (activeModuleId === 'qa') {
      activeModuleHtml = renderDailyQaCard(pair, mA, mB);
    } else if (activeModuleId === 'scale') {
      activeModuleHtml = `
        <section class="card scale-card intimacy">
          <div class="kw-module-header">
            <div class="kw-module-header-main">
              <div>
                <div class="row" style="gap:8px;flex-wrap:wrap;">
                  <h3 class="card-title" style="margin:0;">⚖️ Partner Initiation &amp; Intimate Care Scale</h3>
                  <span class="badge badge-rose">Private Balance</span>
                </div>
                <p class="card-subtitle" style="margin-top:4px;">Measures mutual initiation, affectionate notes, and fulfilling each other’s wishes.</p>
              </div>
              <div class="kw-module-header-actions">
                <button type="button" class="btn btn-sm btn-rose" data-partner-moment="${esc(pair.pairKey)}">+ Log Moment</button>
                <button type="button" class="btn btn-sm btn-secondary" data-partner-note="${esc(pair.pairKey)}">💌 + Love Note</button>
                <button type="button" class="btn btn-sm btn-secondary" data-partner-wish="${esc(pair.pairKey)}">🌙 + Wish</button>
              </div>
            </div>
            ${renderKwModuleArt('scale')}
          </div>
          <div class="scale-svg-wrap">
            ${renderBalanceScaleSvg({
              leftLabel: mA.name.split(' ')[0],
              leftDisplay: `${pm.aCarePoints} pts`,
              rightLabel: mB.name.split(' ')[0],
              rightDisplay: `${pm.bCarePoints} pts`,
              leftValue: pm.aCarePoints,
              rightValue: pm.bCarePoints,
              leftColor: mA.color || '#9c4a5b',
              rightColor: mB.color || '#6d597a',
            })}
          </div>
          <p style="margin:8px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center;">
            ${!pm.hasData
              ? 'Log your first intimate moment, pulse check-in, or private note to start tracking your mutual balance.'
              : Math.abs(pm.aCarePoints - pm.bCarePoints) <= 2
                ? 'Beautifully balanced mutual initiation and romantic effort between both partners.'
                : pm.aCarePoints > pm.bCarePoints
                  ? `${esc(mA.name)} has been leading more lately — a great moment for ${esc(mB.name)} to surprise them!`
                  : `${esc(mB.name)} has been leading more lately — a great moment for ${esc(mA.name)} to surprise them!`
            }
          </p>
        </section>
      `;
    } else if (activeModuleId === 'partners') {
      activeModuleHtml = `
        <section class="card">
          <div class="kw-module-header">
            <div class="kw-module-header-main">
              <div>
                <h3 class="card-title">💗 Each Partner’s Trust, Happiness &amp; Love</h3>
                <p class="card-subtitle">How your intimate &amp; romantic life attributes to each partner’s wellbeing.</p>
              </div>
              <div class="kw-module-header-actions">
                <button type="button" class="btn btn-sm btn-rose" data-partner-checkin="${esc(pair.pairKey)}">✨ + Pulse Check-In</button>
              </div>
            </div>
            ${renderKwModuleArt('partners')}
          </div>
          <div class="grid grid-2" style="gap:12px;">
            ${renderPartnerMeters(pm.memberA)}
            ${renderPartnerMeters(pm.memberB)}
          </div>
        </section>
      `;
    } else if (activeModuleId === 'moments') {
      activeModuleHtml = `
        <section class="card kw-module-card kw-module-moments">
          <div class="kw-module-header">
            <div class="kw-module-header-main">
              <div>
                <h3 class="card-title">Intimate &amp; Romantic Connection Log</h3>
                <p class="card-subtitle">Nurturing a healthy sexual, romantic, and emotionally close partnership — every entry directly contributes to Trust, Happiness &amp; Love.</p>
              </div>
              <div class="kw-module-header-actions">
                <button type="button" class="btn btn-sm btn-rose" data-partner-moment="${esc(pair.pairKey)}">+ Log Moment</button>
              </div>
            </div>
            ${renderKwModuleArt('moments')}
          </div>
          ${space.logs.length === 0
            ? `<div class="empty-state">No intimate or romantic moments logged yet. Start by recording a meaningful night, date, affection, or conversation together.</div>`
            : `<div class="item-list">
                ${space.logs.map((lg) => {
                  const initLabel = lg.initiator === 'mutual' ? 'Mutual' : getMemberName(lg.initiator);
                  return `
                    <div class="item-row">
                      <div style="flex:1;">
                        <div class="row" style="gap:6px;">
                          <span class="badge badge-rose">${esc(lg.category)}</span>
                          <span class="item-title">${esc(lg.title)}</span>
                          <span class="badge badge-plum">Led by: ${esc(initLabel)}</span>
                        </div>
                        <div class="row" style="gap:6px;margin-top:6px;">
                          <span class="badge badge-indigo">Trust ${lg.trustImpact}/5</span>
                          <span class="badge badge-ochre">Happiness ${lg.happinessImpact}/5</span>
                          <span class="badge badge-rose">Love ${lg.loveImpact}/5</span>
                          <span class="badge badge-plum">Intimacy ${lg.satisfaction}/5</span>
                        </div>
                        <div class="item-meta" style="margin-top:6px;">
                          ${esc(lg.date)}${lg.notes ? ` · ${esc(lg.notes)}` : ''}
                        </div>
                      </div>
                      <button type="button" class="icon-btn" title="Delete moment" data-del-partner-moment="${esc(pair.pairKey)}|${esc(lg.id)}">✕</button>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>
      `;
    } else if (activeModuleId === 'checkins') {
      activeModuleHtml = `
        <section class="card kw-module-card kw-module-checkins">
          <div class="kw-module-header">
            <div class="kw-module-header-main">
              <div>
                <h3 class="card-title">Private Trust, Happiness &amp; Love Check-Ins</h3>
                <p class="card-subtitle">Regular private pulse checks help both partners stay attuned to each other’s needs, desires, and emotional safety.</p>
              </div>
              <div class="kw-module-header-actions">
                <button type="button" class="btn btn-sm btn-rose" data-partner-checkin="${esc(pair.pairKey)}">+ Pulse Check-In</button>
              </div>
            </div>
            ${renderKwModuleArt('checkins')}
          </div>
          ${space.checkIns.length === 0
            ? `<div class="empty-state">No pulse check-ins yet. Each partner can submit a quick 1–10 check-in on Trust, Happiness, Love, and Intimate Fulfillment.</div>`
            : `<div class="item-list">
                ${space.checkIns.map((ci) => {
                  const ciMember = getMemberById(ci.memberId);
                  return `
                  <div class="item-row">
                    <div class="row" style="align-items:flex-start;gap:12px;flex:1;flex-wrap:nowrap;">
                      ${renderSanctuaryAvatar(pair.pairKey, ciMember, { size: 'kw-sm', previewable: true })}
                      <div style="flex:1;min-width:0;">
                        <div class="row" style="gap:6px;">
                          <span class="item-title">${esc(getMemberName(ci.memberId))}</span>
                          <span class="badge badge-neutral">${esc(ci.date)}</span>
                          <span class="badge badge-indigo">Trust ${ci.trust}/10</span>
                          <span class="badge badge-ochre">Happiness ${ci.happiness}/10</span>
                          <span class="badge badge-rose">Love ${ci.love}/10</span>
                          <span class="badge badge-plum">Intimacy ${ci.intimacy}/10</span>
                        </div>
                        ${ci.note ? `<div class="partner-note-quote">“${esc(ci.note)}”</div>` : ''}
                      </div>
                    </div>
                    <button type="button" class="icon-btn" title="Delete check-in" data-del-partner-checkin="${esc(pair.pairKey)}|${esc(ci.id)}">✕</button>
                  </div>
                `;
                }).join('')}
              </div>`
          }
        </section>
      `;
    } else if (activeModuleId === 'wishes') {
      activeModuleHtml = `
        <section class="card kw-module-card kw-module-wishes">
          <div class="kw-module-header">
            <div class="kw-module-header-main">
              <div>
                <h3 class="card-title">Shared Wishes, Preferences &amp; Comfort Boundaries</h3>
                <p class="card-subtitle">A safe, judgment-free list to communicate desires, romantic ideas, turn-ons, and boundaries clearly.</p>
              </div>
              <div class="kw-module-header-actions">
                <button type="button" class="btn btn-sm btn-rose" data-partner-wish="${esc(pair.pairKey)}">+ Add Wish / Idea</button>
              </div>
            </div>
            ${renderKwModuleArt('wishes')}
          </div>
          ${space.wishes.length === 0
            ? `<div class="empty-state">No private wishes or ideas added yet. Share a romantic date idea, intimate wish, preference, or comfort boundary.</div>`
            : `<div class="item-list">
                ${space.wishes.map((w) => {
                  const enjoyed = w.status === 'Enjoyed';
                  return `
                    <div class="item-row ${enjoyed ? 'completed' : ''}">
                      <div class="row" style="align-items:flex-start;flex:1;flex-wrap:nowrap;">
                        <button type="button" class="checkbox-btn ${enjoyed ? 'checked' : ''}" data-toggle-partner-wish="${esc(pair.pairKey)}|${esc(w.id)}" title="${enjoyed ? 'Mark Open' : 'Mark Shared & Enjoyed'}">${enjoyed ? '✓' : ''}</button>
                        <div style="flex:1;min-width:0;">
                          <div class="row" style="gap:6px;">
                            <span class="item-title" style="${enjoyed ? 'text-decoration:line-through;' : ''}">${esc(w.title)}</span>
                            <span class="badge ${w.category.includes('Boundary') ? 'badge-indigo' : 'badge-rose'}">${esc(w.category)}</span>
                            <span class="badge ${enjoyed ? 'badge-sage' : 'badge-ochre'}">${enjoyed ? 'Shared & Enjoyed' : 'Open'}</span>
                          </div>
                          <div class="item-meta">
                            Shared by <strong>${esc(getMemberName(w.authorId))}</strong> · ${esc(w.createdAt)}${w.enjoyedAt ? ` · Enjoyed ${esc(w.enjoyedAt)}` : ''}
                            ${w.notes ? ` · ${esc(w.notes)}` : ''}
                          </div>
                        </div>
                      </div>
                      <button type="button" class="icon-btn" title="Delete wish" data-del-partner-wish="${esc(pair.pairKey)}|${esc(w.id)}">✕</button>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>
      `;
    } else if (activeModuleId === 'vault') {
      const vf = appState.partnerVaultFilter || 'all';
      const forPartnerItems = space.media.filter((m) => m.collection === 'for-partner');
      const togetherVideos = space.media.filter((m) => m.collection === 'together-videos');
      const shoots = space.photoShoots || [];

      function renderMediaCard(item) {
        const isVid = item.kind === 'video';
        const isTogether = item.collection === 'together-videos';
        return `
          <div class="media-card">
            <div class="media-thumb-wrap" data-open-media="${esc(pair.pairKey)}|${esc(item.id)}" role="button" tabindex="0">
              ${isVid
                ? `<video muted playsinline preload="metadata" data-media-id="${esc(item.id)}" data-media-storage="${esc(item.storage || 'idb')}"></video>
                   <div class="media-play-badge"><span class="media-play-circle">▶</span></div>`
                : `<img alt="${esc(item.title)}" data-media-id="${esc(item.id)}" data-media-storage="${esc(item.storage || 'idb')}" />`
              }
              <span class="media-type-chip">${isVid ? '🎬 Video' : '📸 Photo'}</span>
              ${isVid && item.watched ? `<span class="media-watched-chip">✓ Watched</span>` : ''}
            </div>
            <div class="media-card-body">
              <div class="row-between" style="align-items:flex-start;gap:6px;">
                <div class="media-card-title">${esc(item.title)}</div>
                <button type="button" class="icon-btn" style="width:28px;height:28px;font-size:0.78rem;" title="Delete from vault" data-del-partner-media="${esc(pair.pairKey)}|${esc(item.id)}">✕</button>
              </div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">
                ${isTogether
                  ? `Made together · Watch Later · ${esc(item.date)}`
                  : `From <strong>${esc(getMemberName(item.uploadedBy))}</strong> → For <strong>${esc(getMemberName(item.forPartnerId))}</strong> · ${esc(item.date)}`
                }
              </div>
              ${item.caption ? `<div style="font-size:0.81rem;color:var(--text-primary);margin-top:2px;">“${esc(item.caption)}”</div>` : ''}
              <div class="media-card-footer">
                <span style="font-size:0.74rem;color:var(--text-muted);">${fmtBytes(item.fileSize)}</span>
                <div class="row" style="gap:6px;">
                  ${isVid ? `
                    <button type="button" class="btn btn-sm ${item.watched ? 'btn-secondary' : 'btn-ghost'}" data-toggle-media-watched="${esc(pair.pairKey)}|${esc(item.id)}">
                      ${item.watched ? '✓ Watched' : 'Watch Later'}
                    </button>
                  ` : ''}
                  <button type="button" class="btn btn-sm btn-rose" data-open-media="${esc(pair.pairKey)}|${esc(item.id)}">${isVid ? '▶ Watch' : 'View'}</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      const showForPartner = vf === 'all' || vf === 'for-partner';
      const showTogetherVideos = vf === 'all' || vf === 'together-videos';
      const showShoots = vf === 'all' || vf === 'photo-shoots';

      activeModuleHtml = `
        <div class="stack">
          <section class="card kw-module-card kw-module-vault">
            <div class="kw-module-header">
              <div class="kw-module-header-main">
                <div>
                  <h3 class="card-title">🔒 Private Photos &amp; Videos Vault</h3>
                  <p class="card-subtitle">Share private photos &amp; videos for one another, save videos made together to watch later, and organize photo shoots taken together.</p>
                </div>
                <div class="kw-module-header-actions">
                  <button type="button" class="btn btn-sm btn-rose" data-partner-upload-media="${esc(pair.pairKey)}|for-partner">📸 + Photo / Video for Partner</button>
                  <button type="button" class="btn btn-sm btn-secondary" data-partner-upload-media="${esc(pair.pairKey)}|together-videos">🎬 + Video Together</button>
                  <button type="button" class="btn btn-sm btn-secondary" data-partner-photoshoot="${esc(pair.pairKey)}">📷 + Photo Shoot</button>
                </div>
              </div>
              ${renderKwModuleArt('vault')}
            </div>

            <div class="vault-subnav">
              <button type="button" class="vault-pill ${vf === 'all' ? 'active' : ''}" data-partner-vault-filter="all">All Vault (${pm.mediaCount + shoots.length})</button>
              <button type="button" class="vault-pill ${vf === 'for-partner' ? 'active' : ''}" data-partner-vault-filter="for-partner">💝 For One Another (${forPartnerItems.length})</button>
              <button type="button" class="vault-pill ${vf === 'together-videos' ? 'active' : ''}" data-partner-vault-filter="together-videos">🎬 Videos Made Together (${togetherVideos.length})</button>
              <button type="button" class="vault-pill ${vf === 'photo-shoots' ? 'active' : ''}" data-partner-vault-filter="photo-shoots">📷 Photo Shoots Together (${shoots.length})</button>
            </div>

            ${showForPartner ? `
              <div style="margin-bottom:${showTogetherVideos || showShoots ? '22px' : '0'};">
                <div class="row-between" style="margin-bottom:10px;">
                  <div style="font-weight:700;font-size:0.94rem;color:var(--rose);">💝 Photos &amp; Videos for One Another (${forPartnerItems.length})</div>
                  <button type="button" class="btn btn-sm btn-ghost" data-partner-upload-media="${esc(pair.pairKey)}|for-partner">+ Upload</button>
                </div>
                ${forPartnerItems.length === 0
                  ? `<div class="empty-state">No photos or videos uploaded for one another yet. Upload a private surprise photo or video for your partner above.</div>`
                  : `<div class="media-vault-grid">${forPartnerItems.map(renderMediaCard).join('')}</div>`
                }
              </div>
            ` : ''}

            ${showTogetherVideos ? `
              <div style="margin-bottom:${showShoots ? '22px' : '0'};">
                <div class="row-between" style="margin-bottom:10px;">
                  <div style="font-weight:700;font-size:0.94rem;color:var(--plum);">🎬 Videos Made Together — Watch Later (${togetherVideos.length})</div>
                  <button type="button" class="btn btn-sm btn-ghost" data-partner-upload-media="${esc(pair.pairKey)}|together-videos">+ Add Video</button>
                </div>
                ${togetherVideos.length === 0
                  ? `<div class="empty-state">No videos stored to watch together yet. Save private videos you made together so you can watch them anytime.</div>`
                  : `<div class="media-vault-grid">${togetherVideos.map(renderMediaCard).join('')}</div>`
                }
              </div>
            ` : ''}

            ${showShoots ? `
              <div>
                <div class="row-between" style="margin-bottom:10px;">
                  <div style="font-weight:700;font-size:0.94rem;color:var(--indigo);">📷 Photo Shoots Taken Together (${shoots.length} album${shoots.length === 1 ? '' : 's'} · ${pm.shootPhotosCount} photos)</div>
                  <button type="button" class="btn btn-sm btn-ghost" data-partner-photoshoot="${esc(pair.pairKey)}">+ New Photo Shoot</button>
                </div>
                ${shoots.length === 0
                  ? `<div class="empty-state">No photo shoot albums yet. Create a photo shoot album and upload multiple photos you took together!</div>`
                  : `<div class="stack" style="gap:14px;">
                      ${shoots.map((sh) => `
                        <div class="shoot-album-card">
                          <div class="row-between">
                            <div>
                              <div class="row" style="gap:8px;">
                                <span style="font-family:var(--font-serif);font-size:1.05rem;font-weight:700;">${esc(sh.title)}</span>
                                <span class="badge badge-rose">${sh.photos.length} photo${sh.photos.length === 1 ? '' : 's'}</span>
                                <span class="badge badge-neutral">${esc(sh.date)}</span>
                              </div>
                              ${sh.notes ? `<div style="font-size:0.83rem;color:var(--text-secondary);margin-top:4px;">${esc(sh.notes)}</div>` : ''}
                            </div>
                            <div class="row">
                              <button type="button" class="btn btn-sm btn-secondary" data-partner-add-shoot-photos="${esc(pair.pairKey)}|${esc(sh.id)}">+ Add Photos</button>
                              <button type="button" class="icon-btn" title="Delete photo shoot album" data-del-partner-shoot="${esc(pair.pairKey)}|${esc(sh.id)}">✕</button>
                            </div>
                          </div>
                          ${sh.photos.length === 0
                            ? `<div class="empty-state" style="padding:14px;">No photos in this album yet.</div>`
                            : `<div class="shoot-thumbs-grid">
                                ${sh.photos.map((p, idx) => `
                                  <button type="button" class="shoot-thumb-btn" data-open-shoot-photo="${esc(pair.pairKey)}|${esc(sh.id)}|${idx}" title="Open photo ${idx + 1}">
                                    <img alt="${esc(sh.title)} #${idx + 1}" data-media-id="${esc(p.id)}" data-media-storage="${esc(p.storage || 'idb')}" />
                                  </button>
                                `).join('')}
                              </div>`
                          }
                        </div>
                      `).join('')}
                    </div>`
                }
              </div>
            ` : ''}
          </section>
        </div>
      `;
    } else if (activeModuleId === 'notes') {
      const nf = appState.partnerNotesFilter || 'all';
      const filteredNotes = space.notes.filter((nt) => {
        if (nf === 'available-tokens') return Boolean(nt.token && (Number(nt.token.usesRemaining) || 0) > 0);
        if (nf === 'redeemed-tokens') return Boolean(nt.token && Array.isArray(nt.token.redemptions) && nt.token.redemptions.length > 0);
        if (nf === 'notes-only') return !nt.token;
        return true;
      });

      activeModuleHtml = `
        <section class="card kw-module-card kw-module-notes">
          <div class="kw-module-header">
            <div class="kw-module-header-main">
              <div>
                <h3 class="card-title">💌 Private Love Notes &amp; Redeemable Action Tokens</h3>
                <p class="card-subtitle">Share private affirmations and attach redeemable action tokens with preassigned actions your partner can cash in anytime.</p>
              </div>
              <div class="kw-module-header-actions">
                <button type="button" class="btn btn-sm btn-secondary" data-partner-note="${esc(pair.pairKey)}">💌 + Love Note</button>
                <button type="button" class="btn btn-sm btn-rose" data-partner-token-note="${esc(pair.pairKey)}">🎟️ + Give Action Token</button>
              </div>
            </div>
            ${renderKwModuleArt('notes')}
          </div>

          <div class="token-wallet-bar">
            <div class="token-wallet-pill">
              <div class="row" style="gap:12px;flex-wrap:nowrap;">
                ${renderSanctuaryAvatar(pair.pairKey, mA, { size: 'kw-md', previewable: true })}
                <div>
                  <div style="font-weight:700;font-size:0.9rem;">${esc(mA.name)}’s Token Wallet</div>
                  <div style="font-size:0.76rem;color:var(--text-secondary);">${pm.tokensPendingA > 0 ? `${pm.tokensPendingA} redeemed awaiting fulfillment` : 'Ready to redeem anytime'}</div>
                </div>
              </div>
              <span class="badge badge-ochre tabular" style="font-size:0.84rem;">🎟️ ${pm.tokensAvailableA} left</span>
            </div>
            <div class="token-wallet-pill">
              <div class="row" style="gap:12px;flex-wrap:nowrap;">
                ${renderSanctuaryAvatar(pair.pairKey, mB, { size: 'kw-md', previewable: true })}
                <div>
                  <div style="font-weight:700;font-size:0.9rem;">${esc(mB.name)}’s Token Wallet</div>
                  <div style="font-size:0.76rem;color:var(--text-secondary);">${pm.tokensPendingB > 0 ? `${pm.tokensPendingB} redeemed awaiting fulfillment` : 'Ready to redeem anytime'}</div>
                </div>
              </div>
              <span class="badge badge-ochre tabular" style="font-size:0.84rem;">🎟️ ${pm.tokensAvailableB} left</span>
            </div>
          </div>

          <div class="vault-subnav">
            <button type="button" class="vault-pill ${nf === 'all' ? 'active' : ''}" data-partner-notes-filter="all">All (${space.notes.length})</button>
            <button type="button" class="vault-pill ${nf === 'available-tokens' ? 'active' : ''}" data-partner-notes-filter="available-tokens">🎟️ Available Tokens (${pm.tokensAvailableTotal})</button>
            <button type="button" class="vault-pill ${nf === 'redeemed-tokens' ? 'active' : ''}" data-partner-notes-filter="redeemed-tokens">✨ Redeemed History</button>
            <button type="button" class="vault-pill ${nf === 'notes-only' ? 'active' : ''}" data-partner-notes-filter="notes-only">💌 Notes Only</button>
          </div>

          ${filteredNotes.length === 0
            ? `<div class="empty-state">${space.notes.length === 0 ? 'No private notes or action tokens yet. Send a love note or attach a redeemable action token above!' : 'No entries match this filter.'}</div>`
            : `<div class="item-list">
                ${filteredNotes.map((nt) => {
                  const recipientId = nt.recipientId || (nt.authorId === mA.id ? mB.id : mA.id);
                  const tk = nt.token || null;
                  const usesLeft = tk ? (Number(tk.usesRemaining) || 0) : 0;
                  const canRedeem = Boolean(tk && usesLeft > 0 && (isAdmin() || currentMemberId() === recipientId));
                  const redemptions = tk && Array.isArray(tk.redemptions) ? tk.redemptions : [];

                  const authorMem = getMemberById(nt.authorId);
                  return `
                    <div class="item-row">
                      <div class="row" style="align-items:flex-start;gap:12px;flex:1;flex-wrap:nowrap;">
                        ${renderSanctuaryAvatar(pair.pairKey, authorMem, { size: 'kw-sm', previewable: true })}
                        <div style="flex:1;min-width:0;">
                          <div class="row" style="gap:6px;">
                            <span class="item-title">From ${esc(getMemberName(nt.authorId))} → ${esc(getMemberName(recipientId))}</span>
                            <span class="badge ${nt.tag === 'Trust' ? 'badge-indigo' : nt.tag === 'Desire' ? 'badge-plum' : nt.tag === 'Gratitude' ? 'badge-ochre' : 'badge-rose'}">${esc(nt.tag)}</span>
                            <span class="badge badge-neutral">${esc(nt.date)}</span>
                            ${tk ? `<span class="badge badge-ochre">🎟️ Includes Action Token</span>` : ''}
                          </div>
                          <div class="partner-note-quote" style="margin-top:8px;">“${esc(nt.message)}”</div>

                        ${tk ? `
                          <div class="action-token-ticket ${usesLeft === 0 ? 'depleted' : ''}">
                            <div class="action-token-head">
                              <div>
                                <div class="row" style="gap:6px;">
                                  <span class="badge badge-ochre">🎟️ ACTION TOKEN</span>
                                  <span class="badge ${usesLeft > 0 ? 'badge-rose' : 'badge-neutral'} tabular">${usesLeft} of ${tk.totalUses} use${tk.totalUses === 1 ? '' : 's'} remaining</span>
                                  ${tk.expiresOn ? `<span class="badge badge-neutral">Expires ${esc(tk.expiresOn)}</span>` : ''}
                                </div>
                                <div class="action-token-title" style="margin-top:4px;">${esc(tk.actionTitle)}</div>
                                ${tk.details ? `<div style="font-size:0.8rem;color:var(--text-secondary);margin-top:2px;">${esc(tk.details)}</div>` : ''}
                              </div>
                              <div>
                                ${canRedeem
                                  ? `<button type="button" class="btn btn-sm btn-rose" data-redeem-partner-token="${esc(pair.pairKey)}|${esc(nt.id)}">✨ Redeem Token</button>`
                                  : usesLeft > 0
                                    ? `<span class="badge badge-neutral">Redeemable by ${esc(getMemberName(recipientId))}</span>`
                                    : `<span class="badge badge-sage">All Uses Redeemed</span>`
                                }
                              </div>
                            </div>

                            ${redemptions.length > 0 ? `
                              <div class="action-token-redemptions">
                                ${redemptions.map((rd) => {
                                  const done = rd.status === 'Fulfilled';
                                  return `
                                    <div class="token-redemption-row">
                                      <div>
                                        <strong>${esc(getMemberName(rd.redeemedBy))}</strong> redeemed on ${esc(rd.redeemedAt)}
                                        ${rd.note ? ` · “${esc(rd.note)}”` : ''}
                                        ${done && rd.fulfilledAt ? ` · <span style="color:var(--pine);font-weight:600;">Fulfilled ${esc(rd.fulfilledAt)}</span>` : ''}
                                      </div>
                                      <div>
                                        ${done
                                          ? `<span class="badge badge-sage">✓ Fulfilled</span>`
                                          : `<button type="button" class="btn btn-sm btn-primary" data-fulfill-token-redemption="${esc(pair.pairKey)}|${esc(nt.id)}|${esc(rd.id)}">✓ Mark Action Fulfilled</button>`
                                        }
                                      </div>
                                    </div>
                                  `;
                                }).join('')}
                              </div>
                            ` : ''}
                          </div>
                        ` : ''}
                        </div>
                      </div>
                      <button type="button" class="icon-btn" title="Delete note" data-del-partner-note="${esc(pair.pairKey)}|${esc(nt.id)}">✕</button>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>
      `;
    } else if (activeModuleId === 'sexlife') {
      activeModuleHtml = renderSexLifeTab(pair, mA, mB, pm);
    } else if (activeModuleId === 'aria') {
      const expanded = Boolean(appState.partnerAriaExpanded);
      activeModuleHtml = `
        <section class="card aria-embed-card kw-module-card kw-module-aria ${expanded ? 'is-expanded' : ''}" id="partner-aria-card">
          <div class="aria-embed-toolbar kw-module-header">
            <div class="kw-module-header-main">
              <div style="min-width:0;">
                <div class="row" style="gap:8px;flex-wrap:wrap;">
                  <h3 class="card-title" style="margin:0;">✨ Aria by Bonded</h3>
                  <span class="badge badge-rose">🔒 Private Knot &amp; Weave</span>
                </div>
                <p class="card-subtitle" style="margin-top:3px;">
                  Embedded directly inside Knot &amp; Weave. If your browser restricts sign-in pop-ups or cookies inside the frame, use <strong>Open in New Tab</strong>.
                </p>
              </div>
              <div class="kw-module-header-actions">
                <button type="button" class="btn btn-sm btn-secondary" data-aria-reload title="Reload Aria">↻ Reload</button>
                <button type="button" class="btn btn-sm btn-secondary" data-aria-toggle-expand>${expanded ? '✕ Exit Full View' : '⛶ Expand'}</button>
                <a href="${PARTNER_ARIA_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-rose advice-cta-btn">Open in New Tab ↗</a>
              </div>
            </div>
            ${renderKwModuleArt('aria')}
          </div>
          <div class="aria-embed-frame-wrap">
            <iframe
              id="partner-aria-iframe"
              class="aria-embed-iframe"
              src="${PARTNER_ARIA_URL}"
              title="Aria by Bonded"
              allow="clipboard-read; clipboard-write; microphone; camera; fullscreen"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      `;
    }

    function renderPartnerMeters(stats) {
      const canEditSlot = canEditMember(stats.member.id);
      return `
        <div class="item-row" style="flex-direction:column;align-items:stretch;gap:10px;background:#fff;">
          <div class="row-between">
            <div class="row" style="gap:12px;flex-wrap:nowrap;">
              ${renderSanctuaryAvatar(pair.pairKey, stats.member, {
                size: 'kw-md',
                editable: canEditSlot && !getPermanentSanctuaryAvatar(stats.member),
                previewable: true,
                editAttrs: `data-partner-avatars="${esc(pair.pairKey)}|${esc(stats.member.id)}"`,
                editTitle: `Change ${stats.member.name}’s Knot & Weave avatar`,
              })}
              <div>
                <div style="font-weight:700;">${esc(stats.member.name)}</div>
                <div style="font-size:0.76rem;color:var(--text-muted);">${stats.checkInCount} pulse check-in(s)</div>
              </div>
            </div>
            <span class="badge badge-rose tabular">Overall Bond: ${stats.overall !== null ? `${stats.overall}%` : '—'}</span>
          </div>
          <div class="partner-meter-group">
            <div class="partner-meter-row">
              <div class="partner-meter-label"><span>Trust</span><strong class="tabular">${stats.trust !== null ? `${stats.trust}%` : '—'}</strong></div>
              <div class="meter-track"><div class="meter-fill indigo" style="width:${stats.trust || 0}%;"></div></div>
            </div>
            <div class="partner-meter-row">
              <div class="partner-meter-label"><span>Happiness</span><strong class="tabular">${stats.happiness !== null ? `${stats.happiness}%` : '—'}</strong></div>
              <div class="meter-track"><div class="meter-fill ochre" style="width:${stats.happiness || 0}%;"></div></div>
            </div>
            <div class="partner-meter-row">
              <div class="partner-meter-label"><span>Love</span><strong class="tabular">${stats.love !== null ? `${stats.love}%` : '—'}</strong></div>
              <div class="meter-track"><div class="meter-fill rose" style="width:${stats.love || 0}%;"></div></div>
            </div>
            <div class="partner-meter-row">
              <div class="partner-meter-label"><span>Intimate Fulfillment</span><strong class="tabular">${stats.intimacy !== null ? `${stats.intimacy}%` : '—'}</strong></div>
              <div class="meter-track"><div class="meter-fill plum" style="width:${stats.intimacy || 0}%;"></div></div>
            </div>
          </div>
          ${stats.latestCheckIn?.note ? `
            <div class="partner-note-quote">
              <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--rose);margin-bottom:2px;">Latest Private Thought (${esc(stats.latestCheckIn.date)})</div>
              “${esc(stats.latestCheckIn.note)}”
            </div>
          ` : ''}
        </div>
      `;
    }

    const heroMe = !isAdmin() ? currentMember() : null;
    const heroPartner = heroMe ? pair.members.find((m) => m.id !== heroMe.id) : null;
    const heroMeta = heroMe ? getPartnerAlertMeta(heroMe) : null;

    const activeModMeta = activeModuleId ? dashboardModules.find((m) => m.id === activeModuleId) : null;

    if (activeModuleId && activeModMeta) {
      return `
        <div class="stack">
          <nav class="card kw-module-nav-bar" aria-label="Knot &amp; Weave Module Navigation">
            <div class="kw-module-nav-top">
              <div class="row" style="gap:10px;flex-wrap:wrap;min-width:0;">
                <button type="button" class="btn btn-sm btn-secondary kw-back-btn" data-kw-back-dashboard>
                  ← Back to Dashboard
                </button>
                <div class="kw-nav-identity">
                  <div class="kw-nav-mini-avatars">
                    ${renderSanctuaryAvatar(pair.pairKey, mA, { size: 'kw-sm', previewable: false })}
                    ${renderSanctuaryAvatar(pair.pairKey, mB, { size: 'kw-sm', previewable: false })}
                  </div>
                  <div style="min-width:0;">
                    <div class="kw-nav-module-title">${activeModMeta.emoji} ${esc(activeModMeta.title)}</div>
                    <div class="kw-nav-module-sub">${esc(mA.name)} &amp; ${esc(mB.name)} · Knot &amp; Weave</div>
                  </div>
                </div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap;">
                ${isAdmin() && pairs.length > 1 ? `
                  <select id="partner-pair-select" class="select-input compact" style="background:#fff;color:var(--text-primary);min-width:200px;">
                    ${pairs.map((p) => `<option value="${esc(p.pairKey)}" ${p.pairKey === pair.pairKey ? 'selected' : ''}>${esc(p.members[0].name)} &amp; ${esc(p.members[1].name)}</option>`).join('')}
                  </select>
                ` : ''}
                ${heroMe && heroPartner && heroMeta ? `
                  <button type="button" class="btn btn-sm ${heroMeta.styleClass}" data-partner-send-alert="${esc(pair.pairKey)}|${esc(heroMe.id)}">
                    ${heroMeta.emoji} ${heroMeta.label} ${esc(heroPartner.name.split(' ')[0])}
                  </button>
                ` : ''}
              </div>
            </div>

            <div class="kw-module-quickbar" role="tablist" aria-label="Switch Knot &amp; Weave Module">
              ${dashboardModules.map((mod) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${mod.id === activeModuleId ? 'true' : 'false'}"
                  class="kw-quick-pill ${mod.id === activeModuleId ? 'active' : ''}"
                  data-kw-open-module="${esc(mod.id)}"
                  title="Open ${esc(mod.title)}"
                >
                  ${renderQuickPillThumb(mod)}
                  <span>${esc(mod.shortTitle)}</span>
                </button>
              `).join('')}
            </div>
          </nav>

          ${activeModuleHtml}

          <!-- Personal & Family Advice Resource -->
          ${renderAdviceResourceCard({ sanctuary: true })}
        </div>
      `;
    }

    return `
      <div class="stack">
        <!-- Knot & Weave Private Header -->
        <section class="sanctuary-hero">
          <div class="sanctuary-hero-top">
            <div class="sanctuary-pair-lockup">
              <div class="sanctuary-avatars">
                ${renderSanctuaryAvatar(pair.pairKey, mA, {
                  size: 'kw-hero',
                  editable: canEditMember(mA.id) && !getPermanentSanctuaryAvatar(mA),
                  previewable: true,
                  editAttrs: `data-partner-avatars="${esc(pair.pairKey)}|${esc(mA.id)}"`,
                  editTitle: `Change ${mA.name}’s private Knot & Weave avatar`,
                })}
                ${renderSanctuaryAvatar(pair.pairKey, mB, {
                  size: 'kw-hero',
                  editable: canEditMember(mB.id) && !getPermanentSanctuaryAvatar(mB),
                  previewable: true,
                  editAttrs: `data-partner-avatars="${esc(pair.pairKey)}|${esc(mB.id)}"`,
                  editTitle: `Change ${mB.name}’s private Knot & Weave avatar`,
                })}
              </div>
              <div>
                <div class="row" style="gap:8px;">
                  <h2 class="sanctuary-title">${esc(mA.name)} &amp; ${esc(mB.name)}</h2>
                  <span class="badge" style="background:rgba(242,208,139,0.2);color:#f2d08b;">🔒 Knot &amp; Weave · Partners &amp; Admin Only</span>
                </div>
                <p class="sanctuary-subtitle">
                  Private Knot &amp; Weave dashboard — tap any module icon below to jump straight into Live Mood &amp; Alerts, Daily Q&amp;A, SEX LIFE, Vault, Notes, Check-Ins, Wishes, Scales, or Aria.
                </p>
              </div>
            </div>
            <div class="sanctuary-hero-aside">
              ${isAdmin() && pairs.length > 1 ? `
                <div>
                  <select id="partner-pair-select" class="select-input compact" style="background:#fff;color:var(--text-primary);min-width:220px;">
                    ${pairs.map((p) => `<option value="${esc(p.pairKey)}" ${p.pairKey === pair.pairKey ? 'selected' : ''}>${esc(p.members[0].name)} &amp; ${esc(p.members[1].name)}</option>`).join('')}
                  </select>
                </div>
              ` : ''}
              ${renderKwModuleArt('hero', 'is-hero')}
            </div>
          </div>
          <div class="sanctuary-actions">
            ${heroMe && heroPartner && heroMeta ? `
              <button type="button" class="btn ${heroMeta.styleClass}" data-partner-send-alert="${esc(pair.pairKey)}|${esc(heroMe.id)}">
                ${heroMeta.emoji} ${heroMeta.label} ${esc(heroPartner.name.split(' ')[0])}
              </button>
            ` : ''}
            <button type="button" class="btn btn-rose" data-partner-moment="${esc(pair.pairKey)}">💞 + Log Intimate Moment</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-goto-sexlife="${esc(pair.pairKey)}">🎲 Play SEX LIFE</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-partner-notif-settings="${esc(pair.pairKey)}">🔔 Phone Alerts</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-qa-open-upload="${esc(pair.pairKey)}">📄 Upload Q&amp;A List</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-partner-avatars="${esc(pair.pairKey)}|${esc(currentMemberId() || mA.id)}">🖼️ Knot &amp; Weave Avatars</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-partner-upload-media="${esc(pair.pairKey)}|for-partner">📸 + Photo / Video</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-partner-photoshoot="${esc(pair.pairKey)}">📷 + Photo Shoot</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-partner-token-note="${esc(pair.pairKey)}">🎟️ + Give Action Token</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-partner-checkin="${esc(pair.pairKey)}">✨ + Pulse Check-In</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-partner-wish="${esc(pair.pairKey)}">🌙 + Wish / Boundary</button>
            <button type="button" class="btn btn-sanctuary-ghost" data-partner-note="${esc(pair.pairKey)}">💌 + Love Note</button>
          </div>
        </section>

        <!-- 4 Core Pillar KPI Cards -->
        <div class="grid grid-4">
          <div class="card pillar-card trust">
            <div class="mini-stat-label">Overall Trust</div>
            <div class="pillar-value tabular" style="color:var(--indigo);">${pm.trust !== null ? `${pm.trust}%` : '—'}</div>
            <div class="meter-track"><div class="meter-fill indigo" style="width:${pm.trust || 0}%;"></div></div>
            <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:8px;">
              ${esc(mA.name.split(' ')[0])}: ${pm.memberA.trust !== null ? `${pm.memberA.trust}%` : '—'} · ${esc(mB.name.split(' ')[0])}: ${pm.memberB.trust !== null ? `${pm.memberB.trust}%` : '—'}
            </div>
          </div>

          <div class="card pillar-card happiness">
            <div class="mini-stat-label">Overall Happiness</div>
            <div class="pillar-value tabular" style="color:#9a6814;">${pm.happiness !== null ? `${pm.happiness}%` : '—'}</div>
            <div class="meter-track"><div class="meter-fill ochre" style="width:${pm.happiness || 0}%;"></div></div>
            <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:8px;">
              ${esc(mA.name.split(' ')[0])}: ${pm.memberA.happiness !== null ? `${pm.memberA.happiness}%` : '—'} · ${esc(mB.name.split(' ')[0])}: ${pm.memberB.happiness !== null ? `${pm.memberB.happiness}%` : '—'}
            </div>
          </div>

          <div class="card pillar-card love">
            <div class="mini-stat-label">Overall Love</div>
            <div class="pillar-value tabular" style="color:var(--rose);">${pm.love !== null ? `${pm.love}%` : '—'}</div>
            <div class="meter-track"><div class="meter-fill rose" style="width:${pm.love || 0}%;"></div></div>
            <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:8px;">
              ${esc(mA.name.split(' ')[0])}: ${pm.memberA.love !== null ? `${pm.memberA.love}%` : '—'} · ${esc(mB.name.split(' ')[0])}: ${pm.memberB.love !== null ? `${pm.memberB.love}%` : '—'}
            </div>
          </div>

          <div class="card pillar-card intimacy">
            <div class="mini-stat-label">Intimate Vitality</div>
            <div class="pillar-value tabular" style="color:var(--plum);">${pm.intimacy !== null ? `${pm.intimacy}%` : '—'}</div>
            <div class="meter-track"><div class="meter-fill plum" style="width:${pm.intimacy || 0}%;"></div></div>
            <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:8px;">
              ${pm.logsCount} moments · ${pm.wishesEnjoyed} wishes enjoyed
            </div>
          </div>
        </div>

        <!-- Interactive Dashboard Module Icon Launcher Grid -->
        <section class="card kw-hub-launcher-card" aria-label="Knot &amp; Weave Module Buttons">
          <div class="card-header" style="margin-bottom:14px;">
            <div>
              <h3 class="card-title">Knot &amp; Weave Modules</h3>
              <p class="card-subtitle">Tap any artwork icon button below to open that section or module of Knot &amp; Weave.</p>
            </div>
            <span class="badge badge-rose">${dashboardModules.length} Modules</span>
          </div>

          <div class="kw-module-launcher-grid">
            ${dashboardModules.map((mod) => `
              <button
                type="button"
                class="kw-module-launcher-btn ${mod.isSexLifeIcon ? 'is-sexlife' : ''}"
                data-kw-open-module="${esc(mod.id)}"
                aria-label="Open ${esc(mod.title)}"
              >
                <div class="kw-launcher-icon-frame">
                  ${renderModuleThumbHtml(mod)}
                </div>
                <div class="kw-launcher-meta">
                  <div class="kw-launcher-title-row">
                    <span class="kw-launcher-title">${mod.emoji} ${esc(mod.title)}</span>
                    <span class="kw-launcher-arrow" aria-hidden="true">→</span>
                  </div>
                  <p class="kw-launcher-desc">${esc(mod.subtitle)}</p>
                  <span class="badge ${mod.badgeClass} kw-launcher-status">${esc(mod.statusText)}</span>
                </div>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- Personal & Family Advice Resource -->
        ${renderAdviceResourceCard({ sanctuary: true })}
      </div>
    `;
  }

  /* =========================
     VIEW 8: Local Network & Data Sync
     ========================= */

  function renderNetworkView() {
    const isCloud = appState.networkMode === 'cloud' && Boolean(appState.cloudConfig);
    const isDefaultCloud = isCloud && isUsingDefaultCloudConfig(appState.cloudConfig);
    const isLan = appState.networkMode === 'lan';
    const lanUrls = appState.networkInfo?.lanUrls || [];
    const cfg = appState.cloudConfig || loadCloudConfig();
    const syncCode = cfg ? encodeCloudSyncCode(cfg) : '';
    const inviteUrl = (isCloud && !isDefaultCloud && cfg) ? buildCloudInviteUrl(cfg) : LIVE_WEB_APP_URL;

    return `
      <div class="stack">
        <!-- Download Android APK & Share with Family -->
        <section class="card apk-share-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">📲 Android APK &amp; Family App Install</h2>
              <p class="card-subtitle">Every phone that installs HearthScale or opens the web app syncs automatically with your household — no family code needed.</p>
            </div>
            <span class="badge ${isCloud ? 'badge-sage' : 'badge-ochre'}">${isCloud ? (isDefaultCloud ? '● Auto-Sync Active' : '● Cloud Live Sync Ready') : '● Cloud Sync Paused'}</span>
          </div>

          <div class="grid grid-2" style="gap:14px;">
            <div class="apk-box">
              <div style="font-weight:700;font-size:0.95rem;color:var(--pine);">🤖 Android App (.apk Direct Download)</div>
              <p style="margin:6px 0 12px;font-size:0.83rem;color:var(--text-secondary);">
                Install <strong>HearthScale.apk</strong> on any Android phone and tap your profile — Family Auto-Sync connects automatically with no family code:
              </p>
              <div class="lan-url-row" style="margin-bottom:10px;">
                <div class="lan-url-text" style="font-size:0.78rem;">${esc(APK_DOWNLOAD_URL)}</div>
                <button type="button" class="btn btn-sm btn-secondary" data-copy-text="${esc(APK_DOWNLOAD_URL)}">Copy</button>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap;">
                <a href="${esc(APK_DOWNLOAD_URL)}" download="HearthScale.apk" target="_blank" rel="noopener noreferrer" class="btn btn-primary advice-cta-btn">⬇ Download HearthScale.apk</a>
                <a href="${esc(GITHUB_RELEASES_URL)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary advice-cta-btn">GitHub Releases ↗</a>
              </div>
            </div>

            <div class="apk-box">
              <div style="font-weight:700;font-size:0.95rem;color:var(--indigo);">📱 Instant Install App (Android &amp; iPhone PWA)</div>
              <p style="margin:6px 0 12px;font-size:0.83rem;color:var(--text-secondary);">
                Works immediately with no sideloading — installs onto any Android or iPhone home screen and connects automatically to your family sync.
              </p>
              <div class="lan-url-row" style="margin-bottom:10px;">
                <div class="lan-url-text" style="font-size:0.78rem;">${esc(inviteUrl)}</div>
                <button type="button" class="btn btn-sm btn-secondary" data-copy-text="${esc(inviteUrl)}">Copy Link</button>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-pwa-install>📲 ${appState.deferredInstallPrompt ? 'Install HearthScale Now' : 'How to Install on Phone'}</button>
                ${isCloud && !isDefaultCloud ? `<button type="button" class="btn btn-secondary" data-copy-text="${esc(syncCode)}">📋 Copy Family Sync Code</button>` : ''}
              </div>
            </div>
          </div>

          <div class="cloud-invite-strip">
            <div style="flex:1;min-width:220px;">
              <div style="font-weight:700;font-size:0.86rem;color:var(--pine);">🔗 Family Download &amp; Install Page (Send This Link)</div>
              <div style="font-size:0.79rem;color:var(--text-secondary);margin-top:2px;">
                Share this single page with anyone in the family — works for both <strong>Android APK</strong> downloads and <strong>iPhone / Safari</strong> home screen installs:
              </div>
              <div class="lan-url-row" style="margin-top:8px;">
                <div class="lan-url-text" style="font-size:0.78rem;">${esc(FAMILY_DOWNLOAD_PAGE_URL)}</div>
                <button type="button" class="btn btn-sm btn-primary" data-copy-text="${esc(FAMILY_DOWNLOAD_PAGE_URL)}">Copy Download Link</button>
              </div>
            </div>
            <a href="${esc(FAMILY_DOWNLOAD_PAGE_URL)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Page ↗</a>
          </div>

          ${isCloud && !isDefaultCloud ? `
            <div class="cloud-invite-strip">
              <div style="flex:1;min-width:220px;">
                <div style="font-weight:700;font-size:0.86rem;color:var(--pine);">🔑 Custom Room Sync Code</div>
                <div style="font-size:0.79rem;color:var(--text-secondary);margin-top:2px;">
                  You are currently connected to a custom sync room. Share this code with other devices if they should also use this custom room:
                </div>
                <div class="code-box" style="margin-top:8px;font-size:0.76rem;word-break:break-all;">${esc(syncCode)}</div>
              </div>
              <button type="button" class="btn btn-sm btn-primary" data-copy-text="${esc(syncCode)}">Copy Sync Code</button>
            </div>
          ` : ''}
        </section>

        <div class="grid grid-2">
          <!-- Cloud Sync Configuration (Firebase Realtime Database) -->
          <section class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">☁️ Family Cloud Sync (Wi-Fi &amp; Cellular)</h2>
                <p class="card-subtitle">Automatic live sync for chores, scales, profiles, Daily Q&amp;As, and Knot &amp; Weave mood, alerts &amp; photos — no family code required.</p>
              </div>
              <span class="badge ${isCloud ? (appState.cloudStatus === 'error' ? 'badge-terracotta' : 'badge-sage') : 'badge-neutral'}">
                ${isCloud ? (appState.cloudStatus === 'error' ? '⚠ Reconnecting' : (isDefaultCloud ? '● Auto-Sync Active' : '● Cloud Live Sync')) : 'Paused'}
              </span>
            </div>

            ${appState.cloudError ? `<div class="qa-parse-status warn" style="margin-bottom:12px;">⚠️ ${esc(appState.cloudError)}</div>` : ''}

            ${isCloud ? `
              <div class="cloud-connected-box">
                <div style="font-size:0.86rem;">
                  <div><strong>Mode:</strong> ${isDefaultCloud ? 'Built-in Family Auto-Sync (no code needed)' : 'Custom Sync Room'}</div>
                  <div style="margin-top:4px;"><strong>Database:</strong> <code>${esc(cfg.dbUrl)}</code></div>
                  <div style="margin-top:4px;"><strong>Household Room:</strong> <code>${esc(cfg.roomKey)}</code></div>
                  <div style="margin-top:4px;font-size:0.78rem;color:var(--text-secondary);">
                    ${appState.cloudLastSyncedAt ? `Last synced at ${esc(fmtShortTime(appState.cloudLastSyncedAt))}` : 'Live stream active'}
                  </div>
                </div>
                <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm btn-primary" data-cloud-sync-now>↻ Sync Now</button>
                  ${!isDefaultCloud ? `<button type="button" class="btn btn-sm btn-secondary" data-cloud-connect-default>Use Built-In Auto-Sync</button>` : ''}
                  <button type="button" class="btn btn-sm btn-ghost" data-cloud-disconnect>Disconnect</button>
                </div>
              </div>
            ` : `
              <div class="cloud-connected-box" style="margin-bottom:14px;">
                <div style="font-size:0.86rem;">
                  <strong>Built-In Family Auto-Sync</strong> is ready — reconnect in one tap without entering any family code.
                </div>
                <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm btn-primary" data-cloud-connect-default>☁️ Enable Family Auto-Sync</button>
                </div>
              </div>
            `}

            <details class="cloud-guide-details" style="margin-top:${isCloud ? '14px' : '0'};">
              <summary>⚙️ Advanced: Custom Sync Room or Separate Firebase Database</summary>
              <form id="cloud-sync-form" class="form-grid" style="margin-top:12px;">
                <div class="field">
                  <label for="cloud-quick-code">Quick Join Custom Room (HS-SYNC:…)</label>
                  <div class="row" style="gap:8px;flex-wrap:nowrap;">
                    <input id="cloud-quick-code" class="input" placeholder="Optional: paste HS-SYNC:… code for a custom room" />
                    <button type="button" class="btn btn-secondary" data-cloud-join-code style="white-space:nowrap;">Join</button>
                  </div>
                </div>

                <div class="nav-divider" style="background:var(--border-light);margin:2px 0;"></div>

                <div class="field">
                  <label for="cloud-db-url">Firebase Realtime Database URL</label>
                  <input id="cloud-db-url" class="input" placeholder="https://your-project-default-rtdb.firebaseio.com" value="${esc(cfg?.dbUrl || DEFAULT_CLOUD_CONFIG.dbUrl)}" />
                </div>

                <div class="form-row-2">
                  <div class="field">
                    <label for="cloud-room-key">Private Household Room Code</label>
                    <div class="row" style="gap:6px;flex-wrap:nowrap;">
                      <input id="cloud-room-key" class="input" placeholder="e.g. anderson-sorrell-8f2k" value="${esc(cfg?.roomKey || DEFAULT_CLOUD_CONFIG.roomKey)}" />
                      <button type="button" class="btn btn-sm btn-secondary" data-cloud-gen-room title="Generate random room code">🎲</button>
                    </div>
                  </div>
                  <div class="field">
                    <label for="cloud-auth-token">Auth Token (Optional)</label>
                    <input id="cloud-auth-token" class="input" placeholder="Leave blank if using rules" value="${esc(cfg?.authToken || '')}" />
                  </div>
                </div>

                <div class="row" style="gap:8px;flex-wrap:wrap;">
                  <button type="submit" class="btn btn-primary" id="cloud-connect-btn">☁️ ${isCloud ? 'Update & Reconnect Cloud Sync' : 'Connect Custom Cloud Sync'}</button>
                  ${isCloud ? `<button type="button" class="btn btn-secondary" data-copy-text="${esc(syncCode)}">📋 Copy Sync Code</button>` : ''}
                </div>
              </form>
            </details>
          </section>

          <section class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Household Settings &amp; Backup</h2>
                <p class="card-subtitle">${isAdmin() ? 'Export/import your family JSON ledger, customize currency, or reset data.' : 'Managed by the Household Admin profile.'}</p>
              </div>
              ${!isAdmin() ? `<span class="badge badge-neutral">Admin Only</span>` : ''}
            </div>
            ${isAdmin() ? `
              <div class="form-grid">
                <div class="form-row-2">
                  <div class="field">
                    <label for="set-family-name">Household Name</label>
                    <input id="set-family-name" class="input" value="${esc(appState.data.familyName)}" />
                  </div>
                  <div class="field">
                    <label for="set-currency">Currency Symbol</label>
                    <input id="set-currency" class="input" maxlength="4" value="${esc(appState.data.currency || '$')}" />
                  </div>
                </div>
                <div class="field">
                  <label for="set-labor-rate">Estimated Household Care Rate (${esc(appState.data.currency)}/hr, optional toggle)</label>
                  <input id="set-labor-rate" type="number" min="1" max="200" class="input" value="${appState.data.hourlyHouseholdRate || 20}" />
                </div>
                <div class="row">
                  <button class="btn btn-primary" data-save-settings>Save Household Settings</button>
                </div>

                <div class="nav-divider" style="background:var(--border-light);margin:6px 0;"></div>

                <div class="row">
                  <button class="btn btn-secondary" data-export-json>⬇ Export Family JSON</button>
                  <label class="btn btn-secondary" style="cursor:pointer;">
                    ⬆ Import Family JSON
                    <input type="file" id="import-json-input" accept="application/json" style="display:none;" />
                  </label>
                </div>
                <div class="row">
                  <button class="btn btn-secondary" data-reset-sample>↺ Clear Entries (Keep Members)</button>
                  <button class="btn btn-danger" data-reset-blank>Start Completely Blank</button>
                </div>
              </div>
            ` : `
              <div class="empty-state">
                🔒 Household settings, JSON backups/imports, and reset tools are restricted to <strong>${esc(getAdminName())}</strong>.
                <div style="margin-top:12px;">
                  <button class="btn btn-sm btn-secondary" data-goto-view="access">Manage My Profile &amp; PIN</button>
                </div>
              </div>
            `}

            <div class="nav-divider" style="background:var(--border-light);margin:18px 0 12px;"></div>
            <div>
              <div class="row-between" style="margin-bottom:6px;">
                <strong style="font-size:0.88rem;">📡 Optional Home Wi-Fi LAN Server</strong>
                <span class="badge ${isLan ? 'badge-sage' : 'badge-neutral'}">${isLan ? '● LAN Active' : 'Standby'}</span>
              </div>
              ${isLan ? `
                <div class="stack" style="gap:8px;">
                  ${lanUrls.map((u) => `
                    <div class="lan-url-row">
                      <div class="lan-url-text">${esc(u.url)}</div>
                      <button class="btn btn-sm btn-primary" data-copy-text="${esc(u.url)}">Copy</button>
                    </div>
                  `).join('')}
                </div>
              ` : `
                <p style="margin:0;font-size:0.8rem;color:var(--text-muted);">
                  Prefer zero-cloud home Wi-Fi sync? Run <code>npm start</code> on a home computer and open its printed Wi-Fi URL.
                </p>
              `}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  /* =========================
     Main App Render & Navigation
     ========================= */

  const VIEW_META = {
    overview: { title: 'Family Scales', subtitle: 'Emotional balance, household fulfillment, and family budget planning' },
    members: { title: 'Members & Roles', subtitle: 'Each member’s role, responsibilities, obligations, needs, chores, goals, brain dump & personal scales' },
    braindump: { title: 'Brain Dump & Personal Notepad', subtitle: 'Dump everything on your mind to auto-sort by priority & category, plus keep your personal self-action notepad' },
    chores: { title: 'Chores & Work', subtitle: 'Assign tasks, verify completion, and award points that feed the fulfillment scale' },
    needs: { title: 'Needs & Emotional Care', subtitle: 'Track personal needs, how members fulfill each other’s needs, and emotional given/taken' },
    rewards: { title: 'Goals, Achievements & Rewards', subtitle: 'Celebrate completed milestones and redeem earned points in the family reward catalog' },
    finances: { title: 'Budget Planner', subtitle: 'Real-life household budget planning for Parents & hands-on budgeting practice for Kids' },
    advice: { title: 'AI Advice Chat', subtitle: 'Chat with Free AI (not a) Therapist right inside HearthScale — reference tool only, not licensed therapy' },
    partners: { title: 'Knot & Weave', subtitle: 'Private space for mutually linked partners & Admin — live mood, horniness, pokes & purrs, intimacy, trust, happiness, and love' },
    access: { title: 'Profiles & Access', subtitle: 'Admin controls, personal member profiles, and sign-in PIN security' },
    network: { title: 'Cloud Sync, APK & App', subtitle: 'Download the Android APK, install on phones, connect live Cloud Sync, and manage household backups' },
  };

  function renderActiveProfileBox() {
    const box = document.getElementById('active-profile-box');
    if (!box || !appState.session) return;

    if (isAdmin()) {
      box.classList.add('is-admin');
      box.innerHTML = `
        <div class="active-profile-top">
          ${renderAdminAvatar({
            size: 'sm',
            editable: true,
            editAttrs: 'data-sidebar-avatar',
            editTitle: 'Change Admin profile avatar',
          })}
          <div class="active-profile-meta">
            <div class="active-profile-name">${esc(getAdminName())}</div>
            <div class="active-profile-scope">Admin · Full Household Control</div>
          </div>
        </div>
        <div class="active-profile-actions">
          <button type="button" class="sidebar-mini-btn" data-sidebar-pin>🔑 PIN</button>
          <button type="button" class="sidebar-mini-btn" data-sidebar-signout>⇄ Switch</button>
        </div>
      `;
    } else {
      const me = currentMember();
      box.classList.remove('is-admin');
      box.innerHTML = `
        <div class="active-profile-top">
          ${renderMemberAvatar(me, {
            size: 'sm',
            editable: true,
            editAttrs: 'data-sidebar-avatar',
            editTitle: 'Change my main profile avatar',
          })}
          <div class="active-profile-meta">
            <div class="active-profile-name">${esc(me?.name || 'Member')}</div>
            <div class="active-profile-scope">${esc(getMemberCategoryBadge(me))}</div>
          </div>
        </div>
        <div class="active-profile-actions">
          <button type="button" class="sidebar-mini-btn" data-sidebar-pin>🔑 PIN</button>
          <button type="button" class="sidebar-mini-btn" data-sidebar-signout>⇄ Switch</button>
        </div>
      `;
    }
  }

  function renderApp() {
    if (!appState.data) return;

    const gateEl = document.getElementById('auth-gate');
    const shellEl = document.getElementById('app-shell');

    if (!validateSession()) {
      unmountAdviceChatHost();
      const alertHost = document.getElementById('partner-alert-banner-host');
      if (alertHost) {
        alertHost.classList.add('hidden');
        alertHost.innerHTML = '';
      }
      const alertBadge = document.getElementById('partner-alert-badge');
      if (alertBadge) {
        alertBadge.classList.add('hidden');
        alertBadge.textContent = '';
      }
      gateEl?.classList.remove('hidden');
      shellEl?.classList.add('hidden');
      document.body.classList.remove('view-partners');
      document.body.dataset.view = 'auth';
      renderAuthGate();
      return;
    }

    gateEl?.classList.add('hidden');
    shellEl?.classList.remove('hidden');

    // Enforce private Knot & Weave visibility & access control
    const hasPartnerAccess = canAccessPartnerSpace();
    const partnerNavBtn = document.getElementById('nav-partner-space');
    if (partnerNavBtn) partnerNavBtn.classList.toggle('hidden', !hasPartnerAccess);
    if (appState.currentView === 'partners' && !hasPartnerAccess) {
      appState.currentView = 'overview';
    }
    document.body.classList.toggle('view-partners', appState.currentView === 'partners');
    document.body.dataset.view = appState.currentView;
    renderPartnerAlertBanner();

    // Sidebar household name & edit affordance
    document.getElementById('sidebar-family-name').textContent = appState.data.familyName;
    const famBtn = document.getElementById('family-name-btn');
    if (famBtn) {
      famBtn.classList.toggle('readonly', !isAdmin());
      famBtn.title = isAdmin() ? 'Click to rename household' : appState.data.familyName;
      const hint = famBtn.querySelector('.edit-hint');
      if (hint) hint.classList.toggle('hidden', !isAdmin());
    }

    // Topbar Admin-only "+ Member" button
    const addMemberTopBtn = document.getElementById('add-member-top-btn');
    if (addMemberTopBtn) addMemberTopBtn.classList.toggle('hidden', !isAdmin());

    // Signed-in profile card
    renderActiveProfileBox();

    // Active Member Filter dropdown
    const focusSel = document.getElementById('member-focus-select');
    const prevFocus = appState.focusMemberId;
    if (prevFocus !== 'all' && !getMemberById(prevFocus)) {
      appState.focusMemberId = 'all';
    }
    focusSel.innerHTML = `<option value="all">All Family Members (${appState.data.members.length})</option>` +
      appState.data.members.map((m) => `<option value="${esc(m.id)}" ${appState.focusMemberId === m.id ? 'selected' : ''}>${esc(m.name)}${currentMemberId() === m.id ? ' (You)' : ''}</option>`).join('');

    // Active nav button
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === appState.currentView);
    });

    // Header
    const meta = VIEW_META[appState.currentView] || VIEW_META.overview;
    if (appState.currentView === 'finances' && !canManageParentBudget()) {
      document.getElementById('page-title').textContent = 'Kids Budget Planner';
      document.getElementById('page-subtitle').textContent = 'Practice budgeting for groceries, personal hygiene, clothes, and saving for things you want';
    } else {
      document.getElementById('page-title').textContent = meta.title;
      document.getElementById('page-subtitle').textContent = meta.subtitle;
    }

    // Content (preserve active Daily Q&A typing state across live sync re-renders)
    const content = document.getElementById('app-content');
    const adviceHost = document.getElementById('advice-chat-host');

    if (appState.currentView === 'advice') {
      content.classList.add('hidden');
      if (adviceHost) {
        adviceHost.classList.remove('hidden');
        mountAdviceChatHost();
      }
      return;
    }

    content.classList.remove('hidden');
    if (adviceHost) adviceHost.classList.add('hidden');

    let activeQaDraftFocus = null;
    if (document.activeElement && document.activeElement.dataset?.qaDraftKey) {
      const el = document.activeElement;
      appState.partnerQaDrafts[el.dataset.qaDraftKey] = el.value;
      activeQaDraftFocus = {
        key: el.dataset.qaDraftKey,
        start: el.selectionStart,
        end: el.selectionEnd,
      };
    }

    let activeBdDraftFocus = null;
    if (document.activeElement && document.activeElement.dataset?.bdDraftKey) {
      const el = document.activeElement;
      appState.mindspaceDrafts[el.dataset.bdDraftKey] = el.value;
      activeBdDraftFocus = {
        key: el.dataset.bdDraftKey,
        start: el.selectionStart,
        end: el.selectionEnd,
      };
    }

    let activeNpFreeformFocus = null;
    if (document.activeElement && document.activeElement.dataset?.npFreeformKey) {
      const el = document.activeElement;
      activeNpFreeformFocus = {
        key: el.dataset.npFreeformKey,
        value: el.value,
        start: el.selectionStart,
        end: el.selectionEnd,
      };
    }

    if (appState.currentView === 'overview') content.innerHTML = renderOverviewView();
    else if (appState.currentView === 'members') content.innerHTML = renderMembersView();
    else if (appState.currentView === 'braindump') content.innerHTML = renderBrainDumpView();
    else if (appState.currentView === 'chores') content.innerHTML = renderChoresView();
    else if (appState.currentView === 'needs') content.innerHTML = renderNeedsView();
    else if (appState.currentView === 'rewards') content.innerHTML = renderRewardsView();
    else if (appState.currentView === 'finances') content.innerHTML = renderFinancesView();
    else if (appState.currentView === 'partners') {
      content.innerHTML = renderPartnersView();
      PartnerMediaStore.hydrateMediaIn(content);
      if (activeQaDraftFocus) {
        const nextTextarea = content.querySelector(`textarea[data-qa-draft-key="${CSS.escape(activeQaDraftFocus.key)}"]`);
        if (nextTextarea) {
          nextTextarea.focus();
          if (typeof activeQaDraftFocus.start === 'number' && typeof activeQaDraftFocus.end === 'number') {
            nextTextarea.setSelectionRange(activeQaDraftFocus.start, activeQaDraftFocus.end);
          }
        }
      }
    }
    else if (appState.currentView === 'access') content.innerHTML = renderAccessView();
    else if (appState.currentView === 'network') content.innerHTML = renderNetworkView();

    if (activeBdDraftFocus) {
      const nextBd = content.querySelector(`textarea[data-bd-draft-key="${CSS.escape(activeBdDraftFocus.key)}"]`);
      if (nextBd) {
        nextBd.focus();
        if (typeof activeBdDraftFocus.start === 'number' && typeof activeBdDraftFocus.end === 'number') {
          nextBd.setSelectionRange(activeBdDraftFocus.start, activeBdDraftFocus.end);
        }
      }
    }
    if (activeNpFreeformFocus) {
      const nextNp = content.querySelector(`textarea[data-np-freeform-key="${CSS.escape(activeNpFreeformFocus.key)}"]`);
      if (nextNp) {
        if (nextNp.value !== activeNpFreeformFocus.value) nextNp.value = activeNpFreeformFocus.value;
        nextNp.focus();
        if (typeof activeNpFreeformFocus.start === 'number' && typeof activeNpFreeformFocus.end === 'number') {
          nextNp.setSelectionRange(activeNpFreeformFocus.start, activeNpFreeformFocus.end);
        }
      }
    }
  }

  function switchView(view) {
    if (view === 'partners' && !canAccessPartnerSpace()) {
      showToast('Knot & Weave is restricted to mutually linked partners and Admin');
      return;
    }
    if (view !== 'advice' && appState.adviceChatExpanded) {
      setAdviceChatExpanded(false);
    }
    appState.currentView = view;
    closeMobileSidebar();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('visible');
  }

  /* =========================
     Event Delegation & Wiring
     ========================= */

  function bindGlobalEvents() {
    // Sidebar nav
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.view === 'partners' && appState.currentView === 'partners' && appState.partnerModule !== null) {
          appState.partnerModule = null;
          appState.partnerAriaExpanded = false;
        }
        switchView(btn.dataset.view);
      });
    });

    // Mobile drawer
    document.getElementById('open-sidebar-btn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebar-overlay').classList.add('visible');
    });
    document.getElementById('close-sidebar-btn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-overlay').addEventListener('click', closeMobileSidebar);

    // Focus filter
    document.getElementById('member-focus-select').addEventListener('change', (e) => {
      appState.focusMemberId = e.target.value;
      if (appState.focusMemberId !== 'all') {
        appState.selectedMemberId = appState.focusMemberId;
      }
      renderApp();
    });

    // Auth gate events (Profile pick, Sign Up, back, PIN setup & login)
    const authGate = document.getElementById('auth-gate');
    if (authGate) {
      authGate.addEventListener('click', (e) => {
        if (e.target.closest('[data-auth-reconnect-default]')) {
          connectToCloudSync(getDefaultCloudConfig(), { pushIfEmpty: true }).catch((err) => {
            showToast(`⚠️ ${err?.message || 'Could not enable Family Auto-Sync'}`);
          });
          return;
        }
        if (e.target.closest('[data-auth-join-cloud]')) {
          openJoinCloudSyncModal();
          return;
        }
        if (e.target.closest('[data-auth-signup]')) {
          appState.authMode = 'signup';
          appState.authTarget = null;
          appState.authError = '';
          renderAuthGate();
          return;
        }
        const pick = e.target.closest('[data-auth-pick]');
        if (pick) {
          const val = pick.dataset.authPick;
          appState.authMode = 'pin';
          appState.authError = '';
          if (val === 'admin') {
            appState.authTarget = { type: 'admin' };
          } else if (val.startsWith('member|')) {
            appState.authTarget = { type: 'member', memberId: val.slice(7) };
          }
          renderAuthGate();
          return;
        }
        if (e.target.closest('[data-auth-back]')) {
          appState.authMode = 'pick';
          appState.authTarget = null;
          appState.authError = '';
          renderAuthGate();
        }
      });

      authGate.addEventListener('submit', (e) => {
        if (e.target.id === 'auth-signup-form') {
          e.preventDefault();
          const name = authGate.querySelector('#su-name')?.value.trim() || '';
          const memberCategory = authGate.querySelector('#su-category')?.value === 'Child' ? 'Child' : 'Adult';
          const memberSubcategory = authGate.querySelector('#su-subcategory')?.value || getSubcategoriesFor(memberCategory)[0];
          const roleRaw = authGate.querySelector('#su-role')?.value.trim() || '';
          const role = roleRaw || memberSubcategory;
          const genderRaw = authGate.querySelector('#su-gender')?.value || '';
          const gender = genderRaw === 'female' || genderRaw === 'male' ? genderRaw : '';
          const color = authGate.querySelector('#su-color')?.value || MEMBER_COLORS[appState.data.members.length % MEMBER_COLORS.length];
          const rawAvatar = authGate.querySelector('#su-avatar-data')?.value || '';
          const avatar = isValidAvatarDataUrl(rawAvatar) ? rawAvatar : null;
          const partnerSelectionId = (memberCategory === 'Adult' && memberSubcategory === 'Parent / Guardian')
            ? (authGate.querySelector('#su-partner')?.value || null)
            : null;
          const pin1 = authGate.querySelector('#su-pin-1')?.value || '';
          const pin2 = authGate.querySelector('#su-pin-2')?.value || '';

          if (!name) {
            appState.authError = 'Please enter your full name.';
            return renderAuthGate();
          }
          if (pin1.length < 4) {
            appState.authError = 'PIN must be at least 4 digits or characters.';
            return renderAuthGate();
          }
          if (pin1 !== pin2) {
            appState.authError = 'PIN entries do not match. Please try again.';
            return renderAuthGate();
          }

          const created = {
            id: uid('m'),
            name,
            role,
            gender,
            memberCategory,
            memberSubcategory,
            ageGroup: memberCategory,
            partnerSelectionId: null,
            color,
            avatar,
            bio: '',
            responsibilities: [],
            obligations: [],
            needs: [],
          };
          appState.data.members.push(created);
          setProfilePinHash({ type: 'member', memberId: created.id }, hashPin(created.id, pin1));

          let mutualPartnerName = null;
          if (isParentGuardian(created) && partnerSelectionId) {
            const res = setMemberPartnerSelection(created, partnerSelectionId);
            if (res.mutualUnlocked && res.partner) mutualPartnerName = res.partner.name;
          }

          persistState();
          signInAs({ type: 'member', memberId: created.id });
          if (mutualPartnerName) {
            showToast(`💞 Mutual partner link confirmed with ${mutualPartnerName}! Knot & Weave unlocked.`);
          }
          return;
        }

        if (e.target.id !== 'auth-pin-form') return;
        e.preventDefault();
        const target = appState.authTarget;
        if (!target) return;
        const profileKey = target.type === 'admin' ? 'admin' : target.memberId;
        const existingHash = getProfilePinHash(target);

        if (!existingHash) {
          const pin1 = authGate.querySelector('#auth-pin-1')?.value || '';
          const pin2 = authGate.querySelector('#auth-pin-2')?.value || '';
          if (pin1.length < 4) {
            appState.authError = 'PIN must be at least 4 digits or characters.';
            return renderAuthGate();
          }
          if (pin1 !== pin2) {
            appState.authError = 'PIN entries do not match. Please try again.';
            return renderAuthGate();
          }
          setProfilePinHash(target, hashPin(profileKey, pin1));
          persistState();
          signInAs(target);
        } else {
          const entered = authGate.querySelector('#auth-pin-login')?.value || '';
          if (hashPin(profileKey, entered) !== existingHash) {
            appState.authError = 'Incorrect PIN. Please try again.';
            return renderAuthGate();
          }
          signInAs(target);
        }
      });
    }

    // Sidebar active profile controls
    const profileBox = document.getElementById('active-profile-box');
    if (profileBox) {
      profileBox.addEventListener('click', (e) => {
        if (e.target.closest('[data-sidebar-avatar]')) {
          if (isAdmin()) return openMainAvatarModal({ type: 'admin' });
          const meId = currentMemberId();
          if (meId) return openMainAvatarModal({ type: 'member', memberId: meId });
          return;
        }
        if (e.target.closest('[data-sidebar-pin]')) return openChangePinModal();
        if (e.target.closest('[data-sidebar-signout]')) return signOut();
      });
    }

    // Sidebar sync pill shortcut -> Cloud Sync & App
    document.getElementById('sync-status-card')?.addEventListener('click', () => {
      switchView('network');
    });

    // Topbar buttons
    document.getElementById('add-member-top-btn').addEventListener('click', () => openMemberModal());
    document.getElementById('quick-log-btn').addEventListener('click', () => openQuickLogModal());
    document.getElementById('family-name-btn').addEventListener('click', () => {
      if (isAdmin()) switchView('network');
    });

    // Modal close
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop' || e.target.closest('[data-close-modal]')) {
        closeModal();
        return;
      }
      const avatarBtn = e.target.closest('[data-kw-avatar-preview]');
      if (avatarBtn) {
        openKwArtPreviewModal(
          avatarBtn.dataset.kwAvatarPreview,
          avatarBtn.dataset.kwAvatarTitle || 'Knot & Weave Avatar',
          { photo: true }
        );
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (appState.adviceChatExpanded) {
          setAdviceChatExpanded(false);
        }
        if (appState.partnerAriaExpanded) {
          appState.partnerAriaExpanded = false;
          renderApp();
        }
        closeModal();
      }
    });

    // Delegated clicks inside persistent AI Advice Chat host
    const adviceHost = document.getElementById('advice-chat-host');
    if (adviceHost) {
      adviceHost.addEventListener('click', (e) => {
        const target = e.target.closest('button');
        if (!target) return;

        if (target.hasAttribute('data-advice-reload')) {
          const frame = document.getElementById('advice-chat-iframe');
          const loading = document.getElementById('advice-embed-loading');
          if (frame) {
            if (loading) loading.classList.remove('is-hidden');
            frame.setAttribute('src', 'about:blank');
            requestAnimationFrame(() => {
              frame.setAttribute('src', ADVICE_RESOURCE_URL);
            });
            showToast('Reloading AI Advice Chat…');
          }
          return;
        }

        if (target.hasAttribute('data-advice-toggle-expand')) {
          setAdviceChatExpanded(!appState.adviceChatExpanded);
          return;
        }
      });
    }

    // Delegated clicks inside persistent incoming Partner Alert Banner (Poke / Purr)
    const alertBannerHost = document.getElementById('partner-alert-banner-host');
    if (alertBannerHost) {
      alertBannerHost.addEventListener('click', (e) => {
        const target = e.target.closest('button');
        if (!target) return;

        if (target.dataset.kwAvatarPreview) {
          openKwArtPreviewModal(
            target.dataset.kwAvatarPreview,
            target.dataset.kwAvatarTitle || 'Knot & Weave Avatar',
            { photo: true }
          );
          return;
        }
        if (target.dataset.partnerReplyAlert) {
          const [pairKey, alertId, myId] = target.dataset.partnerReplyAlert.split('|');
          acknowledgePartnerAlert(pairKey, alertId);
          sendPartnerAlert(pairKey, myId);
          return;
        }
        if (target.dataset.partnerOpenAlert) {
          const [pairKey, alertId] = target.dataset.partnerOpenAlert.split('|');
          acknowledgePartnerAlert(pairKey, alertId);
          if (pairKey && canAccessPairKey(pairKey)) {
            appState.selectedPartnerPairKey = pairKey;
          }
          appState.partnerModule = 'vibe';
          switchView('partners');
          return;
        }
        if (target.dataset.ackPartnerAlert) {
          const [pairKey, alertId] = target.dataset.ackPartnerAlert.split('|');
          acknowledgePartnerAlert(pairKey, alertId);
          return;
        }
      });
    }

    // Delegated clicks inside main content
    const content = document.getElementById('app-content');

    content.addEventListener('click', (e) => {
      const target = e.target.closest('button, [data-select-member], [data-open-media], [data-sexlife-edit-tile]');
      if (!target) return;

      if (target.hasAttribute('data-open-advice-chat')) return switchView('advice');

      if (target.dataset.gotoView) return switchView(target.dataset.gotoView);

      if (target.dataset.openMember) {
        appState.selectedMemberId = target.dataset.openMember;
        appState.memberTab = 'profile';
        return switchView('members');
      }

      if (target.dataset.selectMember) {
        appState.selectedMemberId = target.dataset.selectMember;
        return renderApp();
      }

      if (target.dataset.memberTab) {
        appState.memberTab = target.dataset.memberTab;
        return renderApp();
      }

      if (target.dataset.kwOpenModule) {
        const modId = target.dataset.kwOpenModule;
        appState.partnerModule = modId;
        if (['moments', 'vault', 'notes', 'checkins', 'wishes', 'sexlife', 'aria'].includes(modId)) {
          appState.partnerTab = modId;
        }
        if (modId !== 'aria') appState.partnerAriaExpanded = false;
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (target.hasAttribute('data-kw-back-dashboard')) {
        appState.partnerModule = null;
        appState.partnerAriaExpanded = false;
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (target.dataset.partnerTab) {
        appState.partnerTab = target.dataset.partnerTab;
        appState.partnerModule = target.dataset.partnerTab;
        if (appState.partnerTab !== 'aria') appState.partnerAriaExpanded = false;
        return renderApp();
      }

      if (target.hasAttribute('data-goto-sexlife')) {
        appState.partnerTab = 'sexlife';
        appState.partnerModule = 'sexlife';
        appState.partnerAriaExpanded = false;
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (target.dataset.sexlifeSpin) return spinSexLifeWheel(target.dataset.sexlifeSpin);
      if (target.dataset.sexlifeResolveFork) {
        const [pk, route] = target.dataset.sexlifeResolveFork.split('|');
        return completeSexLifePrompt(pk, { pathRoute: route });
      }
      if (target.dataset.sexlifeResolveRole) {
        const [pk, role] = target.dataset.sexlifeResolveRole.split('|');
        return completeSexLifePrompt(pk, { dynamicRole: role });
      }
      if (target.dataset.sexlifeComplete) {
        const pk = target.dataset.sexlifeComplete;
        const note = document.getElementById('sexlife-prompt-note')?.value || '';
        const logMomentEl = document.getElementById('sexlife-log-moment');
        const logToMoments = Boolean(logMomentEl?.checked);
        appState.sexLifeLogMoment = logToMoments;
        return completeSexLifePrompt(pk, { note, logToMoments });
      }
      if (target.dataset.sexlifeReroll) return rerollSexLifePrompt(target.dataset.sexlifeReroll);
      if (target.dataset.sexlifeSkip) return skipSexLifePrompt(target.dataset.sexlifeSkip);
      if (target.dataset.sexlifeReplaceCustom) {
        return openSexLifeCustomModal(target.dataset.sexlifeReplaceCustom, { mode: 'achievement', replaceActivePrompt: true });
      }
      if (target.dataset.sexlifeAddCustom) {
        return openSexLifeCustomModal(target.dataset.sexlifeAddCustom, { mode: 'achievement' });
      }
      if (target.dataset.sexlifeToggleCustomize) {
        appState.sexLifeBoardCustomize = !appState.sexLifeBoardCustomize;
        return renderApp();
      }
      if (target.dataset.sexlifeEditTile) {
        const [pk, idxStr] = target.dataset.sexlifeEditTile.split('|');
        return openSexLifeCustomModal(pk, { mode: 'tile', tileIndex: Number(idxStr) });
      }
      if (target.dataset.sexlifeOpenDeck) {
        const [pk, tab] = target.dataset.sexlifeOpenDeck.split('|');
        return openSexLifeDeckModal(pk, tab || 'custom');
      }
      if (target.dataset.sexlifeToggleCoop) {
        const pk = target.dataset.sexlifeToggleCoop;
        if (!canAccessPairKey(pk)) return;
        const sp = ensurePartnerSpace(pk);
        const g = normalizeSexLifeSchema(sp, pk);
        g.sameDeviceCoop = g.sameDeviceCoop === false;
        persistState();
        renderApp();
        showToast(g.sameDeviceCoop ? '🤝 Co-op Mode ON — play together on one device' : '🔒 Turn Lock ON — each partner spins on their own device');
        return;
      }
      if (target.dataset.sexlifeFinishNow) {
        const pk = target.dataset.sexlifeFinishNow;
        if (!canAccessPairKey(pk)) return;
        const sp = ensurePartnerSpace(pk);
        const g = normalizeSexLifeSchema(sp, pk);
        g.status = 'finished';
        g.pendingPrompt = null;
        persistState();
        renderApp();
        showToast('👑 Grand Finale complete — crowning SEX LIFE winner!');
        return;
      }
      if (target.dataset.sexlifeNewGame) {
        const pk = target.dataset.sexlifeNewGame;
        if (!canAccessPairKey(pk)) return;
        if (!confirm('Start a new game of SEX LIFE? (Your custom achievement cards & custom board tiles will be kept!)')) return;
        return resetSexLifeGame(pk, { preserveCustom: true });
      }

      if (target.dataset.kwArtPreview) {
        const art = KW_MODULE_ARTWORK[target.dataset.kwArtPreview];
        if (art) openKwArtPreviewModal(art.src, art.label);
        return;
      }

      if (target.dataset.kwAvatarPreview) {
        openKwArtPreviewModal(
          target.dataset.kwAvatarPreview,
          target.dataset.kwAvatarTitle || 'Knot & Weave Avatar',
          { photo: true }
        );
        return;
      }

      if (target.hasAttribute('data-aria-reload')) {
        const frame = document.getElementById('partner-aria-iframe');
        if (frame) {
          const src = frame.getAttribute('src') || 'https://aria.bonded.me/';
          frame.setAttribute('src', src);
          showToast('Reloading Aria…');
        }
        return;
      }

      if (target.hasAttribute('data-aria-toggle-expand')) {
        appState.partnerAriaExpanded = !appState.partnerAriaExpanded;
        const card = document.getElementById('partner-aria-card');
        if (card) {
          card.classList.toggle('is-expanded', appState.partnerAriaExpanded);
          target.textContent = appState.partnerAriaExpanded ? '✕ Exit Full View' : '⛶ Expand';
        } else {
          renderApp();
        }
        return;
      }

      // Partner Connection controls (Adult · Parent / Guardian only)
      if (target.dataset.savePartner) {
        const mid = target.dataset.savePartner;
        if (!guardMemberEdit(mid)) return;
        const m = getMemberById(mid);
        if (!isParentGuardian(m)) return showToast('Partner selection is only available for Adult · Parent / Guardian profiles');
        const selVal = document.getElementById(`partner-select-${mid}`)?.value || null;
        const res = setMemberPartnerSelection(m, selVal);
        persistState();
        renderApp();
        if (res.mutualUnlocked && res.partner) {
          showToast(`💞 Partner link confirmed with ${res.partner.name}! Private Knot & Weave unlocked.`);
        } else if (res.partner) {
          showToast(`Selected ${res.partner.name} — waiting for them to select you back`);
        } else {
          showToast('Partner selection cleared');
        }
        return;
      }

      if (target.dataset.clearPartner) {
        const mid = target.dataset.clearPartner;
        if (!guardMemberEdit(mid)) return;
        const m = getMemberById(mid);
        if (m) {
          m.partnerSelectionId = null;
          persistState();
          renderApp();
          showToast('Partner link removed');
        }
        return;
      }

      if (target.dataset.acceptPartner) {
        const [mid, otherId] = target.dataset.acceptPartner.split('|');
        if (!guardMemberEdit(mid)) return;
        const m = getMemberById(mid);
        const res = setMemberPartnerSelection(m, otherId);
        persistState();
        renderApp();
        if (res.isMutual && res.partner) {
          showToast(`💞 Partner link confirmed with ${res.partner.name}! Knot & Weave is now unlocked.`);
        }
        return;
      }

      // Knot & Weave actions (Strictly gated to mutually linked partners & Admin)
      if (target.dataset.partnerSendAlert) {
        const [pairKey, fromMemberId] = target.dataset.partnerSendAlert.split('|');
        return sendPartnerAlert(pairKey, fromMemberId);
      }
      if (target.dataset.partnerAlertNote) {
        const [pairKey, fromMemberId] = target.dataset.partnerAlertNote.split('|');
        return openPartnerAlertNoteModal(pairKey, fromMemberId);
      }
      if (target.dataset.partnerStatusModal) {
        const [pairKey, memberId] = target.dataset.partnerStatusModal.split('|');
        return openPartnerStatusModal(pairKey, memberId);
      }
      if (target.hasAttribute('data-partner-enable-notifs')) {
        requestPhoneNotificationPermission();
        return;
      }
      if (target.dataset.partnerNotifSettings) {
        return openPartnerNotificationSettingsModal(target.dataset.partnerNotifSettings);
      }
      if (target.dataset.quickMood) {
        const [pairKey, memberId, label, emoji] = target.dataset.quickMood.split('|');
        if (updateMemberLiveStatus(pairKey, memberId, { mood: label, moodEmoji: emoji })) {
          renderApp();
          showToast(`${emoji} Mood updated to ${label}`);
        }
        return;
      }
      if (target.dataset.partnerReplyAlert) {
        const [pairKey, alertId, myId] = target.dataset.partnerReplyAlert.split('|');
        acknowledgePartnerAlert(pairKey, alertId);
        sendPartnerAlert(pairKey, myId);
        return;
      }
      if (target.dataset.partnerOpenAlert) {
        const [pairKey, alertId] = target.dataset.partnerOpenAlert.split('|');
        acknowledgePartnerAlert(pairKey, alertId);
        if (pairKey && canAccessPairKey(pairKey)) {
          appState.selectedPartnerPairKey = pairKey;
        }
        appState.partnerModule = 'vibe';
        switchView('partners');
        return;
      }
      if (target.dataset.ackPartnerAlert) {
        const [pairKey, alertId] = target.dataset.ackPartnerAlert.split('|');
        acknowledgePartnerAlert(pairKey, alertId);
        return;
      }
      if (target.dataset.qaOpenUpload) return openPartnerQaBankModal(target.dataset.qaOpenUpload, 'upload');
      if (target.dataset.qaOpenBank) return openPartnerQaBankModal(target.dataset.qaOpenBank, 'bank');
      if (target.dataset.qaOpenHistory) return openPartnerQaHistoryModal(target.dataset.qaOpenHistory);
      if (target.dataset.qaReroll) {
        const [pairKey, viewerId] = target.dataset.qaReroll.split('|');
        if (rerollTodayQa(pairKey, viewerId || null)) {
          renderApp();
          showToast('🎲 Drew a fresh random question for today!');
        }
        return;
      }
      if (target.dataset.qaAdminAs) {
        const [pairKey, memberId] = target.dataset.qaAdminAs.split('|');
        if (isAdmin() && canAccessPairKey(pairKey)) {
          appState.partnerQaAdminAs[pairKey] = memberId;
          renderApp();
        }
        return;
      }
      if (target.dataset.qaEdit) {
        const draftKey = target.dataset.qaEdit;
        appState.partnerQaEditing[draftKey] = true;
        renderApp();
        const ta = document.querySelector(`textarea[data-qa-draft-key="${CSS.escape(draftKey)}"]`);
        if (ta) {
          ta.focus();
          ta.setSelectionRange(ta.value.length, ta.value.length);
        }
        return;
      }
      if (target.dataset.qaCancelEdit) {
        const draftKey = target.dataset.qaCancelEdit;
        delete appState.partnerQaEditing[draftKey];
        delete appState.partnerQaDrafts[draftKey];
        renderApp();
        return;
      }

      if (target.dataset.partnerVaultFilter) {
        appState.partnerVaultFilter = target.dataset.partnerVaultFilter;
        return renderApp();
      }
      if (target.dataset.partnerNotesFilter) {
        appState.partnerNotesFilter = target.dataset.partnerNotesFilter;
        return renderApp();
      }
      if (target.dataset.partnerMoment) return openPartnerMomentModal(target.dataset.partnerMoment);
      if (target.dataset.partnerAvatars) {
        const [pairKey, focusMid] = target.dataset.partnerAvatars.split('|');
        return openSanctuaryAvatarModal(pairKey, focusMid || null);
      }
      if (target.dataset.partnerCheckin) return openPartnerCheckInModal(target.dataset.partnerCheckin);
      if (target.dataset.partnerWish) return openPartnerWishModal(target.dataset.partnerWish);
      if (target.dataset.partnerNote) return openPartnerNoteModal(target.dataset.partnerNote, false);
      if (target.dataset.partnerTokenNote) return openPartnerNoteModal(target.dataset.partnerTokenNote, true);

      if (target.dataset.partnerUploadMedia) {
        const [pairKey, col] = target.dataset.partnerUploadMedia.split('|');
        return openPartnerUploadMediaModal(pairKey, col || 'for-partner');
      }
      if (target.dataset.partnerPhotoshoot) {
        return openPartnerPhotoShootModal(target.dataset.partnerPhotoshoot, null);
      }
      if (target.dataset.partnerAddShootPhotos) {
        const [pairKey, shootId] = target.dataset.partnerAddShootPhotos.split('|');
        return openPartnerPhotoShootModal(pairKey, shootId);
      }
      if (target.dataset.openMedia) {
        const [pairKey, mediaId] = target.dataset.openMedia.split('|');
        return openMediaLightboxModal(pairKey, { type: 'media', mediaId });
      }
      if (target.dataset.openShootPhoto) {
        const [pairKey, shootId, idxStr] = target.dataset.openShootPhoto.split('|');
        return openMediaLightboxModal(pairKey, { type: 'shoot', shootId, photoIndex: Number(idxStr) || 0 });
      }
      if (target.dataset.toggleMediaWatched) {
        const [pairKey, mediaId] = target.dataset.toggleMediaWatched.split('|');
        if (!canAccessPairKey(pairKey)) return;
        const sp = ensurePartnerSpace(pairKey);
        const item = sp.media.find((x) => x.id === mediaId);
        if (item) {
          item.watched = !item.watched;
          persistState();
          renderApp();
          showToast(item.watched ? 'Marked video as watched' : 'Moved back to Watch Later');
        }
        return;
      }
      if (target.dataset.delPartnerMedia) {
        const [pairKey, mediaId] = target.dataset.delPartnerMedia.split('|');
        if (!canAccessPairKey(pairKey)) return;
        if (!confirm('Delete this private photo/video from your Partner Vault?')) return;
        const sp = ensurePartnerSpace(pairKey);
        const item = sp.media.find((x) => x.id === mediaId);
        sp.media = sp.media.filter((x) => x.id !== mediaId);
        if (item) PartnerMediaStore.deleteFile(item.id, item.storage);
        persistState();
        renderApp();
        showToast('Removed from Private Vault');
        return;
      }
      if (target.dataset.delPartnerShoot) {
        const [pairKey, shootId] = target.dataset.delPartnerShoot.split('|');
        if (!canAccessPairKey(pairKey)) return;
        if (!confirm('Delete this entire photo shoot album and its photos?')) return;
        const sp = ensurePartnerSpace(pairKey);
        const shoot = sp.photoShoots.find((x) => x.id === shootId);
        sp.photoShoots = sp.photoShoots.filter((x) => x.id !== shootId);
        if (shoot && Array.isArray(shoot.photos)) {
          for (const p of shoot.photos) PartnerMediaStore.deleteFile(p.id, p.storage);
        }
        persistState();
        renderApp();
        showToast('Photo shoot album deleted');
        return;
      }
      if (target.dataset.redeemPartnerToken) {
        const [pairKey, noteId] = target.dataset.redeemPartnerToken.split('|');
        return openRedeemTokenModal(pairKey, noteId);
      }
      if (target.dataset.fulfillTokenRedemption) {
        const [pairKey, noteId, redId] = target.dataset.fulfillTokenRedemption.split('|');
        if (!canAccessPairKey(pairKey)) return;
        const sp = ensurePartnerSpace(pairKey);
        const nt = sp.notes.find((x) => x.id === noteId);
        const rd = nt?.token?.redemptions?.find((r) => r.id === redId);
        if (rd && rd.status !== 'Fulfilled') {
          rd.status = 'Fulfilled';
          rd.fulfilledAt = todayIso();
          persistState();
          renderApp();
          showToast(`✓ Marked "${nt.token.actionTitle}" fulfilled — Trust, Happiness & Love boosted!`);
        }
        return;
      }

      if (target.dataset.togglePartnerWish) {
        const [pairKey, wid] = target.dataset.togglePartnerWish.split('|');
        if (!canAccessPairKey(pairKey)) return;
        const sp = ensurePartnerSpace(pairKey);
        const w = sp.wishes.find((x) => x.id === wid);
        if (w) {
          if (w.status === 'Enjoyed') {
            w.status = 'Open';
            w.enjoyedAt = null;
          } else {
            w.status = 'Enjoyed';
            w.enjoyedAt = todayIso();
            showToast('Marked shared & enjoyed — Happiness & Love boosted!');
          }
          persistState();
          renderApp();
        }
        return;
      }

      if (target.dataset.delPartnerMoment) {
        const [pairKey, id] = target.dataset.delPartnerMoment.split('|');
        if (!canAccessPairKey(pairKey)) return;
        const sp = ensurePartnerSpace(pairKey);
        sp.logs = sp.logs.filter((x) => x.id !== id);
        persistState();
        return renderApp();
      }
      if (target.dataset.delPartnerCheckin) {
        const [pairKey, id] = target.dataset.delPartnerCheckin.split('|');
        if (!canAccessPairKey(pairKey)) return;
        const sp = ensurePartnerSpace(pairKey);
        sp.checkIns = sp.checkIns.filter((x) => x.id !== id);
        persistState();
        return renderApp();
      }
      if (target.dataset.delPartnerWish) {
        const [pairKey, id] = target.dataset.delPartnerWish.split('|');
        if (!canAccessPairKey(pairKey)) return;
        const sp = ensurePartnerSpace(pairKey);
        sp.wishes = sp.wishes.filter((x) => x.id !== id);
        persistState();
        return renderApp();
      }
      if (target.dataset.delPartnerNote) {
        const [pairKey, id] = target.dataset.delPartnerNote.split('|');
        if (!canAccessPairKey(pairKey)) return;
        const sp = ensurePartnerSpace(pairKey);
        sp.notes = sp.notes.filter((x) => x.id !== id);
        persistState();
        return renderApp();
      }

      // Generic actions
      const action = target.dataset.action;
      if (action === 'add-member') return openMemberModal();
      if (action === 'log-emotional') return openEmotionalLogModal();
      if (action === 'log-fulfill') return openFulfillNeedModal();
      if (action === 'add-need') return openNeedModal();
      if (action === 'add-chore') return openChoreModal();
      if (action === 'add-goal') return openGoalModal();
      if (action === 'add-reward') return openRewardModal();
      if (action === 'add-finance') return openFinanceModal(null, 'expense');
      if (action === 'add-finance-income') return openFinanceModal(null, 'income');
      if (action === 'add-finance-resource') return openFinanceModal(null, 'expense');
      if (action === 'add-kid-purchase-overview') {
        const kidId = target.dataset.kidId || currentMemberId();
        if (kidId) return openKidPurchaseModal(kidId);
        return;
      }

      // Budget Planner navigation & Parents Budget actions
      if (target.dataset.budgetTab) {
        if (target.dataset.budgetTab === 'parents' && !canManageParentBudget()) {
          showToast('Parents Budget Planner is restricted to Parents / Guardians & Admin');
          return;
        }
        appState.budgetTab = target.dataset.budgetTab === 'kids' ? 'kids' : 'parents';
        return renderApp();
      }
      if (target.hasAttribute('data-open-parent-budget')) {
        if (!canManageParentBudget()) return showToast('Parents Budget Planner is for Parents & Admin');
        appState.budgetTab = 'parents';
        return switchView('finances');
      }
      if (target.dataset.openKidBudget) {
        appState.budgetTab = 'kids';
        appState.budgetSelectedKidId = target.dataset.openKidBudget;
        return switchView('finances');
      }
      if (target.dataset.parentSubtab) {
        appState.budgetParentSubtab = target.dataset.parentSubtab;
        return renderApp();
      }
      if (target.dataset.budgetMonthShift) {
        const delta = Number(target.dataset.budgetMonthShift) || 0;
        appState.budgetMonth = shiftMonthIso(appState.budgetMonth, delta);
        return renderApp();
      }
      if (target.hasAttribute('data-budget-month-today')) {
        appState.budgetMonth = localCurrentMonthIso();
        return renderApp();
      }
      if (target.hasAttribute('data-copy-prev-month')) {
        if (!guardParentBudget('copying last month’s budget')) return;
        const prevKey = shiftMonthIso(appState.budgetMonth, -1);
        const prev = getParentMonthData(prevKey, false);
        if (!prev) return showToast('No previous month budget found to copy');
        const curMonth = getParentMonthData(appState.budgetMonth, true);
        if ((curMonth.incomes.length > 0 || curMonth.bills.length > 0) && !confirm(`Copy income sources, category plans, and unpaid bills from ${fmtMonthLabel(prevKey)} into ${fmtMonthLabel(appState.budgetMonth)}?`)) {
          return;
        }
        curMonth.categoryBudgets = { ...curMonth.categoryBudgets, ...prev.categoryBudgets };
        for (const inc of prev.incomes) {
          if (inc.frequency === 'onetime') continue;
          curMonth.incomes.push({
            ...inc,
            id: uid('inc'),
            received: false,
            date: `${appState.budgetMonth}-01`,
          });
        }
        for (const b of prev.bills) {
          curMonth.bills.push({
            ...b,
            id: uid('bill'),
            paid: false,
            paidDate: null,
          });
        }
        persistState();
        renderApp();
        showToast(`Copied plan & recurring bills from ${fmtMonthLabel(prevKey)}`);
        return;
      }

      if (target.hasAttribute('data-p-add-income')) return openParentIncomeModal();
      if (target.dataset.pEditIncome) {
        const mData = getParentMonthData(appState.budgetMonth, false);
        const inc = mData?.incomes.find((x) => x.id === target.dataset.pEditIncome);
        if (inc) return openParentIncomeModal(inc);
        return;
      }
      if (target.dataset.pDelIncome) {
        if (!guardParentBudget('deleting income')) return;
        const mData = getParentMonthData(appState.budgetMonth, false);
        if (mData) mData.incomes = mData.incomes.filter((x) => x.id !== target.dataset.pDelIncome);
        persistState();
        return renderApp();
      }
      if (target.dataset.pToggleIncomeRec) {
        if (!guardParentBudget('updating income status')) return;
        const mData = getParentMonthData(appState.budgetMonth, false);
        const inc = mData?.incomes.find((x) => x.id === target.dataset.pToggleIncomeRec);
        if (inc) {
          inc.received = !inc.received;
          persistState();
          renderApp();
        }
        return;
      }

      if (target.hasAttribute('data-p-add-cat')) return openParentCategoryModal();
      if (target.dataset.pEditCat) {
        const cat = appState.data.budgetPlanner?.parent?.categories?.find((c) => c.id === target.dataset.pEditCat);
        if (cat) return openParentCategoryModal(cat);
        return;
      }
      if (target.dataset.pDelCat) {
        if (!guardParentBudget('deleting a budget category')) return;
        const catId = target.dataset.pDelCat;
        const cats = appState.data.budgetPlanner?.parent?.categories || [];
        if (cats.length <= 1) return showToast('Keep at least one budget category');
        const cat = cats.find((c) => c.id === catId);
        if (!cat || !confirm(`Delete category "${cat.name}"? Existing expenses will remain in your ledger.`)) return;
        appState.data.budgetPlanner.parent.categories = cats.filter((c) => c.id !== catId);
        persistState();
        return renderApp();
      }

      if (target.hasAttribute('data-p-add-expense')) return openParentExpenseModal();
      if (target.dataset.pAddExpenseCat) return openParentExpenseModal(target.dataset.pAddExpenseCat);
      if (target.dataset.pEditExpense) {
        const mData = getParentMonthData(appState.budgetMonth, false);
        const exp = mData?.expenses.find((x) => x.id === target.dataset.pEditExpense);
        if (exp) return openParentExpenseModal(exp.categoryId, exp);
        return;
      }
      if (target.dataset.pDelExpense) {
        if (!guardParentBudget('deleting an expense')) return;
        const mData = getParentMonthData(appState.budgetMonth, false);
        if (mData) mData.expenses = mData.expenses.filter((x) => x.id !== target.dataset.pDelExpense);
        persistState();
        return renderApp();
      }

      if (target.hasAttribute('data-p-add-bill')) return openParentBillModal();
      if (target.dataset.pEditBill) {
        const mData = getParentMonthData(appState.budgetMonth, false);
        const b = mData?.bills.find((x) => x.id === target.dataset.pEditBill);
        if (b) return openParentBillModal(b);
        return;
      }
      if (target.dataset.pDelBill) {
        if (!guardParentBudget('deleting a bill')) return;
        const mData = getParentMonthData(appState.budgetMonth, false);
        if (mData) mData.bills = mData.bills.filter((x) => x.id !== target.dataset.pDelBill);
        persistState();
        return renderApp();
      }
      if (target.dataset.pToggleBill) {
        if (!guardParentBudget('updating bill status')) return;
        const mData = getParentMonthData(appState.budgetMonth, false);
        const b = mData?.bills.find((x) => x.id === target.dataset.pToggleBill);
        if (b) {
          b.paid = !b.paid;
          b.paidDate = b.paid ? localTodayIso() : null;
          persistState();
          renderApp();
          showToast(b.paid ? `✓ Marked "${b.title}" paid` : `Marked "${b.title}" unpaid`);
        }
        return;
      }

      if (target.hasAttribute('data-p-add-sav')) return openParentSavingsGoalModal();
      if (target.dataset.pEditSav) {
        const g = appState.data.budgetPlanner?.parent?.savingsGoals?.find((x) => x.id === target.dataset.pEditSav);
        if (g) return openParentSavingsGoalModal(g);
        return;
      }
      if (target.dataset.pDelSav) {
        if (!guardParentBudget('deleting a savings fund')) return;
        const list = appState.data.budgetPlanner?.parent?.savingsGoals || [];
        const g = list.find((x) => x.id === target.dataset.pDelSav);
        if (!g || !confirm(`Remove savings fund "${g.title}"?`)) return;
        appState.data.budgetPlanner.parent.savingsGoals = list.filter((x) => x.id !== g.id);
        persistState();
        return renderApp();
      }
      if (target.dataset.pContribSav) return openParentSavingsContributionModal(target.dataset.pContribSav);

      // Kids Budget Planner actions
      if (target.dataset.selectKidBudget) {
        appState.budgetSelectedKidId = target.dataset.selectKidBudget;
        return renderApp();
      }
      if (target.dataset.kidSetAllowance) return openKidAllowanceModal(target.dataset.kidSetAllowance);
      if (target.dataset.kidNewPeriod) return openKidNewPeriodModal(target.dataset.kidNewPeriod);
      if (target.dataset.kidPlanAll) return openKidPlanAllModal(target.dataset.kidPlanAll);
      if (target.dataset.kidSmartSplit) {
        const kidId = target.dataset.kidSmartSplit;
        if (!guardKidBudgetEdit(kidId)) return;
        return applyKidSmartSplit(kidId, true);
      }
      if (target.dataset.kidAddBucket) return openKidBucketModal(target.dataset.kidAddBucket);
      if (target.dataset.kidEditBucket) {
        const [kidId, catId] = target.dataset.kidEditBucket.split('|');
        const kb = getKidBudget(kidId, false);
        const cat = kb?.categories.find((c) => c.id === catId);
        if (cat) return openKidBucketModal(kidId, cat);
        return;
      }
      if (target.dataset.kidDelBucket) {
        const [kidId, catId] = target.dataset.kidDelBucket.split('|');
        if (!guardKidBudgetEdit(kidId)) return;
        const kb = getKidBudget(kidId, false);
        const cat = kb?.categories.find((c) => c.id === catId);
        if (!cat || cat.kind === 'savings') return;
        if (!confirm(`Remove bucket "${cat.name}"?`)) return;
        kb.categories = kb.categories.filter((c) => c.id !== catId);
        persistState();
        return renderApp();
      }
      if (target.dataset.kidAddPurchase) {
        const [kidId, catId] = target.dataset.kidAddPurchase.split('|');
        return openKidPurchaseModal(kidId, catId || null);
      }
      if (target.dataset.kidEditPurchase) {
        const [kidId, pid] = target.dataset.kidEditPurchase.split('|');
        const kb = getKidBudget(kidId, false);
        const p = kb?.purchases.find((x) => x.id === pid);
        if (p) return openKidPurchaseModal(kidId, p.categoryId, p);
        return;
      }
      if (target.dataset.kidDelPurchase) {
        const [kidId, pid] = target.dataset.kidDelPurchase.split('|');
        if (!guardKidBudgetEdit(kidId)) return;
        const kb = getKidBudget(kidId, false);
        if (kb) kb.purchases = kb.purchases.filter((x) => x.id !== pid);
        persistState();
        return renderApp();
      }
      if (target.dataset.kidPurchaseFilter) {
        appState.budgetKidPurchaseFilter = target.dataset.kidPurchaseFilter;
        return renderApp();
      }
      if (target.dataset.kidAddWish) return openKidWishGoalModal(target.dataset.kidAddWish);
      if (target.dataset.kidEditWish) {
        const [kidId, gid] = target.dataset.kidEditWish.split('|');
        const kb = getKidBudget(kidId, false);
        const g = kb?.savingsGoals.find((x) => x.id === gid);
        if (g) return openKidWishGoalModal(kidId, g);
        return;
      }
      if (target.dataset.kidDelWish) {
        const [kidId, gid] = target.dataset.kidDelWish.split('|');
        if (!guardKidBudgetEdit(kidId)) return;
        const kb = getKidBudget(kidId, false);
        const g = kb?.savingsGoals.find((x) => x.id === gid);
        if (!g || !confirm(`Remove wish goal "${g.title}"?`)) return;
        if (!g.purchased && g.savedAmount > 0) {
          // Return saved money from this period's transfers or rollover so kid doesn't lose saved dollars
          const periodSavedForGoal = roundMoney(
            kb.savingsTransfers.filter((tr) => tr.goalId === gid).reduce((s, tr) => s + (Number(tr.amount) || 0), 0)
          );
          kb.savingsTransfers = kb.savingsTransfers.filter((tr) => tr.goalId !== gid);
          const olderSaved = Math.max(0, roundMoney(g.savedAmount - periodSavedForGoal));
          if (olderSaved > 0) kb.rolloverSavings = roundMoney(kb.rolloverSavings + olderSaved);
        }
        kb.savingsGoals = kb.savingsGoals.filter((x) => x.id !== gid);
        persistState();
        return renderApp();
      }
      if (target.dataset.kidSaveTransfer) {
        const [kidId, gid] = target.dataset.kidSaveTransfer.split('|');
        return openKidSaveTransferModal(kidId, gid || null);
      }
      if (target.dataset.kidBuyWish) {
        const [kidId, gid] = target.dataset.kidBuyWish.split('|');
        if (!guardKidBudgetEdit(kidId)) return;
        const kb = getKidBudget(kidId, false);
        const g = kb?.savingsGoals.find((x) => x.id === gid);
        if (g) {
          g.purchased = true;
          g.purchasedAt = localTodayIso();
          persistState();
          renderApp();
          showToast(`🎉 Congrats! You saved up and achieved "${g.title}"!`);
        }
        return;
      }

      // Brain Dump & Personal Notepad interactions
      if (target.dataset.msSelectProfile) {
        appState.mindspaceProfileKey = target.dataset.msSelectProfile;
        return renderApp();
      }
      if (target.dataset.openMyMindspace) {
        const myKey = target.dataset.openMyMindspace;
        appState.mindspaceProfileKey = myKey;
        if (appState.currentView === 'members' && myKey !== 'admin') {
          appState.selectedMemberId = myKey;
          appState.memberTab = 'braindump';
        }
        return renderApp();
      }
      if (target.dataset.msSubtab) {
        appState.mindspaceSubtab = target.dataset.msSubtab;
        return renderApp();
      }
      if (target.dataset.bdCatFilter) {
        appState.mindspaceCategoryFilter = target.dataset.bdCatFilter;
        return renderApp();
      }
      if (target.dataset.npFilter) {
        appState.notepadFilter = target.dataset.npFilter;
        return renderApp();
      }
      if (target.dataset.bdTogglePrivacy) {
        const pk = target.dataset.bdTogglePrivacy;
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        ms.privateToOwner = !ms.privateToOwner;
        persistState();
        renderApp();
        showToast(ms.privateToOwner
          ? '🔒 Brain Dump & Notepad set to Private (hidden from other family members)'
          : '🔓 Brain Dump & Notepad set to Family Read-Only');
        return;
      }
      if (target.dataset.bdHistory) {
        return openBrainDumpHistoryModal(target.dataset.bdHistory);
      }
      if (target.dataset.bdSample) {
        const pk = target.dataset.bdSample;
        if (!guardMindspaceEdit(pk)) return;
        appState.mindspaceDrafts[pk] = SAMPLE_BRAIN_DUMP_TEXT;
        renderApp();
        showToast('Loaded an example brain dump — click "Sort My Brain Dump" to see it in action!');
        return;
      }
      if (target.dataset.bdDictate) {
        return toggleBrainDumpVoiceDictation(target.dataset.bdDictate);
      }
      if (target.dataset.bdClearDraft) {
        const pk = target.dataset.bdClearDraft;
        appState.mindspaceDrafts[pk] = '';
        return renderApp();
      }
      if (target.dataset.bdSort) {
        const pk = target.dataset.bdSort;
        stopBrainDumpVoiceDictation();
        const ta = content.querySelector(`textarea[data-bd-draft-key="${CSS.escape(pk)}"]`);
        const raw = ta ? ta.value : (appState.mindspaceDrafts[pk] || '');
        processBrainDump(pk, raw);
        return;
      }
      if (target.dataset.bdAddItem) {
        const [pk, cat] = target.dataset.bdAddItem.split('|');
        return openAddOrEditBrainDumpItemModal(pk, null, cat || 'task');
      }
      if (target.dataset.bdEdit) {
        const [pk, itemId] = target.dataset.bdEdit.split('|');
        const ms = getProfileMindspace(pk, false);
        const item = ms.items.find((x) => x.id === itemId);
        if (item) openAddOrEditBrainDumpItemModal(pk, item);
        return;
      }
      if (target.dataset.bdToggleDone) {
        const [pk, itemId] = target.dataset.bdToggleDone.split('|');
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        const item = ms.items.find((x) => x.id === itemId);
        if (item) {
          item.done = !item.done;
          persistState();
          renderApp();
        }
        return;
      }
      if (target.dataset.bdToggleWn) {
        const [pk, itemId] = target.dataset.bdToggleWn.split('|');
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        const item = ms.items.find((x) => x.id === itemId);
        if (item) {
          item.wantNeedType = item.wantNeedType === 'want' ? 'need' : 'want';
          persistState();
          renderApp();
        }
        return;
      }
      if (target.dataset.bdTogglePin) {
        const [pk, itemId] = target.dataset.bdTogglePin.split('|');
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        const item = ms.items.find((x) => x.id === itemId);
        if (item) {
          item.pinned = !item.pinned;
          persistState();
          renderApp();
        }
        return;
      }
      if (target.dataset.bdDel) {
        const [pk, itemId] = target.dataset.bdDel.split('|');
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        ms.items = ms.items.filter((x) => x.id !== itemId);
        persistState();
        renderApp();
        return;
      }
      if (target.dataset.bdClearDone) {
        const pk = target.dataset.bdClearDone;
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        const before = ms.items.length;
        ms.items = ms.items.filter((x) => !x.done);
        const removed = before - ms.items.length;
        if (removed > 0) {
          persistState();
          renderApp();
          showToast(`Cleared ${removed} completed item${removed === 1 ? '' : 's'}`);
        }
        return;
      }
      if (target.dataset.bdPromoteChore) {
        const [pk, itemId] = target.dataset.bdPromoteChore.split('|');
        return promoteBrainDumpToChore(pk, itemId);
      }
      if (target.dataset.bdPromoteNeed) {
        const [pk, itemId] = target.dataset.bdPromoteNeed.split('|');
        return promoteBrainDumpToNeed(pk, itemId);
      }
      if (target.dataset.bdPromoteGoal) {
        const [pk, itemId] = target.dataset.bdPromoteGoal.split('|');
        return promoteBrainDumpToGoal(pk, itemId);
      }
      if (target.dataset.bdToNotepad) {
        const [pk, itemId] = target.dataset.bdToNotepad.split('|');
        return copyBrainDumpToNotepad(pk, itemId);
      }
      if (target.dataset.npToggleDone) {
        const [pk, itemId] = target.dataset.npToggleDone.split('|');
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        const item = ms.notepad.items.find((x) => x.id === itemId);
        if (item) {
          item.done = !item.done;
          persistState();
          renderApp();
        }
        return;
      }
      if (target.dataset.npToggleKind) {
        const [pk, itemId] = target.dataset.npToggleKind.split('|');
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        const item = ms.notepad.items.find((x) => x.id === itemId);
        if (item) {
          item.kind = item.kind === 'want' ? 'need' : 'want';
          persistState();
          renderApp();
        }
        return;
      }
      if (target.dataset.npEdit) {
        const [pk, itemId] = target.dataset.npEdit.split('|');
        return openEditNotepadItemModal(pk, itemId);
      }
      if (target.dataset.npDel) {
        const [pk, itemId] = target.dataset.npDel.split('|');
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        ms.notepad.items = ms.notepad.items.filter((x) => x.id !== itemId);
        persistState();
        renderApp();
        return;
      }
      if (target.dataset.npClearDone) {
        const pk = target.dataset.npClearDone;
        if (!guardMindspaceEdit(pk)) return;
        const ms = getProfileMindspace(pk, true);
        const before = ms.notepad.items.length;
        ms.notepad.items = ms.notepad.items.filter((x) => !x.done);
        const removed = before - ms.notepad.items.length;
        if (removed > 0) {
          persistState();
          renderApp();
          showToast(`Cleared ${removed} completed personal notepad item${removed === 1 ? '' : 's'}`);
        }
        return;
      }
      if (target.dataset.npInsertBullet || target.dataset.npInsertDate) {
        const pk = target.dataset.npInsertBullet || target.dataset.npInsertDate;
        if (!guardMindspaceEdit(pk)) return;
        const ta = content.querySelector(`textarea[data-np-freeform-key="${CSS.escape(pk)}"]`);
        const ms = getProfileMindspace(pk, true);
        const current = ta ? ta.value : (ms.notepad.freeform || '');
        const prefix = current && !current.endsWith('\n') ? '\n' : '';
        const snippet = target.dataset.npInsertBullet
          ? `${prefix}• `
          : `${prefix}— ${fmtPrettyDate(localTodayIso())} —\n`;
        const next = current + snippet;
        ms.notepad.freeform = next;
        ms.notepad.updatedAt = new Date().toISOString();
        appState.notepadSaveState[pk] = 'saved';
        persistState();
        renderApp();
        const nextTa = content.querySelector(`textarea[data-np-freeform-key="${CSS.escape(pk)}"]`);
        if (nextTa) {
          nextTa.focus();
          nextTa.setSelectionRange(next.length, next.length);
        }
        return;
      }
      if (target.dataset.npSortScratchpad) {
        const pk = target.dataset.npSortScratchpad;
        if (!guardMindspaceEdit(pk)) return;
        const ta = content.querySelector(`textarea[data-np-freeform-key="${CSS.escape(pk)}"]`);
        const ms = getProfileMindspace(pk, true);
        const raw = (ta ? ta.value : ms.notepad.freeform || '').trim();
        if (!raw) {
          showToast('Your personal scratchpad is empty — jot down some notes first');
          return;
        }
        processBrainDump(pk, raw);
        return;
      }

      // Member-scoped add/edit/delete
      if (target.dataset.editAvatar) return openMainAvatarModal({ type: 'member', memberId: target.dataset.editAvatar });
      if (target.hasAttribute('data-edit-admin-avatar')) return openMainAvatarModal({ type: 'admin' });
      if (target.dataset.editMember) return openMemberModal(getMemberById(target.dataset.editMember));
      if (target.dataset.deleteMember) {
        if (!guardAdmin('removing family members')) return;
        const m = getMemberById(target.dataset.deleteMember);
        if (!m || !confirm(`Remove ${m.name} and their associated entries?`)) return;
        clearStalePartnerReferences(m.id);
        if (appState.data.partnerSpaces && typeof appState.data.partnerSpaces === 'object') {
          for (const sp of Object.values(appState.data.partnerSpaces)) {
            if (sp?.avatars && typeof sp.avatars === 'object') {
              delete sp.avatars[m.id];
            }
          }
        }
        appState.data.members = appState.data.members.filter((x) => x.id !== m.id);
        appState.data.chores = appState.data.chores.filter((c) => c.assignedTo !== m.id);
        appState.data.goals = appState.data.goals.filter((g) => g.memberId !== m.id);
        appState.data.financialItems = appState.data.financialItems.filter((f) => f.memberId !== m.id);
        if (appState.data.budgetPlanner?.kids) delete appState.data.budgetPlanner.kids[m.id];
        if (appState.budgetSelectedKidId === m.id) appState.budgetSelectedKidId = null;
        if (appState.data.profileMindspaces) delete appState.data.profileMindspaces[m.id];
        if (appState.mindspaceProfileKey === m.id) appState.mindspaceProfileKey = isAdmin() ? 'admin' : null;
        appState.data.emotionalLogs = appState.data.emotionalLogs.filter((el) => el.giverId !== m.id && el.receiverId !== m.id);
        appState.data.needFulfillments = appState.data.needFulfillments.filter((nf) => nf.helperId !== m.id && nf.recipientId !== m.id);
        appState.data.redemptions = appState.data.redemptions.filter((rd) => rd.memberId !== m.id);
        if (appState.data.auth?.memberPins) delete appState.data.auth.memberPins[m.id];
        if (appState.selectedMemberId === m.id) appState.selectedMemberId = appState.data.members[0]?.id || null;
        if (appState.focusMemberId === m.id) appState.focusMemberId = 'all';
        persistState();
        renderApp();
        showToast(`Removed ${m.name}`);
        return;
      }

      if (target.dataset.addResp) return openResponsibilityModal(target.dataset.addResp);
      if (target.dataset.addOb) return openObligationModal(target.dataset.addOb);
      if (target.dataset.addNeedFor) return openNeedModal(target.dataset.addNeedFor);
      if (target.dataset.addChoreFor) return openChoreModal(target.dataset.addChoreFor);
      if (target.dataset.addGoalFor) return openGoalModal(target.dataset.addGoalFor);
      if (target.dataset.addFinFor) return openFinanceModal(target.dataset.addFinFor, 'income');
      if (target.dataset.logEmotionalAs) return openEmotionalLogModal(target.dataset.logEmotionalAs);
      if (target.dataset.logFulfillAs) return openFulfillNeedModal({ helperId: target.dataset.logFulfillAs });
      if (target.dataset.fulfillSpecific) {
        const [recipientId, needId] = target.dataset.fulfillSpecific.split('|');
        return openFulfillNeedModal({ helperId: currentMemberId() || null, recipientId, needId });
      }

      // Access & PIN controls
      if (target.hasAttribute('data-open-change-pin')) return openChangePinModal();
      if (target.hasAttribute('data-sign-out')) return signOut();
      if (target.hasAttribute('data-save-admin-name')) {
        if (!guardAdmin('renaming the admin profile')) return;
        const val = document.getElementById('set-admin-name')?.value.trim();
        if (!val) return showToast('Enter an Admin display name');
        ensureAuthSchema(appState.data);
        appState.data.auth.admin.name = val;
        persistState();
        renderApp();
        showToast('Updated Admin profile name');
        return;
      }
      if (target.dataset.adminSetPin) return openAdminSetPinModal(target.dataset.adminSetPin);
      if (target.dataset.adminClearPin) {
        if (!guardAdmin('clearing a member PIN')) return;
        const m = getMemberById(target.dataset.adminClearPin);
        if (!m || !confirm(`Clear ${m.name}’s PIN so they can set a new one on next sign-in?`)) return;
        setProfilePinHash({ type: 'member', memberId: m.id }, null);
        persistState();
        renderApp();
        showToast(`Cleared PIN for ${m.name}`);
        return;
      }

      // Deletions
      if (target.dataset.delResp) {
        const [mid, rid] = target.dataset.delResp.split('|');
        if (!guardMemberEdit(mid)) return;
        const m = getMemberById(mid);
        if (m) m.responsibilities = m.responsibilities.filter((r) => r.id !== rid);
        persistState();
        return renderApp();
      }
      if (target.dataset.delOb) {
        const [mid, oid] = target.dataset.delOb.split('|');
        if (!guardMemberEdit(mid)) return;
        const m = getMemberById(mid);
        if (m) m.obligations = m.obligations.filter((o) => o.id !== oid);
        persistState();
        return renderApp();
      }
      if (target.dataset.delNeed) {
        const [mid, nid] = target.dataset.delNeed.split('|');
        if (!guardMemberEdit(mid)) return;
        const m = getMemberById(mid);
        if (m) m.needs = m.needs.filter((n) => n.id !== nid);
        persistState();
        return renderApp();
      }
      if (target.dataset.delFulfill) {
        const nf = appState.data.needFulfillments.find((x) => x.id === target.dataset.delFulfill);
        if (!nf) return;
        if (!canDeleteFulfillment(nf)) return showToast('You can only delete your own logged care acts');
        appState.data.needFulfillments = appState.data.needFulfillments.filter((x) => x.id !== nf.id);
        persistState();
        return renderApp();
      }
      if (target.dataset.delEmo) {
        const el = appState.data.emotionalLogs.find((x) => x.id === target.dataset.delEmo);
        if (!el) return;
        if (!canDeleteEmotionalLog(el)) return showToast('You can only delete emotional logs you created');
        appState.data.emotionalLogs = appState.data.emotionalLogs.filter((x) => x.id !== el.id);
        persistState();
        return renderApp();
      }
      if (target.dataset.delChore) {
        const c = appState.data.chores.find((x) => x.id === target.dataset.delChore);
        if (!c) return;
        if (!canDeleteChore(c)) return showToast('Only the Household Admin can remove assigned chores');
        appState.data.chores = appState.data.chores.filter((x) => x.id !== c.id);
        persistState();
        return renderApp();
      }
      if (target.dataset.delGoal) {
        const g = appState.data.goals.find((x) => x.id === target.dataset.delGoal);
        if (!g) return;
        if (!guardMemberEdit(g.memberId)) return;
        appState.data.goals = appState.data.goals.filter((x) => x.id !== g.id);
        persistState();
        return renderApp();
      }
      if (target.dataset.delReward) {
        if (!guardAdmin('deleting household rewards')) return;
        appState.data.rewards = appState.data.rewards.filter((x) => x.id !== target.dataset.delReward);
        persistState();
        return renderApp();
      }
      if (target.dataset.delRedemption) {
        if (!guardAdmin('refunding or removing redemptions')) return;
        appState.data.redemptions = appState.data.redemptions.filter((x) => x.id !== target.dataset.delRedemption);
        persistState();
        showToast('Redemption removed & points returned');
        return renderApp();
      }
      if (target.dataset.delFin) {
        const f = appState.data.financialItems.find((x) => x.id === target.dataset.delFin);
        if (!f) return;
        if (!guardMemberEdit(f.memberId)) return;
        appState.data.financialItems = appState.data.financialItems.filter((x) => x.id !== f.id);
        persistState();
        return renderApp();
      }

      // Chores toggle & filter
      if (target.dataset.toggleChore) {
        const c = appState.data.chores.find((x) => x.id === target.dataset.toggleChore);
        if (!c) return;
        if (!canToggleChore(c)) return showToast('You can only check off your own chores');
        if (c.status === 'Completed') {
          c.status = 'Pending';
          c.completedAt = null;
        } else {
          c.status = 'Completed';
          c.completedAt = todayIso();
          showToast(`Completed! +${c.rewardPoints} pts for ${getMemberName(c.assignedTo)}`);
        }
        persistState();
        return renderApp();
      }
      if (target.dataset.choreFilter) {
        appState.choresFilterStatus = target.dataset.choreFilter;
        return renderApp();
      }

      // Household Blueprint & 3-Week Rotation
      if (target.dataset.blueprintTab) {
        appState.blueprintTab = target.dataset.blueprintTab;
        return renderApp();
      }
      if (target.dataset.blueprintWeek) {
        const wk = Number(target.dataset.blueprintWeek) || 1;
        ensureHouseholdBlueprintSchema(appState.data);
        appState.data.householdBlueprint.activeRotationWeek = [1, 2, 3].includes(wk) ? wk : 1;
        persistState();
        renderApp();
        showToast(`Viewing Week ${appState.data.householdBlueprint.activeRotationWeek} of the 3-week rotation`);
        return;
      }
      if (target.hasAttribute('data-blueprint-sync-week')) {
        if (!isAdmin() && !isParentGuardian(currentMember())) {
          return showToast('Only Parents / Guardians or Admin can sync the weekly rotation');
        }
        ensureHouseholdBlueprintSchema(appState.data);
        const wk = Number(appState.data.householdBlueprint?.activeRotationWeek) || 1;
        const count = syncRotationChoresForWeek(appState.data, wk);
        persistState();
        renderApp();
        showToast(`Synced ${count} rotating weekday chores to Week ${wk}`);
        return;
      }
      if (target.hasAttribute('data-blueprint-merge')) {
        if (!guardAdmin('filling missing blueprint items')) return;
        const added = applyHouseholdBlueprintToData(appState.data, { onlyIfEmpty: false });
        persistState();
        renderApp();
        showToast(added ? 'Filled missing household blueprint items' : 'All blueprint items are already present');
        return;
      }

      // Goals complete
      if (target.dataset.completeGoal) {
        const g = appState.data.goals.find((x) => x.id === target.dataset.completeGoal);
        if (!g) return;
        if (!guardMemberEdit(g.memberId)) return;
        g.progress = 100;
        g.status = 'Completed';
        g.completedAt = todayIso();
        persistState();
        renderApp();
        showToast(`🏆 Achievement unlocked! +${g.rewardPoints} pts`);
        return;
      }

      // Reward redemptions
      if (target.dataset.redeem) {
        const [memberId, rewardId] = target.dataset.redeem.split('|');
        return redeemReward(memberId, rewardId);
      }
      if (target.dataset.redeemShop) {
        const sel = document.getElementById('redeem-as-select');
        const memberId = isAdmin() ? sel?.value : currentMemberId();
        if (!memberId) return showToast('Select a family member first');
        return redeemReward(memberId, target.dataset.redeemShop);
      }
      if (target.dataset.toggleRedemption) {
        if (!guardAdmin('updating redemption fulfillment')) return;
        const rd = appState.data.redemptions.find((x) => x.id === target.dataset.toggleRedemption);
        if (rd) {
          rd.status = rd.status === 'Fulfilled' ? 'Claimed' : 'Fulfilled';
          persistState();
          renderApp();
        }
        return;
      }

      // Network / Cloud Sync / APK / Settings actions
      if (target.hasAttribute('data-pwa-install')) {
        if (appState.deferredInstallPrompt) {
          appState.deferredInstallPrompt.prompt();
          appState.deferredInstallPrompt.userChoice.then(() => {
            appState.deferredInstallPrompt = null;
            renderApp();
          }).catch(() => {});
        } else {
          openModal(
            '📲 Install HearthScale on Your Phone',
            `
              <div class="stack" style="gap:12px;font-size:0.9rem;">
                <div><strong>Android (Chrome):</strong> Tap the <strong>⋮</strong> menu in the top-right corner → tap <strong>Add to Home screen</strong> or <strong>Install app</strong> — or download the native <strong>HearthScale.apk</strong> directly from the button on this page.</div>
                <div><strong>iPhone / iPad (Safari):</strong> Tap the <strong>Share</strong> icon (square with arrow) → scroll down and tap <strong>Add to Home Screen</strong> → tap <strong>Add</strong>.</div>
                <div class="form-actions">
                  <button type="button" class="btn btn-primary" data-close-modal>Got It</button>
                </div>
              </div>
            `
          );
        }
        return;
      }
      if (target.hasAttribute('data-cloud-gen-room')) {
        const roomInput = document.getElementById('cloud-room-key');
        if (roomInput) roomInput.value = generateRoomKey();
        return;
      }
      if (target.hasAttribute('data-cloud-join-code')) {
        const codeInput = document.getElementById('cloud-quick-code');
        const parsed = decodeCloudSyncCode(codeInput?.value || '');
        if (!parsed) {
          showToast('⚠️ Invalid Family Sync Code — paste the full HS-SYNC:… code or invite link');
          return;
        }
        connectToCloudSync(parsed, { pushIfEmpty: true }).catch((err) => {
          showToast(`⚠️ ${err?.message || 'Could not connect to Cloud Sync'}`);
        });
        return;
      }
      if (target.hasAttribute('data-cloud-connect-default')) {
        connectToCloudSync(getDefaultCloudConfig(), { pushIfEmpty: true }).catch((err) => {
          showToast(`⚠️ ${err?.message || 'Could not enable Family Auto-Sync'}`);
        });
        return;
      }
      if (target.hasAttribute('data-cloud-sync-now')) {
        if (!appState.cloudConfig) return;
        cloudFetchSnapshot(appState.cloudConfig)
          .then(async (snap) => {
            if (snap && snap.state && snap.updatedAt && (!appState.data.updatedAt || snap.updatedAt > appState.data.updatedAt)) {
              applyRemoteCloudPayload(snap, false, { force: true });
            } else {
              await cloudPushSnapshot(appState.cloudConfig, appState.data);
              showToast('☁️ Cloud Sync is up to date');
            }
            renderApp();
          })
          .catch((err) => showToast(`⚠️ ${err?.message || 'Sync check failed'}`));
        return;
      }
      if (target.hasAttribute('data-cloud-disconnect')) {
        if (!confirm('Disconnect this device from Family Cloud Sync? Your local data will stay on this device.')) return;
        disconnectFromCloudSync();
        return;
      }
      if (target.dataset.copyText) {
        navigator.clipboard?.writeText(target.dataset.copyText);
        showToast('Copied to clipboard!');
        return;
      }
      if (target.hasAttribute('data-save-settings')) {
        if (!guardAdmin('changing household settings')) return;
        const fn = document.getElementById('set-family-name')?.value.trim();
        const cur = document.getElementById('set-currency')?.value.trim() || '$';
        const rate = Number(document.getElementById('set-labor-rate')?.value) || 20;
        if (fn) appState.data.familyName = fn;
        appState.data.currency = cur;
        appState.data.hourlyHouseholdRate = rate;
        persistState();
        renderApp();
        showToast('Household settings saved');
        return;
      }
      if (target.hasAttribute('data-export-json')) {
        if (!guardAdmin('exporting household backups')) return;
        const blob = new Blob([JSON.stringify(appState.data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `hearthscale-${todayIso()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Exported family backup JSON');
        return;
      }
      if (target.hasAttribute('data-reset-sample')) {
        if (!guardAdmin('resetting household entries')) return;
        if (!confirm('Clear all entries and reset to the Anderson-Sorrell Household members with empty logs? (Your Admin & Member PINs will be preserved.)')) return;
        const prevAuth = appState.data.auth ? JSON.parse(JSON.stringify(appState.data.auth)) : null;
        appState.data = createDefaultHouseholdData();
        if (prevAuth) appState.data.auth = prevAuth;
        ensureAuthSchema(appState.data);
        appState.focusMemberId = 'all';
        appState.selectedMemberId = appState.data.members[0]?.id || null;
        persistState();
        renderApp();
        showToast('Cleared all entries and kept household members');
        return;
      }
      if (target.hasAttribute('data-reset-blank')) {
        if (!guardAdmin('resetting to a blank household')) return;
        const name = prompt('Enter your household name:', appState.data.familyName || 'Our Family');
        if (name === null) return;
        const prevAdmin = appState.data.auth?.admin || null;
        appState.data = createBlankData(name.trim() || 'Our Family', prevAdmin);
        appState.focusMemberId = 'all';
        appState.selectedMemberId = null;
        persistState();
        renderApp();
        showToast('Started fresh blank household');
        return;
      }
    });

    // Delegated changes (sliders, selects, checkboxes, file import)
    content.addEventListener('change', (e) => {
      const t = e.target;

      if (t.id === 'partner-pair-select') {
        if (canAccessPairKey(t.value)) {
          appState.selectedPartnerPairKey = t.value;
          renderApp();
        }
        return;
      }

      if (t.hasAttribute('data-toggle-labor')) {
        if (!guardAdmin('changing household value settings')) {
          t.checked = appState.data.includeHouseholdLaborInValue;
          return;
        }
        appState.data.includeHouseholdLaborInValue = t.checked;
        persistState();
        renderApp();
        return;
      }

      if (t.id === 'budget-month-picker' && t.value) {
        appState.budgetMonth = t.value;
        renderApp();
        return;
      }

      if (t.hasAttribute('data-toggle-include-kids-allowance')) {
        if (!guardParentBudget('updating budget settings')) {
          t.checked = Boolean(appState.data.budgetPlanner?.includeKidsAllowanceInParentBudget);
          return;
        }
        ensureBudgetSchema(appState.data);
        appState.data.budgetPlanner.includeKidsAllowanceInParentBudget = t.checked;
        persistState();
        renderApp();
        return;
      }

      if (t.dataset.pCatLimit) {
        if (!guardParentBudget('updating category budget limit')) return renderApp();
        const catId = t.dataset.pCatLimit;
        const val = Math.max(0, roundMoney(t.value));
        const mObj = getParentMonthData(appState.budgetMonth, true);
        mObj.categoryBudgets[catId] = val;
        const cat = appState.data.budgetPlanner?.parent?.categories?.find((c) => c.id === catId);
        if (cat && cat.defaultMonthlyLimit === 0) cat.defaultMonthlyLimit = val;
        persistState();
        renderApp();
        return;
      }

      if (t.id === 'p-exp-filter-cat') {
        appState.budgetExpenseFilterCat = t.value || 'all';
        renderApp();
        return;
      }

      if (t.id === 'bd-hide-done') {
        appState.mindspaceHideDone = Boolean(t.checked);
        renderApp();
        return;
      }

      if (t.dataset.bdPrio) {
        const [pk, itemId] = t.dataset.bdPrio.split('|');
        if (!guardMindspaceEdit(pk)) return renderApp();
        const ms = getProfileMindspace(pk, true);
        const item = ms.items.find((x) => x.id === itemId);
        if (item && BRAIN_DUMP_PRIORITIES[t.value]) {
          item.priority = t.value;
          persistState();
          renderApp();
          showToast(`Priority set to ${BRAIN_DUMP_PRIORITIES[t.value].label}`);
        }
        return;
      }

      if (t.dataset.kidBucketPlan || t.dataset.kidBucketSlider) {
        const key = t.dataset.kidBucketPlan || t.dataset.kidBucketSlider;
        const [kidId, catId] = key.split('|');
        if (!guardKidBudgetEdit(kidId)) return renderApp();
        const kb = getKidBudget(kidId, true);
        const cat = kb?.categories.find((c) => c.id === catId);
        if (cat) {
          cat.plannedAmount = Math.max(0, roundMoney(t.value));
          persistState();
          renderApp();
        }
        return;
      }

      if (t.dataset.needStatus) {
        const [mid, nid] = t.dataset.needStatus.split('|');
        if (!guardMemberEdit(mid)) return renderApp();
        const m = getMemberById(mid);
        const need = m?.needs.find((n) => n.id === nid);
        if (need) {
          need.status = t.value;
          persistState();
          renderApp();
          showToast(`Updated need status to ${t.value}`);
        }
        return;
      }

      if (t.dataset.respSlider) {
        const [mid, rid] = t.dataset.respSlider.split('|');
        if (!guardMemberEdit(mid)) return renderApp();
        const m = getMemberById(mid);
        const resp = m?.responsibilities.find((r) => r.id === rid);
        if (resp) {
          resp.consistency = Number(t.value) || 0;
          persistState();
          renderApp();
        }
        return;
      }

      if (t.dataset.goalProgress) {
        const g = appState.data.goals.find((x) => x.id === t.dataset.goalProgress);
        if (!g) return;
        if (!guardMemberEdit(g.memberId)) return renderApp();
        g.progress = Number(t.value) || 0;
        if (g.progress >= 100) {
          g.status = 'Completed';
          g.completedAt = todayIso();
          showToast(`🏆 Achievement unlocked! +${g.rewardPoints} pts`);
        } else {
          g.status = 'Active';
          g.completedAt = null;
        }
        persistState();
        renderApp();
        return;
      }

      if (t.dataset.quickHorniness) {
        const [pairKey, memberId] = t.dataset.quickHorniness.split('|');
        const val = Number(t.value);
        if (updateMemberLiveStatus(pairKey, memberId, { horniness: val })) {
          const info = getHorninessInfo(val);
          renderApp();
          showToast(`${info.emoji} Horniness level set to ${val}/10 (${info.title})`);
        }
        return;
      }

      if (t.id === 'import-json-input' && t.files?.[0]) {
        if (!guardAdmin('importing family backups')) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!parsed || !Array.isArray(parsed.members)) throw new Error('Invalid format');
            appState.data = ensureAuthSchema(parsed);
            appState.focusMemberId = 'all';
            appState.selectedMemberId = parsed.members[0]?.id || null;
            persistState();
            renderApp();
            showToast('Imported family ledger successfully');
          } catch {
            showToast('Could not import file — invalid HearthScale JSON');
          }
        };
        reader.readAsText(t.files[0]);
      }
    });

    // Delegated input (preserve Daily Q&A drafts, Brain Dump drafts, Personal Notepad auto-save, live-preview sliders & searches)
    content.addEventListener('input', (e) => {
      const t = e.target;
      if (t?.dataset?.qaDraftKey) {
        appState.partnerQaDrafts[t.dataset.qaDraftKey] = t.value;
      }
      if (t?.dataset?.bdDraftKey) {
        const pk = t.dataset.bdDraftKey;
        appState.mindspaceDrafts[pk] = t.value;
        updateBrainDumpLivePreview(pk, t.value);
        return;
      }
      if (t?.id === 'bd-search') {
        appState.mindspaceSearch = t.value;
        const pos = t.selectionStart;
        renderApp();
        const nextInp = document.getElementById('bd-search');
        if (nextInp) {
          nextInp.focus();
          if (typeof pos === 'number') nextInp.setSelectionRange(pos, pos);
        }
        return;
      }
      if (t?.dataset?.npFreeformKey) {
        const pk = t.dataset.npFreeformKey;
        if (!canEditMindspace(pk)) return;
        const val = t.value;
        const ms = getProfileMindspace(pk, true);
        ms.notepad.freeform = val;
        ms.notepad.updatedAt = new Date().toISOString();
        appState.notepadSaveState[pk] = 'saving';
        const pill = content.querySelector(`[data-np-save-pill="${CSS.escape(pk)}"]`);
        if (pill) {
          pill.classList.add('is-saving');
          pill.textContent = '⏳ Saving…';
        }
        const wc = content.querySelector(`[data-np-word-count="${CSS.escape(pk)}"]`);
        if (wc) {
          const words = val.trim() ? val.trim().split(/\s+/).length : 0;
          wc.textContent = `${words} word${words === 1 ? '' : 's'}`;
        }
        clearTimeout(appState.notepadSaveTimers[pk]);
        appState.notepadSaveTimers[pk] = setTimeout(() => {
          persistState();
          appState.notepadSaveState[pk] = 'saved';
          const pNow = content.querySelector(`[data-np-save-pill="${CSS.escape(pk)}"]`);
          if (pNow) {
            pNow.classList.remove('is-saving');
            pNow.textContent = '✓ Saved';
          }
        }, 500);
        return;
      }
      if (t?.id === 'p-exp-search') {
        appState.budgetExpenseSearch = t.value;
        const pos = t.selectionStart;
        renderApp();
        const nextInp = document.getElementById('p-exp-search');
        if (nextInp) {
          nextInp.focus();
          if (typeof pos === 'number') nextInp.setSelectionRange(pos, pos);
        }
        return;
      }
      if (t?.dataset?.kidBucketSlider) {
        const key = t.dataset.kidBucketSlider;
        const numInp = content.querySelector(`input[data-kid-bucket-plan="${CSS.escape(key)}"]`);
        if (numInp) numInp.value = t.value;
      }
      if (t?.dataset?.quickHorniness) {
        const [, memberId] = t.dataset.quickHorniness.split('|');
        const val = Math.max(0, Math.min(10, Math.round(Number(t.value) || 0)));
        const info = getHorninessInfo(val);
        const pct = Math.max(4, val * 10);
        const pill = content.querySelector(`[data-horniness-pill="${CSS.escape(memberId)}"]`);
        if (pill) {
          pill.className = `vibe-heat-pill tier-${info.tier} tabular`;
          pill.textContent = `${info.emoji} ${val}/10 · ${info.title}`;
        }
        const bar = content.querySelector(`[data-horniness-bar="${CSS.escape(memberId)}"]`);
        if (bar) {
          bar.className = `horniness-bar-fill tier-${info.tier}`;
          bar.style.width = `${pct}%`;
        }
        const cap = content.querySelector(`[data-horniness-caption="${CSS.escape(memberId)}"]`);
        if (cap) {
          cap.textContent = info.detail;
        }
      }
    });

    // Flush pending freeform Personal Notepad save on blur
    content.addEventListener('focusout', (e) => {
      const t = e.target;
      if (t?.dataset?.npFreeformKey) {
        const pk = t.dataset.npFreeformKey;
        if (!canEditMindspace(pk)) return;
        if (appState.notepadSaveTimers[pk]) {
          clearTimeout(appState.notepadSaveTimers[pk]);
          delete appState.notepadSaveTimers[pk];
          const ms = getProfileMindspace(pk, true);
          ms.notepad.freeform = t.value;
          ms.notepad.updatedAt = new Date().toISOString();
          persistState();
          appState.notepadSaveState[pk] = 'saved';
          const pill = content.querySelector(`[data-np-save-pill="${CSS.escape(pk)}"]`);
          if (pill) {
            pill.classList.remove('is-saving');
            pill.textContent = '✓ Saved';
          }
        }
      }
    });

    // Delegated form submissions (Personal Notepad, Daily Random Q&A & Cloud Sync)
    content.addEventListener('submit', (e) => {
      const npForm = e.target.closest('[data-np-quick-form]');
      if (npForm) {
        e.preventDefault();
        const pk = npForm.dataset.npQuickForm;
        if (!guardMindspaceEdit(pk)) return;
        const textInp = npForm.querySelector('input[name="text"]');
        const kindSel = npForm.querySelector('select[name="kind"]');
        const timeSel = npForm.querySelector('select[name="timeframe"]');
        const text = textInp?.value.trim() || '';
        if (!text) return;
        const ms = getProfileMindspace(pk, true);
        ms.notepad.items.unshift({
          id: uid('np'),
          text,
          kind: kindSel?.value === 'want' ? 'want' : 'need',
          timeframe: ['Today', 'This Week', 'Someday'].includes(timeSel?.value) ? timeSel.value : 'This Week',
          done: false,
          createdAt: new Date().toISOString(),
        });
        persistState();
        renderApp();
        showToast(kindSel?.value === 'want' ? '✨ Added to your personal wants list' : '🌱 Added to your personal needs list');
        return;
      }

      if (e.target.id === 'cloud-sync-form') {
        e.preventDefault();
        const dbUrl = document.getElementById('cloud-db-url')?.value.trim() || '';
        const roomKey = document.getElementById('cloud-room-key')?.value.trim() || '';
        const authToken = document.getElementById('cloud-auth-token')?.value.trim() || '';
        const btn = document.getElementById('cloud-connect-btn');
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Connecting…';
        }
        connectToCloudSync({ dbUrl, roomKey, authToken }, { pushIfEmpty: true }).catch((err) => {
          appState.cloudStatus = 'error';
          appState.cloudError = err?.message || 'Could not connect to Firebase Realtime Database';
          renderApp();
          showToast(`⚠️ ${appState.cloudError}`);
        });
        return;
      }

      const form = e.target.closest('[data-qa-submit-form]');
      if (!form) return;
      e.preventDefault();
      const [pairKey, memberId] = form.dataset.qaSubmitForm.split('|');
      const textarea = form.querySelector('textarea[data-qa-draft-key]');
      const answerText = textarea ? textarea.value : '';
      if (submitPartnerQaAnswer(pairKey, memberId, answerText)) {
        renderApp();
        const members = getQaPairMembers(pairKey);
        const partner = members ? members.find((m) => m.id !== memberId) : null;
        showToast(
          partner
            ? `💌 Submitted! Your question & answer are now displayed above ${partner.name}’s Q&A.`
            : '💌 Daily Q&A answer submitted!'
        );
      }
    });
  }

  function redeemReward(memberId, rewardId) {
    if (!guardMemberEdit(memberId)) return;
    const member = getMemberById(memberId);
    const reward = appState.data.rewards.find((r) => r.id === rewardId);
    if (!member || !reward) return;
    const metrics = computeMemberMetrics(member);
    if (metrics.availablePoints < reward.costPoints) {
      showToast(`${member.name} needs ${reward.costPoints - metrics.availablePoints} more pts for this reward`);
      return;
    }
    appState.data.redemptions.unshift({
      id: uid('rd'),
      memberId: member.id,
      rewardId: reward.id,
      rewardTitle: reward.title,
      costPoints: reward.costPoints,
      date: todayIso(),
      status: 'Claimed',
    });
    persistState();
    renderApp();
    showToast(`${member.name} redeemed "${reward.title}"!`);
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      appState.deferredInstallPrompt = e;
      if (appState.currentView === 'network') renderApp();
    });

    function openKnotWeaveFromNotification(pairKey = null, alertId = null) {
      if (alertId && pairKey && canAccessPairKey(pairKey)) {
        acknowledgePartnerAlert(pairKey, alertId);
      }
      if (validateSession() && canAccessPartnerSpace()) {
        if (pairKey && canAccessPairKey(pairKey)) {
          appState.selectedPartnerPairKey = pairKey;
        }
        appState.partnerModule = 'vibe';
        switchView('partners');
      } else {
        appState.pendingOpenPartnersView = true;
      }
    }

    if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol) && !window.Capacitor) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
      navigator.serviceWorker.addEventListener('message', (event) => {
        const msg = event.data;
        if (msg && (msg.type === 'open-knot-weave' || msg.type === 'open-partners-view')) {
          openKnotWeaveFromNotification(msg.pairKey || null, msg.alertId || null);
        }
      });
    }

    // Handle native Android notification taps when running inside Capacitor APK
    try {
      const capLocal = window.Capacitor?.Plugins?.LocalNotifications;
      if (capLocal?.addListener) {
        capLocal.addListener('localNotificationActionPerformed', (action) => {
          const extra = action?.notification?.extra || {};
          if (extra.view === 'partners' || extra.pairKey) {
            openKnotWeaveFromNotification(extra.pairKey || null, extra.alertId || null);
          }
        });
      }
    } catch {}

    // Keep notification permission badge fresh when returning to the app from phone settings
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && appState.data) {
        syncNotificationPermissionState().then(() => {
          if (validateSession()) {
            checkIncomingPartnerAlerts({ notify: true });
            renderPartnerAlertBanner();
          }
        });
      }
    });

    bindGlobalEvents();
    initSyncAndData();
  });
})();

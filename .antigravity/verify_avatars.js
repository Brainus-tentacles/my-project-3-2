const fs = require('fs');
const http = require('http');
const path = require('path');
const { spawn } = require('child_process');
const assert = require('assert');

const ROOT = '/home/agent/workspace';
const SAMPLE_PNG_A = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const SAMPLE_PNG_B = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

async function testServerApi() {
  const port = 3491;
  const proc = spawn('node', ['server.js'], {
    cwd: ROOT,
    env: { ...process.env, PORT: String(port) },
    stdio: 'pipe',
  });

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Server start timeout')), 5000);
    proc.stdout.on('data', (d) => {
      if (d.toString().includes(`localhost:${port}`)) {
        clearTimeout(timer);
        resolve();
      }
    });
    proc.stderr.on('data', (d) => console.error('server stderr:', d.toString()));
  });

  try {
    const healthRes = await fetch(`http://localhost:${port}/api/health`);
    assert.strictEqual(healthRes.status, 200);
    const health = await healthRes.json();
    assert.strictEqual(health.ok, true);

    const htmlRes = await fetch(`http://localhost:${port}/`);
    assert.strictEqual(htmlRes.status, 200);
    const cssRes = await fetch(`http://localhost:${port}/styles.css`);
    assert.strictEqual(cssRes.status, 200);
    const cssText = await cssRes.text();
    assert.ok(cssText.includes('.avatar-img'), 'styles.css missing .avatar-img');
    assert.ok(cssText.includes('.avatar-btn-wrap'), 'styles.css missing .avatar-btn-wrap');
    assert.ok(cssText.includes('.sanctuary-avatar-grid'), 'styles.css missing .sanctuary-avatar-grid');

    const jsRes = await fetch(`http://localhost:${port}/app.js`);
    assert.strictEqual(jsRes.status, 200);

    // Test saving state with main avatars + separate sanctuary avatars
    const testState = {
      version: 5,
      familyName: 'Test Household',
      auth: { admin: { name: 'Admin', pinHash: null, avatar: SAMPLE_PNG_A }, memberPins: {} },
      members: [
        { id: 'm_1', name: 'Kadee', role: 'Mom', memberCategory: 'Adult', memberSubcategory: 'Parent / Guardian', partnerSelectionId: 'm_2', color: '#2c6e63', avatar: SAMPLE_PNG_A, responsibilities: [], obligations: [], needs: [] },
        { id: 'm_2', name: 'Wayne', role: 'Dad', memberCategory: 'Adult', memberSubcategory: 'Parent / Guardian', partnerSelectionId: 'm_1', color: '#3b5b8a', avatar: SAMPLE_PNG_B, responsibilities: [], obligations: [], needs: [] },
      ],
      partnerSpaces: {
        m_1__m_2: {
          checkIns: [], logs: [], wishes: [], notes: [], media: [], photoShoots: [],
          avatars: { m_1: SAMPLE_PNG_B, m_2: SAMPLE_PNG_A },
        },
      },
    };
    const putRes = await fetch(`http://localhost:${port}/api/state`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: testState, clientId: 'test' }),
    });
    assert.strictEqual(putRes.status, 200);

    const getRes = await fetch(`http://localhost:${port}/api/state`);
    const got = await getRes.json();
    assert.strictEqual(got.exists, true);
    assert.strictEqual(got.state.auth.admin.avatar, SAMPLE_PNG_A);
    assert.strictEqual(got.state.members[0].avatar, SAMPLE_PNG_A);
    assert.strictEqual(got.state.partnerSpaces.m_1__m_2.avatars.m_1, SAMPLE_PNG_B);
    assert.notStrictEqual(got.state.members[0].avatar, got.state.partnerSpaces.m_1__m_2.avatars.m_1);
    console.log('✓ Server API & static asset tests passed');
  } finally {
    proc.kill();
    // Clean up temporary data/family-state.json created by test
    const stateFile = path.join(ROOT, 'data', 'family-state.json');
    if (fs.existsSync(stateFile)) fs.unlinkSync(stateFile);
    const dataDir = path.join(ROOT, 'data');
    if (fs.existsSync(dataDir) && fs.readdirSync(dataDir).length === 0) fs.rmdirSync(dataDir);
  }
}

function testAppLogic() {
  const code = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');

  // Verify key invariants in app.js by running a lightweight sandboxed extraction of pure helpers
  const vm = require('vm');
  const storage = new Map();
  const sandbox = {
    console,
    Math,
    Date,
    Set,
    Map,
    Array,
    Object,
    JSON,
    String,
    Number,
    Boolean,
    RegExp,
    Promise,
    Error,
    setTimeout,
    clearTimeout,
    TextEncoder,
    localStorage: {
      getItem: (k) => storage.get(k) ?? null,
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k),
    },
    window: { location: { protocol: 'file:' }, scrollTo: () => {} },
    document: {
      addEventListener: () => {},
      getElementById: () => null,
      querySelectorAll: () => [],
      createElement: () => ({}),
    },
  };

  // Expose internal functions at end of IIFE for unit testing
  const instrumented = code.replace(
    'document.addEventListener(\'DOMContentLoaded\', () => {',
    `globalThis.__TEST__ = {
      appState,
      isValidAvatarDataUrl,
      renderAvatarHtml,
      renderMemberAvatar,
      renderAdminAvatar,
      renderSanctuaryAvatar,
      getMemberSanctuaryAvatar,
      setMemberSanctuaryAvatar,
      getActiveSanctuaryAvatarForMember,
      ensureAuthSchema,
      ensurePartnerSpace,
      createDefaultHouseholdData,
      setMemberPartnerSelection,
      getPairKey,
      renderPartnersView,
      renderMembersView,
      renderAccessView,
    };
    document.addEventListener('DOMContentLoaded', () => {`
  );

  vm.runInNewContext(instrumented, sandbox);
  const T = sandbox.__TEST__;
  assert.ok(T, 'Test hooks exposed');

  // 1. Data URL validation
  assert.strictEqual(T.isValidAvatarDataUrl(SAMPLE_PNG_A), true);
  assert.strictEqual(T.isValidAvatarDataUrl('javascript:alert(1)'), false);
  assert.strictEqual(T.isValidAvatarDataUrl('data:text/html;base64,abc'), false);
  assert.strictEqual(T.isValidAvatarDataUrl(''), false);
  assert.strictEqual(T.isValidAvatarDataUrl(null), false);

  // 2. Schema normalization strips bad avatars and preserves valid ones
  const d = T.createDefaultHouseholdData();
  d.auth.admin.avatar = 'javascript:bad';
  d.members[0].avatar = SAMPLE_PNG_A;
  d.members[1].avatar = 'not-an-image';
  d.partnerSpaces = {
    m_kadee__m_wayne: {
      avatars: { m_kadee: SAMPLE_PNG_B, m_wayne: 'bad-url' },
    },
  };
  T.ensureAuthSchema(d);
  assert.strictEqual(d.auth.admin.avatar, null);
  assert.strictEqual(d.members[0].avatar, SAMPLE_PNG_A);
  assert.strictEqual(d.members[1].avatar, null);
  assert.strictEqual(d.partnerSpaces.m_kadee__m_wayne.avatars.m_kadee, SAMPLE_PNG_B);
  assert.strictEqual(d.partnerSpaces.m_kadee__m_wayne.avatars.m_wayne, undefined);

  // 3. Separate rendering: Main Profile Avatar vs Partner Sanctuary Avatar
  T.appState.data = d;
  const kadee = d.members.find((m) => m.id === 'm_kadee');
  const wayne = d.members.find((m) => m.id === 'm_wayne');
  T.setMemberPartnerSelection(kadee, wayne.id);
  T.setMemberPartnerSelection(wayne, kadee.id);
  const pairKey = T.getPairKey(kadee.id, wayne.id);

  // Wayne has a main avatar ONLY, no sanctuary avatar yet
  wayne.avatar = SAMPLE_PNG_A;
  const wayneMainHtml = T.renderMemberAvatar(wayne);
  const wayneSanctuaryHtml = T.renderSanctuaryAvatar(pairKey, wayne);
  assert.ok(wayneMainHtml.includes(SAMPLE_PNG_A), 'Main avatar should render Wayne main photo');
  assert.ok(!wayneSanctuaryHtml.includes(SAMPLE_PNG_A), 'Sanctuary avatar must NEVER leak main profile avatar');
  assert.ok(wayneSanctuaryHtml.includes('>W<'), 'Sanctuary avatar should fall back to initials when unset');

  // Kadee has main = A, sanctuary = B
  const kadeeMainHtml = T.renderMemberAvatar(kadee);
  const kadeeSanctuaryHtml = T.renderSanctuaryAvatar(pairKey, kadee);
  assert.ok(kadeeMainHtml.includes(SAMPLE_PNG_A), 'Kadee main avatar should render A');
  assert.ok(!kadeeMainHtml.includes(SAMPLE_PNG_B), 'Kadee main avatar must NEVER render sanctuary photo B');
  assert.ok(kadeeSanctuaryHtml.includes(SAMPLE_PNG_B), 'Kadee sanctuary avatar should render B');
  assert.ok(!kadeeSanctuaryHtml.includes(SAMPLE_PNG_A), 'Kadee sanctuary avatar must NEVER render main photo A');

  // 4. Full view render checks!
  T.appState.session = { type: 'member', memberId: 'm_kadee' };
  const membersViewHtml = T.renderMembersView();
  assert.ok(membersViewHtml.includes(SAMPLE_PNG_A), 'Members view should display Kadee main avatar');
  assert.ok(!membersViewHtml.includes(SAMPLE_PNG_B), 'Members view must NEVER display Kadee sanctuary avatar');
  assert.ok(membersViewHtml.includes('data-edit-avatar="m_kadee"'), 'Members view should expose avatar edit trigger');

  const partnersViewHtml = T.renderPartnersView();
  assert.ok(partnersViewHtml.includes(SAMPLE_PNG_B), 'Partner Sanctuary view should display Kadee sanctuary avatar');
  assert.ok(!partnersViewHtml.includes(SAMPLE_PNG_A), 'Partner Sanctuary view must NEVER display Kadee or Wayne main avatars');
  assert.ok(partnersViewHtml.includes('data-partner-avatars='), 'Partner Sanctuary view should expose Sanctuary Avatars button');

  const accessViewHtml = T.renderAccessView();
  assert.ok(accessViewHtml.includes(SAMPLE_PNG_A), 'Access view should display Kadee main avatar');
  assert.ok(!accessViewHtml.includes(SAMPLE_PNG_B), 'Access view must NEVER display sanctuary avatar');

  // Admin avatar check
  d.auth.admin.avatar = SAMPLE_PNG_B;
  T.appState.session = { type: 'admin' };
  const adminAccessHtml = T.renderAccessView();
  assert.ok(adminAccessHtml.includes(SAMPLE_PNG_B), 'Admin Access view should display Admin avatar');
  assert.ok(adminAccessHtml.includes('data-edit-admin-avatar'), 'Admin Access view should expose Admin avatar edit trigger');

  console.log('✓ All avatar logic, isolation, schema & view render tests passed!');
}

(async () => {
  testAppLogic();
  await testServerApi();
})();

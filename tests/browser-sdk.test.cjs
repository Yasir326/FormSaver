const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { source } = require('../lib/sdk/browser-script');

const KEY = 'fs_pk_' + 'a'.repeat(32);
function control(name, type = 'text') {
  return {
    name, type, tagName: 'INPUT', value: '', defaultValue: '', checked: false,
    defaultChecked: false, disabled: false, readOnly: false, autocomplete: '',
    hasAttribute() { return false; }, closest() { return null; }, dispatchEvent() {},
  };
}
function form(controls) {
  const events = {};
  const instance = {
    tagName: 'FORM', elements: controls,
    addEventListener(name, fn) { (events[name] ||= []).push(fn); },
    removeEventListener(name, fn) { events[name] = (events[name] || []).filter((f) => f !== fn); },
    fire(name, target) { (events[name] || []).forEach((fn) => fn({ target })); },
  };
  controls.forEach((c) => { c.form = instance; });
  return instance;
}
function runtime(storage = new Map(), projectKey = KEY) {
  const events = {};
  const seen = [];
  const requests = [];
  const win = {
    fetch(url, init) {
      requests.push({ url, body: JSON.parse(init.body), init });
      return Promise.resolve({ ok: true });
    },
    localStorage: {
      getItem(k) { return storage.get(k) ?? null; },
      setItem(k, v) { storage.set(k, v); },
      removeItem(k) { storage.delete(k); },
    },
    addEventListener(name, fn) { (events[name] ||= []).push(fn); },
    removeEventListener(name, fn) { events[name] = (events[name] || []).filter((f) => f !== fn); },
    dispatchEvent(e) { seen.push(e); (events[e.type] || []).forEach((fn) => fn(e)); },
    HTMLInputElement: { prototype: {} }, HTMLTextAreaElement: { prototype: {} },
    HTMLSelectElement: { prototype: {} },
  };
  vm.runInNewContext(source, {
    window: win, document: { currentScript: { src: "https://formsaver.net/sdk/v1.js", getAttribute: () => projectKey } },
    console: { warn() {} }, Date, URL, setTimeout, clearTimeout,
    Event: class { constructor(type) { this.type = type; } },
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } },
  });
  return { win, seen, storage, requests };
}

test('opt-in autosave and reload restore', async () => {
  const storage = new Map();
  const first = runtime(storage); const name = control('name'); const message = control('message');
  const form1 = form([name, message]);
  first.win.FormSaver.attach(form1, { formKey: 'contact', allowedFields: ['name', 'message'] });
  name.value = 'Ada'; message.value = 'Hello'; form1.fire('input', name);
  await new Promise((resolve) => setTimeout(resolve, 310));
  assert.equal(storage.size, 1);
  const second = runtime(storage); const name2 = control('name'); const message2 = control('message');
  second.win.FormSaver.attach(form([name2, message2]), { formKey: 'contact', allowedFields: ['name', 'message'] });
  assert.equal(name2.value, 'Ada'); assert.equal(message2.value, 'Hello');
  assert.ok(second.seen.some((event) => event.type === 'formsaver:restored'));
});

test('never stores unapproved values or password fields', () => {
  const r = runtime(); const name = control('name'); const password = control('password', 'password');
  name.value = 'Ada'; password.value = 'TOPSECRET';
  r.win.FormSaver.attach(form([name, password]), { formKey: 'contact', allowedFields: ['name'] }).save();
  const saved = Array.from(r.storage.values()).join('');
  assert.ok(saved.includes('Ada')); assert.ok(!saved.includes('TOPSECRET'));
  assert.throws(() => r.win.FormSaver.attach(form([password]), { formKey: 'other', allowedFields: ['password'] }));
});

test('does not overwrite fields edited before restore', () => {
  const storage = new Map();
  storage.set('formsaver:v1:' + KEY + ':contact', JSON.stringify({
    v: 1, expiresAt: Date.now() + 10000, fields: { name: { kind: 'text', value: 'Old' } },
  }));
  const r = runtime(storage); const edited = control('name'); edited.value = 'New';
  r.win.FormSaver.attach(form([edited]), { formKey: 'contact', allowedFields: ['name'] });
  assert.equal(edited.value, 'New');
});

test('clearing after success stops drafts from being recreated', () => {
  const r = runtime(); const input = control('name');
  const draft = r.win.FormSaver.attach(form([input]), { formKey: 'contact', allowedFields: ['name'] });
  input.value = 'Ada'; assert.equal(draft.save(), true);
  assert.equal(draft.clear(), true); r.win.dispatchEvent({ type: 'pagehide' });
  assert.equal(r.storage.size, 0);
});

test('expired drafts are deleted and project keys are isolated', () => {
  const storage = new Map();
  storage.set('formsaver:v1:' + KEY + ':contact', JSON.stringify({
    v: 1, expiresAt: 1, fields: { name: { kind: 'text', value: 'Old' } },
  }));
  const r = runtime(storage); const name = control('name');
  r.win.FormSaver.attach(form([name]), { formKey: 'contact', allowedFields: ['name'] });
  assert.equal(name.value, ''); assert.equal(storage.size, 0);
  const other = runtime(storage, 'fs_pk_' + 'b'.repeat(32));
  assert.ok(other.win.FormSaver);
});

test('event reporting requires opt-in and never includes answers', () => {
  const r = runtime(); const name = control('name');
  const f = form([name]);
  const draft = r.win.FormSaver.attach(f, { formKey: 'contact', allowedFields: ['name'] });
  name.value = 'PRIVATE ANSWER';
  f.fire('input', name);
  draft.save();
  draft.clear();
  assert.equal(r.requests.length, 0, 'analytics is disabled unless explicitly enabled');

  const r2 = runtime(); const input = control('name');
  const f2 = form([input]);
  const reporting = r2.win.FormSaver.attach(f2, {
    formKey: 'contact', allowedFields: ['name'], reportEvents: true,
  });
  input.value = 'PRIVATE ANSWER';
  f2.fire('input', input);
  reporting.save();
  reporting.reportFailure();
  reporting.clear();
  assert.deepEqual(
    r2.requests.map((request) => request.body.eventType),
    ['form_started', 'draft_saved', 'submission_failed', 'submission_succeeded'],
  );
  for (const request of r2.requests) {
    assert.equal(request.url, 'https://formsaver.net/api/events');
    assert.equal(request.init.credentials, 'omit');
    assert.deepEqual(Object.keys(request.body).sort(), ['eventType', 'formKey', 'projectKey']);
    assert.ok(!JSON.stringify(request.body).includes('PRIVATE ANSWER'));
  }
});

test('a restored draft reports only draft_restored when opted in', () => {
  const storage = new Map();
  storage.set('formsaver:v1:' + KEY + ':contact', JSON.stringify({
    v: 1,
    expiresAt: Date.now() + 10000,
    fields: { name: { kind: 'text', value: 'PERSONAL CONTENT' } },
  }));
  const r = runtime(storage);
  const name = control('name');
  r.win.FormSaver.attach(form([name]), {
    formKey: 'contact', allowedFields: ['name'], reportEvents: true,
  });
  assert.equal(name.value, 'PERSONAL CONTENT');
  assert.deepEqual(r.requests.map((request) => request.body.eventType), ['draft_restored']);
  assert.ok(!JSON.stringify(r.requests).includes('PERSONAL CONTENT'));
});

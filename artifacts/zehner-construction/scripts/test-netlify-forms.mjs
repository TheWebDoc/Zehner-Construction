import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = await readFile(resolve(root, 'src/site/netlify-forms.ts'), 'utf8');
async function load(env) {
  const js = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText.replaceAll('import.meta.env', JSON.stringify(env));
  return import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
}
const fields = {
  fullName: '  Form Verification  ',
  phone: ' 2505550100 ',
  email: ' test+netlify@example.invalid ',
  service: 'Custom Carpentry / Furniture',
  message: 'A table & built-ins + shelving\nKelowna',
  website: '',
};
const prod = await load({ DEV: false, BASE_URL: '/' });
const params = new URLSearchParams(prod.encodeContactForm(fields));
assert.equal(params.get('form-name'), 'contact');
assert.equal(params.get('fullName'), 'Form Verification');
assert.equal(params.get('email'), 'test+netlify@example.invalid');
assert.equal(params.get('message'), fields.message);
assert.equal(params.get('service'), fields.service);
assert.equal(params.get('website'), '');
assert.equal(new URLSearchParams(prod.encodeContactForm({ ...fields, message: '' })).get('message'), '');

const originalFetch = globalThis.fetch;
try {
  let calls = 0;
  globalThis.fetch = async (url, init) => {
    calls++;
    assert.equal(url, '/');
    assert.equal(init.method, 'POST');
    assert.equal(init.headers['Content-Type'], 'application/x-www-form-urlencoded');
    assert.equal(new URLSearchParams(init.body).get('form-name'), 'contact');
    assert.equal(new URLSearchParams(init.body).get('phone'), '2505550100');
    return new Response('Accepted', { status: 200 });
  };
  await prod.submitContactForm(fields);
  assert.equal(calls, 1);
  globalThis.fetch = async () => new Response('Not detected', { status: 404 });
  await assert.rejects(prod.submitContactForm(fields), /could not be submitted/);
  globalThis.fetch = async () => new Response('Unavailable', { status: 503 });
  await assert.rejects(prod.submitContactForm(fields), /could not be submitted/);
  globalThis.fetch = async () => { throw new TypeError('Network unavailable'); };
  await assert.rejects(prod.submitContactForm(fields), /Network unavailable/);
  const dev = await load({ DEV: true, BASE_URL: '/' });
  globalThis.fetch = async () => { assert.fail('Preview must never POST visitor details'); };
  await assert.rejects(dev.submitContactForm(fields), /preview cannot send inquiries/);
} finally {
  globalThis.fetch = originalFetch;
}

const html = await readFile(resolve(root, 'dist/public/index.html'), 'utf8');
const component = await readFile(resolve(root, 'src/site/QuoteForm.tsx'), 'utf8');
const definition = html.match(/<form\b[^>]*name="contact"[^>]*>[\s\S]*?<\/form>/)?.[0];
assert.ok(definition, 'Built HTML must contain the static Netlify form definition');
assert.match(definition, /data-netlify="true"/);
assert.match(definition, /data-netlify-honeypot="website"/);
for (const name of ['form-name', 'fullName', 'phone', 'email', 'service', 'message', 'website']) {
  assert.ok(definition.includes(`name="${name}"`), `Static definition missing ${name}`);
  assert.ok(component.includes(`name="${name}"`), `React form missing ${name}`);
  assert.ok(params.has(name), `Encoded request missing ${name}`);
}
assert.doesNotMatch(component, /useSubmitQuoteRequest|\/api\/quote-requests/);
assert.match(await readFile(resolve(root, 'dist/public/_redirects'), 'utf8'), /\/\*\s+\/index\.html\s+200/);
console.log('Netlify form checks passed: detection, matching fields, encoding, successful/failed responses, optional message, preview guard, and routing.');

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const json = path => JSON.parse(read(path));
const data = { model: json('examples/concurrency.rim.json'), derivations: json('examples/concurrency.derivations.json'), evidence: json('evidence/concurrency.json') };
const marker = '/*__RIM_DATA__*/';
const template = read('site/explorer.template.html');
if (template.split(marker).length !== 2) throw Error('Expected one data placeholder');
const literal = JSON.stringify(data).replace(/</g, '\\u003c');
const html = template.replace(marker, () => 'const data = ' + literal + ';');
for (const target of ['docs/public/rim-explorer.html','artifacts/rim-explorer.html']) {
  mkdirSync(new URL(target.substring(0,target.lastIndexOf('/'))+'/', root), { recursive: true });
  writeFileSync(new URL(target,root),html);
}
console.log('Generated self-contained RIM Explorer from the canonical records.');

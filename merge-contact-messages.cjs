// Run from the portfolio root. Validate both inputs before modifying either file.
const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const changes = ['en', 'bn'].map((lang) => {
  const target = path.join(root, 'messages', `${lang}.json`);
  const original = fs.readFileSync(target, 'utf8');
  const current = JSON.parse(original.replace(/^\uFEFF/, ''));
  const addition = JSON.parse(fs.readFileSync(path.join(__dirname, `contact.${lang}.json`), 'utf8'));
  if (!current || typeof current !== 'object' || Array.isArray(current)) throw new Error(`${target}: expected a JSON object`);
  return { target, original, output: JSON.stringify({ ...current, Contact: { ...current.Contact, ...addition.Contact } }, null, 2) + '\n' };
});
for (const item of changes) {
  const backup = `${item.target}.contact-${Date.now()}.bak`;
  fs.writeFileSync(backup, item.original, { flag: 'wx' });
  fs.writeFileSync(item.target, item.output, 'utf8');
  console.log(`Updated ${item.target}\nBackup: ${backup}`);
}

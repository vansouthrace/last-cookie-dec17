import fs from 'node:fs';

// One-line, family-friendly excuse for eating the last Christmas cookie.
const entry = "It whispered 'save me from the stale tin,' so I heroically relocated it to my stomach for safekeeping.\n";

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry);
console.log('Wrote /output/entry.txt:', entry.trim().length, 'characters');

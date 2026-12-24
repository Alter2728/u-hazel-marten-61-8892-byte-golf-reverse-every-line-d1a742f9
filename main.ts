import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].replace(/in$/, 'out'), readFileSync('/input/' + readdirSync('/input')[0], 'utf8') ? readFileSync('/input/' + readdirSync('/input')[0], 'utf8').replace(/\n$/, '').split('\n').map((line) => [...line].reverse().join('')).join('\n') + '\n' : '');

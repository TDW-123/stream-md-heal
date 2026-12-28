import { readFileSync } from 'node:fs';
import { healMarkdown } from './index.js';

const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) {
  console.log('stream-md-heal v1.0.0\nUsage: stream-md-heal [file]   (or pipe markdown via stdin)');
  process.exit(0);
}
if (argv.includes('--version') || argv.includes('-v')) { console.log('1.0.0'); process.exit(0); }
const input = argv[0] ? readFileSync(argv[0], 'utf8') : readFileSync(0, 'utf8');
process.stdout.write(healMarkdown(input));

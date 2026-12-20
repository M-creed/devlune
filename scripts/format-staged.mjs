import { spawnSync } from 'node:child_process';
import path from 'node:path';

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
  return result;
}

const staged = spawnSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'], {
  encoding: 'buffer',
});
if (staged.error) throw staged.error;
if (staged.status !== 0) process.exit(staged.status ?? 1);

const files = staged.stdout.toString('utf8').split('\0').filter(Boolean);
if (files.length === 0) process.exit(0);

const prettierCli = path.resolve('node_modules/prettier/bin/prettier.cjs');
run(process.execPath, [prettierCli, '--write', '--ignore-unknown', '--', ...files]);
run('git', ['add', '--', ...files]);

import { useMemo, useState } from 'react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import {
  describePermissions,
  emptyPermissions,
  fromOctal,
  fromSymbolic,
  toOctal,
  toSymbolic,
} from '../../lib/permissions';
import type { PermissionBits } from '../../lib/permissions';
import { useTr } from '../../i18n';

const GROUPS: { key: 'owner' | 'group' | 'others'; label: string }[] = [
  { key: 'owner', label: 'Owner' },
  { key: 'group', label: 'Group' },
  { key: 'others', label: 'Others' },
];

const PERMS: { key: 'read' | 'write' | 'execute'; label: string; value: number }[] = [
  { key: 'read', label: 'Read', value: 4 },
  { key: 'write', label: 'Write', value: 2 },
  { key: 'execute', label: 'Execute', value: 1 },
];

export default function PermissionsCalculator() {
  const tr = useTr();
  const [bits, setBits] = useState<PermissionBits>(() => {
    const result = fromOctal('755');
    return result.ok ? result.value : emptyPermissions();
  });
  const [octalInput, setOctalInput] = useState('');
  const [symbolicInput, setSymbolicInput] = useState('');

  const octal = toOctal(bits);
  const symbolic = toSymbolic(bits);
  const notes = describePermissions(bits);

  const octalParsed = octalInput.trim() ? fromOctal(octalInput) : null;
  const symbolicParsed = symbolicInput.trim() ? fromSymbolic(symbolicInput) : null;

  const toggle = (group: 'owner' | 'group' | 'others', key: 'read' | 'write' | 'execute') => {
    setBits((current) => ({
      ...current,
      [group]: { ...current[group], [key]: !current[group][key] },
    }));
  };

  const setSpecial = (key: 'setuid' | 'setgid' | 'sticky') => {
    setBits((current) => ({ ...current, [key]: !current[key] }));
  };

  const examples = useMemo(
    () => [
      { mode: '644', meaning: 'Regular file: owner reads and writes, everyone else reads.' },
      { mode: '755', meaning: 'Executable or directory: owner full, others read and execute.' },
      { mode: '600', meaning: 'Private file: only the owner can read or write.' },
      { mode: '700', meaning: 'Private directory: only the owner can enter it.' },
    ],
    [],
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Permissions')}
          actions={
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setBits(emptyPermissions())}
            >
              {tr('Reset')}
            </button>
          }
        />
        <div className="overflow-hidden rounded-lg border border-line">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-2 text-[0.7rem] uppercase tracking-wider text-muted">
                <th className="px-3 py-2 text-left font-medium">{tr('Who')}</th>
                {PERMS.map((perm) => (
                  <th key={perm.key} className="px-3 py-2 text-left font-medium">
                    {perm.label}
                  </th>
                ))}
                <th className="px-3 py-2 text-left font-medium">{tr('Digit')}</th>
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((group) => {
                const digit =
                  (bits[group.key].read ? 4 : 0) +
                  (bits[group.key].write ? 2 : 0) +
                  (bits[group.key].execute ? 1 : 0);
                return (
                  <tr key={group.key} className="border-t border-line">
                    <td className="px-3 py-2 text-fg-soft">{group.label}</td>
                    {PERMS.map((perm) => (
                      <td key={perm.key} className="px-3 py-2">
                        <input
                          type="checkbox"
                          checked={bits[group.key][perm.key]}
                          onChange={() => toggle(group.key, perm.key)}
                          aria-label={`${group.label} ${perm.label}`}
                          className="h-4 w-4 accent-[var(--brand)]"
                        />
                      </td>
                    ))}
                    <td className="px-3 py-2 font-mono text-fg">{digit}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={bits.setuid}
              onChange={() => setSpecial('setuid')}
              className="accent-[var(--brand)]"
            />
            {tr('setuid')}
          </label>
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={bits.setgid}
              onChange={() => setSpecial('setgid')}
              className="accent-[var(--brand)]"
            />
            {tr('setgid')}
          </label>
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={bits.sticky}
              onChange={() => setSpecial('sticky')}
              className="accent-[var(--brand)]"
            />
            {tr('sticky bit')}
          </label>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-line bg-surface-2 px-3 py-2">
            <div className="flex items-center justify-between">
              <span className="text-[0.68rem] uppercase tracking-wider text-muted">
                {tr('Octal')}
              </span>
              <CopyButton value={octal} compact label={tr('Copy octal')} />
            </div>
            <p className="font-mono text-lg text-fg">{octal}</p>
          </div>
          <div className="rounded-lg border border-line bg-surface-2 px-3 py-2">
            <div className="flex items-center justify-between">
              <span className="text-[0.68rem] uppercase tracking-wider text-muted">
                {tr('Symbolic')}
              </span>
              <CopyButton value={symbolic} compact label={tr('Copy symbolic')} />
            </div>
            <p className="font-mono text-lg text-fg">{symbolic}</p>
          </div>
        </div>

        <p className="mt-3 font-mono text-xs text-muted">
          {tr('chmod')} {octal} {tr('path')}
        </p>
        <ul className="mt-2 space-y-1 text-[0.8rem] text-muted">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Convert a mode')} />
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="octal-input">
              {tr('Octal mode')}
            </label>
            <input
              id="octal-input"
              className="input font-mono text-xs"
              value={octalInput}
              onChange={(event) => setOctalInput(event.target.value)}
              placeholder="755"
              spellCheck={false}
            />
            {octalParsed ? (
              octalParsed.ok ? (
                <div className="mt-2 rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm">
                  <span className="font-mono text-fg">{toSymbolic(octalParsed.value)}</span>
                  <span className="ml-2 text-muted">({toOctal(octalParsed.value)})</span>
                  <button
                    type="button"
                    className="btn btn-sm ml-2"
                    onClick={() => setBits(octalParsed.value)}
                  >
                    {tr('Use these permissions')}
                  </button>
                </div>
              ) : (
                <ErrorNote>{octalParsed.error}</ErrorNote>
              )
            ) : null}
          </div>

          <div>
            <label className="label" htmlFor="symbolic-input">
              {tr('Symbolic mode')}
            </label>
            <input
              id="symbolic-input"
              className="input font-mono text-xs"
              value={symbolicInput}
              onChange={(event) => setSymbolicInput(event.target.value)}
              placeholder="rwxr-xr-x"
              spellCheck={false}
            />
            {symbolicParsed ? (
              symbolicParsed.ok ? (
                <div className="mt-2 rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm">
                  <span className="font-mono text-fg">{toOctal(symbolicParsed.value)}</span>
                  <button
                    type="button"
                    className="btn btn-sm ml-2"
                    onClick={() => setBits(symbolicParsed.value)}
                  >
                    {tr('Use these permissions')}
                  </button>
                </div>
              ) : (
                <ErrorNote>{symbolicParsed.error}</ErrorNote>
              )
            ) : null}
          </div>

          <div>
            <p className="mb-1.5 text-[0.7rem] uppercase tracking-wider text-muted">
              {tr('Common modes')}
            </p>
            <ul className="space-y-1">
              {examples.map((example) => (
                <li
                  key={example.mode}
                  className="rounded border border-line bg-surface-2 px-2.5 py-1.5 text-[0.78rem]"
                >
                  <span className="font-mono text-fg">{example.mode}</span>
                  <span className="ml-2 text-muted">{example.meaning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Panel>
    </div>
  );
}

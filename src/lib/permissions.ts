export interface PermissionBits {
  owner: { read: boolean; write: boolean; execute: boolean };
  group: { read: boolean; write: boolean; execute: boolean };
  others: { read: boolean; write: boolean; execute: boolean };
  setuid: boolean;
  setgid: boolean;
  sticky: boolean;
}

export type PermissionsResult = { ok: true; value: PermissionBits } | { ok: false; error: string };

export function emptyPermissions(): PermissionBits {
  const blank = () => ({ read: false, write: false, execute: false });
  return {
    owner: blank(),
    group: blank(),
    others: blank(),
    setuid: false,
    setgid: false,
    sticky: false,
  };
}

export function toOctal(bits: PermissionBits): string {
  const triplet = (part: { read: boolean; write: boolean; execute: boolean }) =>
    (part.read ? 4 : 0) + (part.write ? 2 : 0) + (part.execute ? 1 : 0);
  const special = (bits.setuid ? 4 : 0) + (bits.setgid ? 2 : 0) + (bits.sticky ? 1 : 0);
  const base = `${triplet(bits.owner)}${triplet(bits.group)}${triplet(bits.others)}`;
  return special > 0 ? `${special}${base}` : base;
}

export function toSymbolic(bits: PermissionBits): string {
  const part = (
    values: { read: boolean; write: boolean; execute: boolean },
    special: boolean,
    specialChar: string,
  ) => {
    const read = values.read ? 'r' : '-';
    const write = values.write ? 'w' : '-';
    let execute: string;
    if (special) execute = values.execute ? specialChar : specialChar.toUpperCase();
    else execute = values.execute ? 'x' : '-';
    return `${read}${write}${execute}`;
  };
  return (
    part(bits.owner, bits.setuid, 's') +
    part(bits.group, bits.setgid, 's') +
    part(bits.others, bits.sticky, 't')
  );
}

export function fromOctal(input: string): PermissionsResult {
  const value = input.trim();
  if (!value) return { ok: false, error: 'Enter an octal mode such as 755.' };
  if (!/^[0-7]{3,4}$/.test(value)) {
    return { ok: false, error: 'An octal mode has three or four digits, each from 0 to 7.' };
  }
  const padded = value.padStart(4, '0');
  const special = Number(padded[0]);
  const digits = padded.slice(1).split('').map(Number);

  const build = (digit: number) => ({
    read: (digit & 4) !== 0,
    write: (digit & 2) !== 0,
    execute: (digit & 1) !== 0,
  });

  return {
    ok: true,
    value: {
      owner: build(digits[0] ?? 0),
      group: build(digits[1] ?? 0),
      others: build(digits[2] ?? 0),
      setuid: (special & 4) !== 0,
      setgid: (special & 2) !== 0,
      sticky: (special & 1) !== 0,
    },
  };
}

export function fromSymbolic(input: string): PermissionsResult {
  let value = input.trim();
  if (!value) return { ok: false, error: 'Enter a symbolic mode such as rwxr-xr-x.' };
  if (value.length === 10) value = value.slice(1);
  if (value.length !== 9) {
    return { ok: false, error: 'A symbolic mode has nine characters, such as rwxr-xr-x.' };
  }
  if (!/^[r-][w-][xsS-][r-][w-][xsS-][r-][w-][xtT-]$/.test(value)) {
    return { ok: false, error: 'Use r, w, x, s, t and - only, in the order read, write, execute.' };
  }
  const triple = (offset: number) => {
    const read = value[offset] === 'r';
    const write = value[offset + 1] === 'w';
    const execChar = value[offset + 2] ?? '-';
    return { read, write, execute: execChar === 'x' || execChar === 's' || execChar === 't' };
  };
  return {
    ok: true,
    value: {
      owner: triple(0),
      group: triple(3),
      others: triple(6),
      setuid: value[2] === 's' || value[2] === 'S',
      setgid: value[5] === 's' || value[5] === 'S',
      sticky: value[8] === 't' || value[8] === 'T',
    },
  };
}

export function describePermissions(bits: PermissionBits): string[] {
  const notes: string[] = [];
  const list: string[] = [];
  if (bits.owner.read) list.push('owner can read');
  if (bits.owner.write) list.push('owner can write');
  if (bits.owner.execute) list.push('owner can execute');
  if (list.length) notes.push(list.join(', '));

  const group: string[] = [];
  if (bits.group.read) group.push('read');
  if (bits.group.write) group.push('write');
  if (bits.group.execute) group.push('execute');
  notes.push(group.length ? `group can ${group.join(', ')}` : 'group has no access');

  const others: string[] = [];
  if (bits.others.read) others.push('read');
  if (bits.others.write) others.push('write');
  if (bits.others.execute) others.push('execute');
  notes.push(others.length ? `others can ${others.join(', ')}` : 'others have no access');

  if (bits.setuid) notes.push("setuid is set: the file runs with the owner's user id");
  if (bits.setgid)
    notes.push(
      "setgid is set: the file runs with the group's id, or new files inherit the directory group",
    );
  if (bits.sticky)
    notes.push('sticky bit is set: only the file owner can delete it in a shared directory');
  return notes;
}

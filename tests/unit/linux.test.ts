import { describe, expect, it } from 'vitest';
import { buildCron, cronExamples, describeCron, validateCron } from '../../src/lib/cron';
import {
  describePermissions,
  fromOctal,
  fromSymbolic,
  toOctal,
  toSymbolic,
} from '../../src/lib/permissions';
import {
  checkDomain,
  defaultNginxOptions,
  generateNginxConfig,
  nginxWarnings,
} from '../../src/lib/nginx';

describe('cron', () => {
  it('accepts standard five-field expressions', () => {
    expect(validateCron('*/5 * * * *').valid).toBe(true);
    expect(validateCron('0 9-17 * * 1-5').valid).toBe(true);
    expect(validateCron('30 2 1,15 * *').valid).toBe(true);
  });

  it('rejects wrong field counts', () => {
    const result = validateCron('0 0 * *');
    expect(result.valid).toBe(false);
    if (!result.valid) expect(result.error).toMatch(/five fields/i);
  });

  it('rejects out-of-range values', () => {
    const result = validateCron('60 * * * *');
    expect(result.valid).toBe(false);
    if (!result.valid) expect(result.error).toMatch(/outside 0-59/);
  });

  it('explains macros and seconds fields as extensions', () => {
    const macro = validateCron('@daily');
    expect(macro.valid).toBe(false);
    if (!macro.valid) expect(macro.error).toMatch(/extension/i);
    const seconds = validateCron('0 0 12 * * *');
    expect(seconds.valid).toBe(false);
    if (!seconds.valid) expect(seconds.error).toMatch(/six-field/i);
  });

  it('describes common schedules in plain English', () => {
    expect(describeCron('*/5 * * * *')).toMatch(/Every 5 minutes/);
    expect(describeCron('0 3 * * *')).toMatch(/At 03:00/);
    expect(describeCron('30 2 * * 1')).toMatch(/Monday/);
    expect(describeCron('0 0 1 * *')).toMatch(/day 1/);
  });

  it('builds an expression from fields', () => {
    expect(buildCron(['0', '3', '*', '*', '*'])).toBe('0 3 * * *');
    expect(buildCron(['', '', '', '', ''])).toBe('* * * * *');
  });

  it('ships examples that are all valid', () => {
    for (const example of cronExamples) {
      expect(validateCron(example.expression).valid).toBe(true);
    }
  });
});

describe('permissions', () => {
  it('converts octal to symbolic', () => {
    const result = fromOctal('755');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(toSymbolic(result.value)).toBe('rwxr-xr-x');
      expect(toOctal(result.value)).toBe('755');
    }
  });

  it('converts 644 correctly', () => {
    const result = fromOctal('644');
    if (!result.ok) throw new Error('expected valid octal');
    expect(toSymbolic(result.value)).toBe('rw-r--r--');
  });

  it('handles special bits', () => {
    const result = fromOctal('4755');
    if (!result.ok) throw new Error('expected valid octal');
    expect(result.value.setuid).toBe(true);
    expect(toSymbolic(result.value)).toBe('rwsr-xr-x');
  });

  it('parses symbolic modes, with or without a leading type character', () => {
    expect(
      fromSymbolic('rwxr-xr-x').ok &&
        toOctal((fromSymbolic('rwxr-xr-x') as { ok: true; value: never }).value),
    ).toBe('755');
    const withType = fromSymbolic('-rw-r--r--');
    expect(withType.ok).toBe(true);
    if (withType.ok) expect(toOctal(withType.value)).toBe('644');
  });

  it('rejects invalid modes', () => {
    expect(fromOctal('999').ok).toBe(false);
    expect(fromOctal('abc').ok).toBe(false);
    expect(fromSymbolic('rwx').ok).toBe(false);
    expect(fromSymbolic('rwxrwxrwz').ok).toBe(false);
  });

  it('describes what the mode allows', () => {
    const result = fromOctal('600');
    if (!result.ok) throw new Error('expected valid octal');
    const notes = describePermissions(result.value);
    expect(notes.join(' ')).toMatch(/owner can read/);
    expect(notes.join(' ')).toMatch(/others have no access/);
  });
});

describe('nginx', () => {
  it('generates a static server block with the domain and root', () => {
    const config = generateNginxConfig({ ...defaultNginxOptions, scenario: 'static' });
    expect(config).toContain('server_name example.com');
    expect(config).toContain('root /var/www/example.com');
    expect(config).toContain('try_files $uri $uri/ =404');
  });

  it('generates a reverse proxy block', () => {
    const config = generateNginxConfig({
      ...defaultNginxOptions,
      scenario: 'proxy',
      upstream: '127.0.0.1',
      upstreamPort: '3000',
    });
    expect(config).toContain('proxy_pass http://127.0.0.1:3000');
    expect(config).toContain('X-Forwarded-For');
  });

  it('adds TLS and a redirect for the https scenario', () => {
    const config = generateNginxConfig({ ...defaultNginxOptions, scenario: 'https' });
    expect(config).toContain('listen 443 ssl');
    expect(config).toContain('return 301 https://example.com');
    expect(config).toContain('ssl_certificate');
  });

  it('normalises a pasted URL into a hostname', () => {
    const config = generateNginxConfig({
      ...defaultNginxOptions,
      domain: 'https://Example.com/path',
    });
    expect(config).toContain('server_name example.com');
  });

  it('never redirects to https from an HTTP-only scenario', () => {
    const config = generateNginxConfig({ ...defaultNginxOptions, scenario: 'static' });
    expect(config).not.toContain('https://');
    expect(config).toContain('return 301 http://example.com$request_uri');
    expect(config).not.toContain('listen 443');
  });

  it('lists www in the redirect block only, never twice in one server_name', () => {
    const config = generateNginxConfig({ ...defaultNginxOptions, scenario: 'static' });
    const serverNames = config
      .split('\n')
      .filter((line) => line.trim().startsWith('server_name'))
      .map((line) => line.trim());
    expect(serverNames).toEqual(['server_name www.example.com;', 'server_name example.com;']);
    for (const line of serverNames) {
      expect(line.split('www.').length - 1).toBeLessThanOrEqual(1);
    }
  });

  it('keeps the 443 block on the bare domain and redirects both names to it', () => {
    const config = generateNginxConfig({ ...defaultNginxOptions, scenario: 'https' });
    const serverNames = config
      .split('\n')
      .filter((line) => line.trim().startsWith('server_name'))
      .map((line) => line.trim());
    expect(serverNames).toEqual([
      'server_name example.com www.example.com;',
      'server_name example.com;',
    ]);
  });

  it('serves both names when the www redirect is off', () => {
    const config = generateNginxConfig({
      ...defaultNginxOptions,
      scenario: 'static',
      redirectWww: false,
    });
    expect(config).toContain('server_name example.com www.example.com;');
    expect(config).not.toContain('return 301');
  });

  it('warns about the assumptions it cannot check', () => {
    expect(nginxWarnings({ ...defaultNginxOptions, scenario: 'https' }).join(' ')).toMatch(
      /certificate/i,
    );
    expect(nginxWarnings({ ...defaultNginxOptions, scenario: 'proxy' }).join(' ')).toMatch(
      /upstream/i,
    );
  });
  describe('nginx domain check', () => {
    it('accepts a real domain without a warning', () => {
      const check = checkDomain('example.org');
      expect(check.ok).toBe(true);
      expect(check.warning).toBeUndefined();
    });

    it('cleans a pasted URL before judging it', () => {
      expect(checkDomain('https://Example.org/path').domain).toBe('example.org');
    });

    it('flags a reserved TLD instead of staying silent', () => {
      const check = checkDomain('audit.example');
      expect(check.ok).toBe(true);
      expect(check.warning).toMatch(/reserved/i);
      expect(nginxWarnings({ ...defaultNginxOptions, domain: 'audit.example' }).join(' ')).toMatch(
        /reserved/i,
      );
    });

    it('rejects names that cannot work', () => {
      for (const value of [
        '',
        '   ',
        'two words.com',
        'localhost',
        '192.168.1.10',
        '*.example.com',
        '-bad.com',
        'example.c',
      ]) {
        expect(checkDomain(value).ok, value).toBe(false);
      }
    });

    it('explains why a name is rejected', () => {
      expect(checkDomain('two words.com').message).toMatch(/space/i);
      expect(checkDomain('192.168.1.10').message).toMatch(/IP address/i);
      expect(checkDomain('localhost').message).toBeTruthy();
    });
  });
});

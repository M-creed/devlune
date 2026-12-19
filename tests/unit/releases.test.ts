import { describe, expect, it } from 'vitest';
import { latestRelease, releases, sectionLabels } from '../../src/data/releases';

describe('releases', () => {
  it('has at least one release', () => {
    expect(releases.length).toBeGreaterThan(0);
  });

  it('gives every release a semver version and an ISO date', () => {
    for (const release of releases) {
      expect(release.version).toMatch(/^\d+\.\d+\.\d+$/);
      expect(release.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(release.summary.length).toBeGreaterThan(20);
    }
  });

  it('gives every release at least one section with items', () => {
    for (const release of releases) {
      expect(release.sections.length).toBeGreaterThan(0);
      for (const section of release.sections) {
        expect(section.items.length).toBeGreaterThan(0);
        expect(sectionLabels[section.type]).toBeTruthy();
      }
    }
  });

  it('exposes the newest release first', () => {
    const versions = releases.map((release) => release.version);
    const sorted = [...versions].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    expect(versions).toEqual(sorted.reverse());
    expect(latestRelease?.version).toBe(versions[0]);
  });

  it('lists known limitations for 0.1.0 so the page stays honest', () => {
    const first = releases.find((release) => release.version === '0.1.0');
    expect(first?.sections.some((section) => section.type === 'known')).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import {
  generateTIUBlueprint,
  generateTKPBlueprint,
  generateTWKBlueprint,
} from '../blueprint';

const sumCounts = (items: { count: number }[]) =>
  items.reduce((total, item) => total + item.count, 0);

describe('exam blueprints', () => {
  it('generates standard SKD question counts (30 TWK, 35 TIU, 45 TKP)', () => {
    const twk = generateTWKBlueprint();
    const tiu = generateTIUBlueprint();
    const tkp = generateTKPBlueprint();

    expect(sumCounts(twk)).toBe(30);
    expect(sumCounts(tiu)).toBe(35);
    expect(sumCounts(tkp)).toBe(45);
  });

  it('assigns consistent categories and non-empty instructions to every blueprint entry', () => {
    for (const entry of generateTWKBlueprint()) {
      expect(entry.category).toBe('TWK');
      expect(entry.count).toBeGreaterThan(0);
      expect(entry.instructions.trim().length).toBeGreaterThan(0);
    }

    for (const entry of generateTIUBlueprint()) {
      expect(entry.category).toBe('TIU');
      expect(entry.count).toBeGreaterThan(0);
      expect(entry.instructions.trim().length).toBeGreaterThan(0);
    }

    for (const entry of generateTkpUniqueCheck()) {
      expect(entry.category).toBe('TKP');
      expect(entry.count).toBeGreaterThan(0);
      expect(entry.instructions.trim().length).toBeGreaterThan(0);
    }
  });
});

function generateTkpUniqueCheck() {
  const entries = generateTKPBlueprint();
  expect(new Set(entries.map((entry) => entry.subcategory)).size).toBe(entries.length);
  return entries;
}

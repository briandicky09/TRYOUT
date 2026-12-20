import { describe, expect, it } from 'vitest';
import { cn } from '../cn';

describe('cn', () => {
  it('joins truthy class names and skips falsy values', () => {
    expect(cn('btn', false, null, undefined, '', 'btn-primary')).toBe('btn btn-primary');
  });

  it('supports conditional object syntax from clsx', () => {
    expect(cn('base', { active: true, disabled: false })).toBe('base active');
  });

  it('resolves conflicting Tailwind utility classes in favor of the latest class', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
    expect(cn('text-red-500', 'text-emerald-700')).toBe('text-emerald-700');
  });
});

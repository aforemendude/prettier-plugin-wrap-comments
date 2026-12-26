import { describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => {
  const parsers = { babel: { marker: 'parser' } };
  const printers = { estree: { marker: 'printer' } };

  return {
    createParsers: vi.fn(() => parsers),
    createPrinters: vi.fn(() => printers),
    parsers,
    printers,
  };
});

vi.mock('../../src/plugin/create-parsers.js', () => ({
  createParsers: mocks.createParsers,
}));

vi.mock('../../src/plugin/create-printers.js', () => ({
  createPrinters: mocks.createPrinters,
}));

import plugin, { name, parsers, printers } from '../../src/index.js';

const moduleInitializationCalls = {
  createParsers: mocks.createParsers.mock.calls.length,
  createPrinters: mocks.createPrinters.mock.calls.length,
};

describe('plugin entry point', () => {
  it('exports a stable name and the initialized parsers and printers as one plugin', () => {
    expect(moduleInitializationCalls).toStrictEqual({ createParsers: 1, createPrinters: 1 });
    expect(name).toBe('@aforemendude/prettier-plugin-wrap-comments');
    expect(parsers).toBe(mocks.parsers);
    expect(printers).toBe(mocks.printers);
    expect(plugin).toStrictEqual({ name, parsers: mocks.parsers, printers: mocks.printers });
  });
});

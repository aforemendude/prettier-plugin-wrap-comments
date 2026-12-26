import { format, type Options } from 'prettier';
import { describe, test } from 'vitest';

import plugin from '../../src/index.js';
import { generateBenchmarkFiles } from './generate-files.js';

const benchmarkFiles = generateBenchmarkFiles();
const benchmarkRunOptions = {
  iterations: 10,
  time: 500,
  warmupIterations: 2,
  warmupTime: 100,
};

for (const { name, parser, source } of benchmarkFiles) {
  describe(`${name} (${source.length} characters)`, () => {
    const prettierOptions: Options = { parser, printWidth: 100 };
    const pluginOptions: Options = { ...prettierOptions, plugins: [plugin] };

    test('formats with and without the plugin', async ({ bench }) => {
      await bench.compare(
        bench('plain Prettier', async () => {
          await format(source, prettierOptions);
        }),
        bench('Prettier with plugin', async () => {
          await format(source, pluginOptions);
        }),
        benchmarkRunOptions,
      );
    });
  });
}

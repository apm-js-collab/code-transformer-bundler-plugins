import type { ModuleType } from '@apm-js-collab/code-transformer';
import { extname } from 'path';
import { initSync as lexerInitSync, parse as lexerParse } from 'es-module-lexer';

export function detectModuleType(id: string, code: string): ModuleType {
    const ext = extname(id);
    if (ext === '.mjs' || ext === '.ts' || ext === '.tsx') return 'esm';
    if (ext === '.cjs') return 'cjs';
    if (ext === '.js') {
      try {
        lexerInitSync();
        const [imports, exports] = lexerParse(code);
        return imports.length > 0 || exports.length > 0 ? 'esm' : 'cjs';
      } catch (_) {
        // ignore
      }
    }
    return 'unknown';
}

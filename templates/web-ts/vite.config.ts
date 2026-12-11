import { defineConfig, type Plugin } from 'vite';
import { fileURLToPath, URL } from 'node:url';

function zkbrainCjsToEsmPlugin(): Plugin {
  return {
    name: 'zkbrain-cjs-to-esm',
    transform(code, id) {
      if (id.replace(/\\/g, '/').endsWith('/libs/zkbrain-web-sdk.obf.js')) {
        return {
          code: `
const _zkbExports = (() => {
  const module = { exports: {} };
  const exports = module.exports;
  ${code}
  return module.exports;
})();
export const ZKBrainWebManager = _zkbExports.ZKBrainWebManager;
export const ZKBrainWebRecordManager = _zkbExports.ZKBrainWebRecordManager;
export const zkBrainWeb = _zkbExports.zkBrainWeb;
export const isWebBluetoothSupported = _zkbExports.isWebBluetoothSupported;
export const formatWebBleError = _zkbExports.formatWebBleError;
export const logger = _zkbExports.logger;
export default _zkbExports;
`,
          map: null,
        };
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [zkbrainCjsToEsmPlugin()],
  resolve: {
    alias: {
      '@zkteco/zkbrain-web-sdk': fileURLToPath(new URL('./libs/zkbrain-web-sdk.obf.js', import.meta.url)),
    },
  },
});

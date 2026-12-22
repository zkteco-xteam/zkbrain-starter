module.exports = {
  dependency: {
    platforms: {
      android: {
        sourceDir: './android',
        packageImportPath: 'import com.zkteco.zkbrain.rn.ZKBrainRnPackage;',
        packageInstance: 'new ZKBrainRnPackage()',
      },
      ios: {},
    },
  },
};

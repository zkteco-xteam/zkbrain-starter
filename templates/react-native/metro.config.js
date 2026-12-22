const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const sdkPath = path.resolve(__dirname, 'packages/react-native-zkbrain-sdk');

const config = {
  watchFolders: [sdkPath],
  resolver: {
    nodeModulesPaths: [path.resolve(__dirname, 'node_modules')],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);

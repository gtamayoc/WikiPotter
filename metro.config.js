const {getDefaultConfig, mergeConfig} = require('react-native/metro-config');

const config = {
  resolver: {
    assetExts: [...getDefaultConfig().resolver.assetExts.filter(ext => ext !== 'svg'), 'svg'],
    sourceExts: ['js', 'jsx', 'ts', 'tsx', 'cjs', 'mjs'],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);

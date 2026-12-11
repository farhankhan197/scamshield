const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const existingBlockList = config.resolver.blockList;

// Keep the review page and render-only SDK out of the app's module graph.
config.resolver.blockList = [
  ...(Array.isArray(existingBlockList) ? existingBlockList : existingBlockList ? [existingBlockList] : []),
  /[\\/]docs[\\/]audition(?:[\\/]|$)/,
  /[\\/]node_modules[\\/]sarvamai(?:[\\/]|$)/,
];

module.exports = config;

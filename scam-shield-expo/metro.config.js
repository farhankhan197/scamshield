const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const existingBlockList = config.resolver.blockList;

// Keep the audition and render tooling out of the app's module graph.
config.resolver.blockList = [
  ...(Array.isArray(existingBlockList) ? existingBlockList : existingBlockList ? [existingBlockList] : []),
  /[\\/]docs[\\/]audition(?:[\\/]|$)/,
  /[\\/]assets[\\/]audio[\\/][^\\/]+[\\/](?:script|manifest)\.json$/,
  /[\\/]node_modules[\\/]sarvamai(?:[\\/]|$)/,
];

module.exports = config;

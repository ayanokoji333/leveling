const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const { transformer, resolver } = config;

config.resolver.sourceExts.push('mjs');

module.exports = config;

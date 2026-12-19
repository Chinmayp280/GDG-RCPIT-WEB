'use strict';

// Set env before loading react-scripts/config/webpack.config (required by env.js)
process.env.BABEL_ENV = 'development';
process.env.NODE_ENV = 'development';

// Work around a Windows memfs + webpack 5.114+ false-positive warning:
// memfs.realpath() drops the drive letter (e.g. C:\... -> /Users/...), causing
// webpack's output.allowOutside check to report in-memory dev assets as
// written outside output.path.
const configPath = require.resolve('react-scripts/config/webpack.config');
const originalConfigFactory = require(configPath);

require.cache[configPath].exports = (webpackEnv) => {
  const config = originalConfigFactory(webpackEnv);
  if (webpackEnv === 'development' && config.output) {
    config.output.allowOutside = true;
  }
  return config;
};

require('react-scripts/scripts/start');

"use strict";

const { DIST_TAGS }  = require("../constants");

function getManifestKey(context) {
  const { versionNumber } = context,
        manifestKey = `${versionNumber}.json`;

  return manifestKey;
}

function getTarballKey(context) {
  const { packageName, versionNumber } = context,
        tarballKey = `-/${packageName}-${versionNumber}.tgz`;

  return tarballKey;
}

function getDistTagsKey(context) {
  const distTagsKey = `${DIST_TAGS}.json`;

  return distTagsKey;
}

module.exports = {
  getManifestKey,
  getTarballKey,
  getDistTagsKey
};

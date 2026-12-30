"use strict";

const { DIST_TAGS}  = require("../constants");

function getManifestKey(context) {
  const { packageName, versionNumber } = context,
        manifestKey = `${packageName}/${versionNumber}.json`;

  return manifestKey;
}

function getTarballKey(context) {
  const { name, packageName, versionNumber } = context,
        tarballKey = `${packageName}/-/${name}-${versionNumber}.tgz`;

  return tarballKey;
}

function getDistTagsKey(context) {
  const { packageName } = context,
        distTagsKey = `${packageName}/${DIST_TAGS}.json`;

  return distTagsKey;
}

module.exports = {
  getManifestKey,
  getTarballKey,
  getDistTagsKey
};

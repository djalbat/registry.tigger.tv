"use strict";

const { contentTypes } = require("necessary");

const { README } = require("../constants"),
      { getPrefix } = require("../utilities/prefix"),
      { invalidate } = require("../cache/packument"),
      { writeObject } = require("../utilities/s3"),
      { getManifestKey } = require("../utilities/key");

const { APPLICATION_JSON_CONTENT_TYPE } = contentTypes;

function writeManifestOperation(next, done, context) {
  const { manifest } = context,
        json = manifest;  ///

  delete json[README];

  const jsonString = JSON.stringify(json),
        manifestKey = getManifestKey(context),
        prefix = getPrefix(context),
        key = manifestKey,  ///
        value = jsonString, ///
        contentType = APPLICATION_JSON_CONTENT_TYPE; ///

  writeObject(prefix, key, value, contentType, (success) => {
    if (success) {
      const { packageName } = context;

      invalidate(packageName);

      next();

      return;
    }

    done();
  });
}

module.exports = writeManifestOperation;

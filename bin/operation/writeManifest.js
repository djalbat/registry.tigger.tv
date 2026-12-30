"use strict";

const { contentTypes } = require("necessary");

const { writeObject } = require("../utilities/s3"),
      { getManifestKey } = require("../utilities/key");

const { APPLICATION_JSON_CONTENT_TYPE } = contentTypes;

function writeManifestOperation(next, done, context) {
  const { manifest } = context,
        json = manifest,  ///
        jsonString = JSON.stringify(json),
        manifestKey = getManifestKey(context),
        key = manifestKey,  ///
        value = jsonString, ///
        contentType = APPLICATION_JSON_CONTENT_TYPE; ///

  writeObject(key, value, contentType, (success) => {
    if (success) {
      next();

      return;
    }

    done();
  });
}

module.exports = writeManifestOperation;

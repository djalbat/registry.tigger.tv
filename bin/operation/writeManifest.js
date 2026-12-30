"use strict";

const { contentTypes } = require("necessary");

const { writeObject } = require("../utilities/s3");

const { APPLICATION_JSON_CONTENT_TYPE } = contentTypes;

function writeManifestOperation(next, done, context) {
  const { manifest, packageName, versionNumber } = context,
        json = manifest,  ///
        jsonString = JSON.stringify(json),
        key = `${packageName}/${versionNumber}.json`,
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

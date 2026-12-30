"use strict";

const { contentTypes } = require("necessary");

const { BASE64 } = require("necessary"),
      { writeObject } = require("../utilities/s3"),
      { getTarballKey } = require("../utilities/key");

const { APPLICATION_OCTET_STREAM_CONTENT_TYPE } = contentTypes;

function writeTarballOperation(next, done, context) {
  const { attachment } = context,
        tarballKey = getTarballKey(context),
        key = tarballKey, ///
        value = Buffer.from(attachment, BASE64),
        contentType = APPLICATION_OCTET_STREAM_CONTENT_TYPE; ///

  writeObject(key, value, contentType, (success) => {
    if (success) {
      next();

      return;
    }

    done();
  });
}

module.exports = writeTarballOperation;

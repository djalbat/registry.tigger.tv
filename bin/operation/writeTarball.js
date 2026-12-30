"use strict";

const { contentTypes } = require("necessary");

const { BASE64 } = require("necessary"),
      { getPrefix } = require("../utilities/prefix"),
      { writeObject } = require("../utilities/s3"),
      { getTarballKey } = require("../utilities/key");

const { APPLICATION_OCTET_STREAM_CONTENT_TYPE } = contentTypes;

function writeTarballOperation(next, done, context) {
  const { attachment } = context,
        tarballKey = getTarballKey(context),
        prefix = getPrefix(context),
        key = tarballKey, ///
        value = Buffer.from(attachment, BASE64),
        contentType = APPLICATION_OCTET_STREAM_CONTENT_TYPE; ///

  writeObject(prefix, key, value, contentType, (success) => {
    if (success) {
      next();

      return;
    }

    done();
  });
}

module.exports = writeTarballOperation;

"use strict";

const { forbidden } = require("../utilities/status"),
      { getPrefix } = require("../utilities/prefix"),
      { readObject } = require("../utilities/s3"),
      { getManifestKey } = require("../utilities/key");

function checkManifestOperation(next, done, context) {
  const manifestKey = getManifestKey(context),
        prefix = getPrefix(context),
        key = manifestKey;  ///

  readObject(prefix, key, (value) => {
    if (value !== null) {
      forbidden(context);

      done();

      return;
    }

    next();
  });
}

module.exports = checkManifestOperation;

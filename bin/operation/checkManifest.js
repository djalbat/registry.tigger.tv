"use strict";

const { forbidden } = require("../utilities/status"),
      { readObject } = require("../utilities/s3"),
      { getManifestKey } = require("../utilities/key");

function checkManifestOperation(next, done, context) {
  const manifestKey = getManifestKey(context),
        key = manifestKey;  ///

  readObject(key, (value) => {
    if (value !== null) {
      forbidden(context);

      done();

      return;
    }

    next();
  });
}

module.exports = checkManifestOperation;

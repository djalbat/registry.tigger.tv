"use strict";

const httpResponse = require("../httpResponse");

const { getPrefix } = require("../utilities/prefix"),
      { listObjects } = require("../utilities/s3"),
      { getPackument } = require("../utilities/packument"),
      { CHECK_MAXIMUM_KEYS } = require("../constants");

function packumentOperation(next, done, context) {
  const prefix = getPrefix(context),
        maximumKeys = CHECK_MAXIMUM_KEYS;

  listObjects(prefix, maximumKeys, (objects) => {
    const objectsLength = objects.length;

    if (objectsLength === 0) {
      next();

      return;
    }

    getPackument(context, (packument) => {
      if (packument !== null) {
        const { response } = context,
              json = packument; ///

        httpResponse.json(response, json);

        const statusCode = null;

        Object.assign(context, {
          statusCode
        });
      }

      done();
    });
  });
}

module.exports = packumentOperation;

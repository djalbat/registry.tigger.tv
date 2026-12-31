"use strict";

const httpResponse = require("../httpResponse");

const { getPrefix } = require("../utilities/prefix"),
      { listObjects } = require("../utilities/s3"),
      { getPackument } = require("../utilities/packument"),
      { store, retrieve } = require("../cache/packument"),
      { CHECK_MAXIMUM_KEYS } = require("../constants");

function packumentOperation(next, done, context) {
  const { packageName } = context,
        packument = retrieve(packageName);

  if (packument !== null) {
    sendPackument(packument, context);

    done();

    return;
  }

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
        const { packageName } = context;

        store(packageName, packument);

        sendPackument(packument, context);
      }

      done();
    });
  });
}

module.exports = packumentOperation;

function sendPackument(packument, context) {
  const { response } = context,
        json = packument; ///

  httpResponse.json(response, json);

  const statusCode = null;

  Object.assign(context, {
    statusCode
  });
}

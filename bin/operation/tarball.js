"use strict";

const { EMPTY_STRING } = require("../constants"),
      { hasObject, streamObject } = require("../utilities/s3");

function tarballOperation(next, done, context) {
  const { request } = context,
        { pathname } = request,
        prefix = EMPTY_STRING,
        key = pathname; ///

  hasObject(prefix, key, (success) => {
    if (success === null) {
      done();

      return;
    }

    if (!success) {
      next();

      return;
    }

    const { response } = context;

    streamObject(prefix, key, response);

    const statusCode = null;

    Object.assign(context, {
      statusCode
    });

    done();
  });
}

module.exports = tarballOperation;

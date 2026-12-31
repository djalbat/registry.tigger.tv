"use strict";

const { EMPTY_STRING } = require("../constants"),
      { hasObject, streamObject } = require("../utilities/s3");

function tarballOperation(next, done, context) {
  const { request } = context,
        { pathname } = request,
        prefix = EMPTY_STRING,
        start = 1,
        key = pathname.slice(start);

  hasObject(prefix, key, (success) => {
    if (success === null) {
      done();

      return;
    }

    if (success) {
      const { response } = context;

      streamObject(prefix, key, response);

      const statusCode = null;

      Object.assign(context, {
        statusCode
      });

      done();

      return;
    }

    next();
  });
}

module.exports = tarballOperation;

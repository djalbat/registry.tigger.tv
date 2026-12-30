"use strict";

const httpResponse = require("../httpResponse");

const { REMOTE_NPM_REGISTRY_HOST } = require("../constants")

function redirectOperation(next, done, context) {
  const { request, response } = context,
        { pathname } = request,
        location = `${REMOTE_NPM_REGISTRY_HOST}${pathname}`;

  httpResponse.redirect(response, location);

  const statusCode = null;

  Object.assign(context, {
    statusCode
  });

  done();
}

module.exports = redirectOperation;

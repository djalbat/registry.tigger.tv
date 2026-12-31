"use strict";

const { authorise } = require("../utilities/xomi"),
      { unauthorized } = require("../utilities/status"),
      { store, retrieve } = require("../cache/access"),
      { accessTokenFromRequest } = require("../utilities/request");

function unauthorizedOperation(next, done, context) {
  const { request } = context,
        accessToken = accessTokenFromRequest(request);

  if (accessToken === null) {
    unauthorized(context);

    done();

    return;
  }

  const username = retrieve(accessToken);

  if (username !== null) {
    Object.assign(context, {
      username
    });

    next();

    return;
  }

  authorise(accessToken, (error, message, username, emailAddress, identityToken) => {
    if (username === null) {
      unauthorized(context);

      done();

      return;
    }

    store(accessToken, username);

    Object.assign(context, {
      username
    });

    next();
  });
}

module.exports = unauthorizedOperation;

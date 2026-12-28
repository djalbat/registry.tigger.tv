"use strict";

const { arrayUtilities } = require("necessary");

const { BEARER, SINGLE_SPACE } = require("../constants");

const { first, second } = arrayUtilities;

function accessTokenFromRequest(request) {
  let accessToken = null;

  const { headers } = request,
        { authorization = null } = headers;

  if (authorization !== undefined) {
    const parts = authorization.split(SINGLE_SPACE),
          firstPart = first(parts);

    if (firstPart === BEARER) {
      const secondPart = second(parts);

      accessToken = secondPart; ///
    }
  }

  return accessToken;}

module.exports = {
  accessTokenFromRequest
};

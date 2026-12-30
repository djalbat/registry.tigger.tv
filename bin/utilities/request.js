"use strict";

const { arrayUtilities } = require("necessary");

const { BEARER, SINGLE_SPACE } = require("../constants");

const { first, second } = arrayUtilities;

function nameFromRequest(request) {
  const { params } = request,
    { package: name } = params;

  return name;
}

function scopeFromRequest(request) {
  const { params } = request,
        { scope = null } = params;

  return scope;
}

function packageNameFromRequest(request) {
  const { params } = request,
        { package: name, scope = null } = params,
        packageName = (scope !== null) ?
                        `@${scope}/${name}` :
                          name; ///

  return packageName;
}

function tarballNameFromRequest(request) {
  const { params } = request,
        { tarball: tarballName } = params;

  return tarballName;
}

function accessTokenFromRequest(request) {
  let accessToken = null;

  const { headers } = request,
        { authorization = null } = headers;

  if (authorization !== null) {
    const parts = authorization.split(SINGLE_SPACE),
          firstPart = first(parts);

    if (firstPart === BEARER) {
      const secondPart = second(parts);

      accessToken = secondPart; ///
    }
  }

  return accessToken;
}

module.exports = {
  nameFromRequest,
  scopeFromRequest,
  packageNameFromRequest,
  tarballNameFromRequest,
  accessTokenFromRequest
};

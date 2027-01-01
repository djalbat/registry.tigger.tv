"use strict";

const { arrayUtilities } = require("necessary");

const { AT_SIGN, FORWARD_SLASH } = require("../constants");

const { first, second } = arrayUtilities;

function readParametersOperation(next, done, context) {
  const { request } = context,
        { params } = request,
        { package: encodedPackageName } = params,
        packageName = decodeURIComponent(encodedPackageName);

  let name,
      scope = null;

  const packageNameStartsWithAtSign = packageName.startsWith(AT_SIGN);

  if (packageNameStartsWithAtSign) {
    const parts = packageName.split(FORWARD_SLASH),
          firstPart = first(parts),
          secondPart = second(parts),
          scopeWithAtSign = firstPart, ///
          start = 1;

    scope = scopeWithAtSign.slice(start);

    name = secondPart;  ///
  } else {
    name = packageName; ///

    scope = null;
  }

    Object.assign(context, {
      name,
      scope,
      packageName
    });

  next();
}

module.exports = readParametersOperation;

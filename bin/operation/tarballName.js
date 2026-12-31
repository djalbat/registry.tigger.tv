"use strict";

function tarballNameOperation(next, done, context) {
  const { request } = context,
        { params } = request,
        { tarball: tarballName } = params;

  Object.assign(context, {
    tarballName
  });

  next();
}

module.exports = tarballNameOperation;

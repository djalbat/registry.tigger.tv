"use strict";

function readParametersOperation(next, done, context) {
  const { request } = context,
        { params } = request,
        { package: name, scope = null } = params,
        packageName = (scope !== null) ?
                        `@${scope}/${name}` :
                          name; ///

  Object.assign(context, {
    name,
    scope,
    packageName
  });

  next();
}

module.exports = readParametersOperation;

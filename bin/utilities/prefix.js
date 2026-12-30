"use strict";

function getPrefix(context) {
  const { packageName } = context,
        prefix = `${packageName}/`;

  return prefix;
}

module.exports = {
  getPrefix
};

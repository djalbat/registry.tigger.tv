"use strict";

const { getVersionNumber, getAttachment, getManifest, getDistTags } = require("../utilities/publish");

function readJSONBodyOperation(next, done, context) {
  const { request } = context,
        { json } = request,
        versionNumber = getVersionNumber(json),
        attachment = getAttachment(json, versionNumber),
        manifest = getManifest(json, versionNumber),
        distTags = getDistTags(json);

  Object.assign(context, {
    versionNumber,
    attachment,
    manifest,
    distTags
  });

  next();
}

module.exports = readJSONBodyOperation;

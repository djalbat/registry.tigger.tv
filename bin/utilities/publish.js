"use strict";

const { arrayUtilities } = require("necessary");

const { DIST_TAGS } = require("../constants");

const { first } = arrayUtilities;

function getVersionNumber(json) {
  const { versions } = json,
        versionMap = versions,  ///
        versionNumbers = Object.keys(versionMap), ///
        firstVersionKey = first(versionNumbers),
        versionNumber = firstVersionKey;  ///

  return versionNumber;
}

function getAttachment(json, versionNumber) {
  const { name, _attachments } = json,
        attachmentMap = _attachments, ///
        attachmentKey = `${name}-${versionNumber}.tgz`;

  let attachment;

  attachment = attachmentMap[attachmentKey] || null;

  if (attachment === null) {
    const attachmentValues = Object.values(attachmentMap),
          firstAttachmentValue = first(attachmentValues);

    attachment = firstAttachmentValue;
  }

  return attachment;
}

function getManifest(json, versionNumber) {
  const { versions } = json,
        versionMap = versions,  ///
        manifest = versionMap[versionNumber];

  return manifest;
}

function getDistTags(json) {
  const distTags = json[DIST_TAGS];

  return distTags;
}

module.exports = {
  getVersionNumber,
  getAttachment,
  getManifest,
  getDistTags
};

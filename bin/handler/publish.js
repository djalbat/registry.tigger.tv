"use strict";

const { asynchronousUtilities } = require("necessary");

const okOperation = require("../operation/ok"),
      httpResponse = require("../httpResponse"),
      readJSONOperation = require("../operation/readJSON"),
      unauthorizedOperation = require("../operation/unauthorized"),
      writeTarballOperation = require("../operation/writeTarball"),
      mergeDistTagsOperation = require("../operation/mergeDistTags"),
      writeManifestOperation = require("../operation/writeManifest"),
      readParametersOperation = require("../operation/readParameters"),
      internalServerErrorOperation = require("../operation/internalServerError");

const { statusMessageFromStatusCode } = require("../utilities/status");

const { sequence } = asynchronousUtilities;

function publishHandler(request, response) {
  const operations = [
          internalServerErrorOperation,
          unauthorizedOperation,
          readParametersOperation,
          readJSONOperation,
          writeTarballOperation,
          mergeDistTagsOperation,
          writeManifestOperation,
          okOperation
        ],
        name = null,
        scope = null,
        packageName = null,
        versionNumber = null,
        attachment = null,
        manifest = null,
        distTags = null,
        context = {
          request,
          response,
          name,
          scope,
          packageName,
          versionNumber,
          attachment,
          manifest,
          distTags
        };

  sequence(operations, () => {
    const { statusCode } = context,
          statusMessage = statusMessageFromStatusCode(statusCode),
          text = statusMessage; ///

    httpResponse.plain(response, text, statusCode);
  }, context);
}

module.exports = publishHandler;

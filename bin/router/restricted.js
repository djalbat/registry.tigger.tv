"use strict";

const { Router } = require("subservience");

const publishHandler = require("../handler/publish"),
      tarballHandler = require("../handler/tarball"),
      packumentHandler = require("../handler/packument");

const { PACKAGE_PATH, TARBALL_PATH } = require("../paths");

const restrictedRouter = new Router();

restrictedRouter.get(PACKAGE_PATH, packumentHandler);

restrictedRouter.get(TARBALL_PATH, tarballHandler);

restrictedRouter.put(PACKAGE_PATH, publishHandler);

module.exports = restrictedRouter;

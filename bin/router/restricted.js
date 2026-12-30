"use strict";

const { Router } = require("subservience");

const tarballHandler = require("../handler/tarball"),
      packumentHandler = require("../handler/packument");

const { TARBALL_PATH, PACKUMENT_PATH, SCOPED_TARBALL_PATH, SCOPED_PACKUMENT_PATH } = require("../paths");

const restrictedRouter = new Router();

restrictedRouter.get([TARBALL_PATH, SCOPED_TARBALL_PATH], tarballHandler);

restrictedRouter.get([PACKUMENT_PATH, SCOPED_PACKUMENT_PATH], packumentHandler);

module.exports = restrictedRouter;

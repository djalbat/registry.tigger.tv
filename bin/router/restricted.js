"use strict";

const { Router } = require("subservience");

const packageHandler = require("../handler/package");

const { PACKAGE_PATH } = require("../paths");

const restrictedRouter = new Router();

restrictedRouter.get(PACKAGE_PATH, packageHandler);

module.exports = restrictedRouter;

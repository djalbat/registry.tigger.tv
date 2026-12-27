"use strict";

const { Router } = require("subservience");

const faviconHandler = require("../handler/favicon"),
      wildcardHandler = require("../handler/wildcard"),
      healthCheckHandler = require("../handler/healthCheck");

const { FAVICON_PATH, WILDCARD_PATH, HEALTH_CHECK_PATH } = require("../paths");

const unrestrictedRouter = new Router();

unrestrictedRouter.get(HEALTH_CHECK_PATH, healthCheckHandler);

unrestrictedRouter.get(FAVICON_PATH, faviconHandler);

unrestrictedRouter.get(WILDCARD_PATH, wildcardHandler);

module.exports = unrestrictedRouter;

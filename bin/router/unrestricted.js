"use strict";

const { Router } = require("subservience");

const faviconHandler = require("../handler/favicon"),
      healthCheckHandler = require("../handler/healthCheck");

const { FAVICON_PATH, HEALTH_CHECK_PATH } = require("../paths");

const unrestrictedRouter = new Router();

unrestrictedRouter.get(HEALTH_CHECK_PATH, healthCheckHandler);

unrestrictedRouter.get(FAVICON_PATH, faviconHandler);

module.exports = unrestrictedRouter;

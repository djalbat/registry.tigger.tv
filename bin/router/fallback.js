"use strict";

const { Router } = require("subservience");

const fallbackHandler = require("../handler/fallback");

const { FALLBACK_PATH } = require("../paths");

const fallbackRouter = new Router();

fallbackRouter.get(FALLBACK_PATH, fallbackHandler);

module.exports = fallbackRouter;

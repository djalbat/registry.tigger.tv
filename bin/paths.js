"use strict";

const FAVICON_PATH = "/*/favicon.ico",
      TARBALL_PATH = "/:package/-/:tarball",
      FALLBACK_PATH = "/*",
      PACKUMENT_PATH = "/:package",
      HEALTH_CHECK_PATH = "/health-check",
      SCOPED_TARBALL_PATH = "/:scope/:package/-/:tarball",
      SCOPED_PACKUMENT_PATH = "/:scope/:package";

module.exports = {
  FAVICON_PATH,
  TARBALL_PATH,
  FALLBACK_PATH,
  PACKUMENT_PATH,
  HEALTH_CHECK_PATH,
  SCOPED_TARBALL_PATH,
  SCOPED_PACKUMENT_PATH
};

"use strict";

const FAVICON_PATH = "/*/favicon.ico",
      PACKAGE_PATH = "/:package",
      TARBALL_PATH = "/:package/-/:tarball",
      FALLBACK_PATH = "/*",
      HEALTH_CHECK_PATH = "/health-check";

module.exports = {
  FAVICON_PATH,
  TARBALL_PATH,
  FALLBACK_PATH,
  PACKAGE_PATH,
  HEALTH_CHECK_PATH
};

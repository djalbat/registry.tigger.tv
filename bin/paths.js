"use strict";

const FAVICON_PATH = "/*/favicon.ico",
      PACKAGE_PATH = "/:package",
      TARBALL_PATH = "/:package/-/:tarball",
      FALLBACK_PATH = "/*",
      HEALTH_CHECK_PATH = "/health-check",
      SCOPED_PACKAGE_PATH = "/@:scope/:package",
      SCOPED_TARBALL_PATH = "/@:scope/:package/-/:tarball";

module.exports = {
  FAVICON_PATH,
  TARBALL_PATH,
  FALLBACK_PATH,
  PACKAGE_PATH,
  HEALTH_CHECK_PATH,
  SCOPED_TARBALL_PATH,
  SCOPED_PACKAGE_PATH
};

// craco.config.js
const path = require("path");

// react-scripts 5 still passes webpack-dev-server v4 options, but this project
// pins webpack-dev-server 5 (security fix). Translate the old options to v5.
function devServerV5(cfg) {
  const { https, onAfterSetupMiddleware, onBeforeSetupMiddleware, ...rest } = cfg;
  rest.server = typeof https === "object" ? { type: "https", options: https } : https ? "https" : "http";
  if (onBeforeSetupMiddleware || onAfterSetupMiddleware) {
    const original = rest.setupMiddlewares;
    rest.setupMiddlewares = (middlewares, devServer) => {
      if (onBeforeSetupMiddleware) onBeforeSetupMiddleware(devServer);
      const result = original ? original(middlewares, devServer) : middlewares;
      if (onAfterSetupMiddleware) onAfterSetupMiddleware(devServer);
      return result;
    };
  }
  const onListening = rest.onListening;
  rest.onListening = (devServer) => {
    // react-scripts calls devServer.close() on Ctrl+C; v5 renamed it to stop()
    devServer.close ??= (cb) => devServer.stopCallback(cb);
    if (onListening) onListening(devServer);
  };
  return rest;
}

module.exports = {
  eslint: {
    configure: {
      extends: ["plugin:react-hooks/recommended"],
      rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",
      },
    },
  },
  webpack: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  devServer: (cfg) => devServerV5(cfg),
};

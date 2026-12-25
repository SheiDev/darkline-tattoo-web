const { loadEnv, FALLO_POSTGRES } = require("../src/env");
const { ensureSchema } = require("../src/db");

loadEnv();

ensureSchema()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(FALLO_POSTGRES);
    console.error(err.message);
    process.exit(1);
  });

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const retention_1 = require("../utils/retention");
(async () => {
    const deleted = await (0, retention_1.deleteOldLogs)();
    // eslint-disable-next-line no-console
    console.log(`Logs antigos removidos: ${deleted}`);
    process.exit(0);
})();

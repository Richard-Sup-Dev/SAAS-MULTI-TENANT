"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get('/', (req, res) => res.json({ status: 'ok' }));
router.get('/liveness', (req, res) => res.status(200).json({ status: 'alive' }));
router.get('/readiness', async (req, res) => {
    var _a, _b, _c;
    try {
        const db = require('../repositories/companyRepository');
        (_c = await ((_b = (_a = db.default) === null || _a === void 0 ? void 0 : _a.countCompanies) === null || _b === void 0 ? void 0 : _b.call(_a))) !== null && _c !== void 0 ? _c : Promise.resolve();
        res.status(200).json({ status: 'ready' });
    }
    catch (e) {
        const errorMsg = (e instanceof Error) ? e.message : String(e);
        res.status(500).json({ status: 'not-ready', error: errorMsg });
    }
});
exports.default = router;

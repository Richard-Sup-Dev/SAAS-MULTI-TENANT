"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.csrfProtection = csrfProtection;
function csrfProtection(req, res, next) {
    var _a;
    const token = req.headers['x-csrf-token'] || ((_a = req.body) === null || _a === void 0 ? void 0 : _a._csrf);
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method))
        return next();
    if (!token || token !== process.env.CSRF_TOKEN) {
        return res.status(403).json({ error: 'CSRF token inválido' });
    }
    next();
}

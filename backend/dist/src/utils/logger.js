"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logRequest = logRequest;
function logRequest(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
        var _a;
        const duration = Date.now() - start;
        const log = {
            method: req.method,
            url: req.originalUrl,
            status: res.statusCode,
            duration,
            ip: req.ip,
            traceId: req.headers['x-trace-id'] || generateTraceId(),
            user: ((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId) || null,
            timestamp: new Date().toISOString(),
        };
        // eslint-disable-next-line no-console
        console.info('[INFO] Request:', JSON.stringify(log));
    });
    next();
}
function generateTraceId() {
    return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

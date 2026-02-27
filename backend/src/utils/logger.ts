import { Request, Response, NextFunction } from 'express';

export function logRequest(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    const log = {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration,
      ip: req.ip,
      traceId: req.headers['x-trace-id'] || generateTraceId(),
      user: req.user?.userId || null,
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

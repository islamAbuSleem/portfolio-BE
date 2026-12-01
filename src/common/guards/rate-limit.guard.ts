import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { Request } from 'express';

interface Bucket {
  count: number;
  resetAt: number;
}

/**
 * Simple in-memory, per-IP rate limiter. No external dependencies.
 * Applied per-route via @UseGuards(new RateLimitGuard(limit, windowMs)).
 */
@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly store = new Map<string, Bucket>();

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    // Prefer req.ip (resolved by Express according to trust proxy setting in
    // main.ts) so spoofed x-forwarded-for cannot bypass/abuse the limiter.
    const ip =
      req.ip ||
      (req.headers['x-forwarded-for'] as string | undefined)
        ?.split(',')[0]
        ?.trim() ||
      req.socket?.remoteAddress ||
      'unknown';
    const route = `${req.method}:${req.path}`;
    const key = `${ip}:${route}`;

    const now = Date.now();
    const bucket = this.store.get(key);

    if (!bucket || now > bucket.resetAt) {
      this.store.set(key, { count: 1, resetAt: now + this.windowMs });
      return true;
    }

    if (bucket.count >= this.limit) {
      throw new HttpException(
        'Too many requests, please try again later',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    bucket.count += 1;
    return true;
  }
}

import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * JwtAuthGuard - Guards routes that require JWT authentication
 *
 * Usage:
 * @UseGuards(JwtAuthGuard)
 * public async someProtectedRoute() { ... }
 *
 * Extracts user info from JWT token and attaches to request.user
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

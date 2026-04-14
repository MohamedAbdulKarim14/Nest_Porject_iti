import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '@modules/users/entities/user.entity';

/**
 * GetUser Decorator - Extracts the authenticated user from request
 *
 * Usage:
 * public async someRoute(@GetUser() user: User) {
 *   console.log(user.id, user.email, user.role);
 * }
 *
 * Returns the User object attached to request by JwtAuthGuard
 */
export const GetUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): User => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

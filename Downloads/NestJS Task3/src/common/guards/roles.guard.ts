import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@modules/users/entities/user.entity';
import { ROLES_KEY } from '@common/decorators/roles.decorator';

/**
 * RolesGuard - Guards routes by checking user roles
 *
 * Usage:
 * @UseGuards(RolesGuard)
 * @Roles(UserRole.ADMIN)
 * public async adminOnlyRoute() { ... }
 *
 * Should be used in conjunction with JwtAuthGuard
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Get required roles from @Roles decorator
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no roles required, allow access
    if (!requiredRoles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // Check if user has one of the required roles
    if (!user || !requiredRoles.includes(user.role)) {
      throw new ForbiddenException(
        `Access denied. Required roles: ${requiredRoles.join(', ')}. Your role: ${user?.role || 'none'}`,
      );
    }

    return true;
  }
}

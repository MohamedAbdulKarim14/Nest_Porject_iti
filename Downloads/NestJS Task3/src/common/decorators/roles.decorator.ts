import { SetMetadata } from '@nestjs/common';
import { UserRole } from '@modules/users/entities/user.entity';

/**
 * Roles Decorator - Sets required roles for a route
 * Must be used with RolesGuard to enforce
 *
 * Usage:
 * @UseGuards(RolesGuard)
 * @Roles(UserRole.ADMIN)
 * public async adminRoute() { ... }
 *
 * @Roles(UserRole.ADMIN, UserRole.MANAGER)
 * public async adminOrManagerRoute() { ... }
 */
export const ROLES_KEY = 'roles';

export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);

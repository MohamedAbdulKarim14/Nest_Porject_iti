import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { User } from '@modules/users/entities/user.entity';

/**
 * JwtStrategy - Passport JWT strategy
 *
 * Validates JWT tokens and extracts user information
 * Automatically called by JwtAuthGuard
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('JWT_SECRET') || 'your-secret-key',
    });
  }

  /**
   * Validate and transform JWT payload into User object
   * @param payload - Decoded JWT payload
   * @returns User object (attached to request.user)
   */
  async validate(payload: any): Promise<User> {
    // In production, fetch user from database to ensure they still exist
    return {
      id: payload.sub,
      email: payload.email,
      username: payload.username,
      role: payload.role,
    } as User;
  }
}

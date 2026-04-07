import { Module } from '@nestjs/common';
import { StatusService } from './status.service';

/**
 * StatusModule
 * Encapsulates status-related business logic
 * Demonstrates module reusability and cross-module imports
 *
 * Best Practice: By creating a separate module for status operations,
 * we can reuse StatusService across multiple modules (e.g., TasksModule, ReportsModule)
 */
@Module({
  // Register service providers
  providers: [StatusService],

  // Export StatusService so other modules can import it
  exports: [StatusService],
})
export class StatusModule {}

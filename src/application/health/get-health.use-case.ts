import { Injectable } from '@nestjs/common';
import { HealthStatus } from '../../domain/health/health-status.type';

@Injectable()
export class GetHealthUseCase {
  execute(): HealthStatus {
    return {
      status: 'ok',
      service: 'apip-server',
      timestamp: new Date().toISOString(),
    };
  }
}

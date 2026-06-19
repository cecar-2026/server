import { Controller, Get } from '@nestjs/common';
import { GetHealthUseCase } from '../../application/health/get-health.use-case';
import type { HealthStatus } from '../../domain/health/health-status.type';

@Controller('health')
export class HealthController {
  constructor(private readonly getHealthUseCase: GetHealthUseCase) {}

  @Get()
  getHealth(): HealthStatus {
    return this.getHealthUseCase.execute();
  }
}

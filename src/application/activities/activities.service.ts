import { Injectable } from '@nestjs/common';

@Injectable()
export class ActivitiesService {
  async processActivities(payload: Record<string, unknown>) {
    return {
      processed: true,
      received: payload,
      processedAt: new Date().toISOString(),
    };
  }
}

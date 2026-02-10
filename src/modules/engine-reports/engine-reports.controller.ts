import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { InsightManager } from './engine-reports.service';
import { logger } from '../../utils/logger';
import { setSuccess, setServerError } from '../../utils/response.util';

@Controller('v1')
export class InsightHandler {
    constructor(private readonly statsService: InsightManager) { }

    @Get('analytics/vehicle/:unitId/daily')
    async getVehicleStats(@Param('unitId') unitId: string) {
        try {
            logger.info(`[StatsHub] Daily stats requested for: ${unitId}`);
            const stats = await this.statsService.getVehicleDailyStats(unitId);
            return setSuccess({
                message: 'Daily statistics retrieved',
                data: stats
            });
        } catch (error) {
            logger.error(`[StatsHub] Daily stats failed: ${error.message}`);
            return setServerError({ message: 'Failed to retrieve vehicle stats', error: error.message });
        }
    }

    @Get('analytics/performance/:unitId')
    async getPerformanceStats(@Param('unitId') unitId: string) {
        try {
            logger.info(`[StatsHub] Performance stats requested for: ${unitId}`);
            const stats = await this.statsService.getVehiclePerformanceStats(unitId);
            return setSuccess({
                message: 'Performance stats retrieved',
                data: stats
            });
        } catch (error) {
            logger.error(`[StatsHub] Performance stats failed: ${error.message}`);
            return setServerError({ message: 'Failed to retrieve performance stats', error: error.message });
        }
    }

    @Get('analytics/meter/:nodeId/daily')
    async getMeterStats(@Param('nodeId') nodeId: string) {
        try {
            logger.info(`analytics.controller.ts >> getMeterStats() >> Request for ${nodeId}`);
            const stats = await this.statsService.getMeterDailyStats(nodeId);
            return setSuccess({
                message: 'Meter daily statistics retrieved',
                data: stats
            });
        } catch (error) {
            logger.error(`analytics.controller.ts >> getMeterStats() >> Error`, { error: error.message });
            return setServerError({ message: 'Failed to retrieve meter stats', error: error.message });
        }
    }
}

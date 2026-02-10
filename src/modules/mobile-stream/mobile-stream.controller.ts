import { Controller, Post, Get, Body, Param, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { MobileDataProcessor } from './mobile-stream.service';
import { CreateVehicleTelemetryDto } from './dto/create-vehicle-telemetry.dto';
import { logger } from '../../utils/logger';
import { setSuccess, setCreateSuccess, setNotFound, setBadRequest, setServerError } from '../../utils/response.util';

@Controller('v1')
export class MobileStreamHandler {
    constructor(private readonly dataProcessor: MobileDataProcessor) { }

    @Post('telemetry/vehicle')
    @HttpCode(HttpStatus.CREATED)
    async ingestVehicleTelemetry(@Body() dto: CreateVehicleTelemetryDto) {
        try {
            logger.info(`[FleetSync] Ingesting reading for asset: ${dto.unitId}`);
            const reading = await this.dataProcessor.createVehicleTelemetry(dto);
            return setCreateSuccess({
                message: 'Data ingested',
                data: reading
            });
        } catch (error) {
            logger.error(`[FleetSync] Ingestion failed: ${error.message}`);
            if (error.name === 'ValidationError') {
                return setBadRequest({ message: 'Validation failed', errors: error.errors });
            }
            return setServerError({ message: 'Failed to ingest telemetry data', error: error.message });
        }
    }

    @Get('telemetry/vehicle/:unitId/latest')
    async getLatestTelemetry(@Param('unitId') unitId: string) {
        try {
            logger.info(`[FleetSync] Fetching latest for asset: ${unitId}`);
            const telemetry = await this.dataProcessor.getLatestByVehicle(unitId);
            if (!telemetry) return setNotFound({ message: 'No telemetry data found for this vehicle' });
            return setSuccess({
                message: 'Latest telemetry retrieved successfully',
                data: telemetry
            });
        } catch (error) {
            logger.error(`[FleetSync] Latest fetch failed: ${error.message}`);
            return setServerError({ message: 'Failed to retrieve latest telemetry', error: error.message });
        }
    }

    @Get('telemetry/vehicle/:unitId/history')
    async getTelemetryHistory(@Param('unitId') unitId: string, @Query('limit') limit?: number) {
        try {
            const safeLimit = Math.min(Math.max(1, limit || 100), 1000);
            logger.info(`[FleetSync] Fetching history for asset: ${unitId}`);
            const history = await this.dataProcessor.getHistoryByVehicle(unitId, safeLimit);
            return setSuccess({
                message: 'History retrieved',
                data: {
                    total: history.length,
                    items: history
                }
            });
        } catch (error) {
            logger.error(`[FleetSync] History fetch failed: ${error.message}`);
            return setServerError({ message: 'Error retrieving history', error: error.message });
        }
    }
}

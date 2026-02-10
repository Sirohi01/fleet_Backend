import { Controller, Post, Get, Body, Param, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { NodeDataProcessor } from './fixed-node.service';
import { CreateMeterTelemetryDto } from './dto/create-meter-telemetry.dto';
import { logger } from '../../utils/logger';
import { setSuccess, setCreateSuccess, setNotFound, setBadRequest, setServerError } from '../../utils/response.util';

@Controller('v1')
export class FixedNodeHandler {
    constructor(private readonly dataProcessor: NodeDataProcessor) { }

    @Post('telemetry/meter')
    @HttpCode(HttpStatus.CREATED)
    async ingestMeterTelemetry(@Body() dto: CreateMeterTelemetryDto) {
        try {
            logger.info(`[NodeSync] Ingesting reading for sensor: ${dto.nodeId}`);
            const reading = await this.dataProcessor.createMeterTelemetry(dto);
            return setCreateSuccess({
                message: 'Sensor data ingested',
                data: reading
            });
        } catch (error) {
            logger.error(`[NodeSync] Ingestion failed: ${error.message}`);
            if (error.name === 'ValidationError') {
                return setBadRequest({ message: 'Validation failed', errors: error.errors });
            }
            return setServerError({ message: 'Failed to ingest meter telemetry', error: error.message });
        }
    }

    @Get('telemetry/meter/:nodeId/latest')
    async getLatestMeterTelemetry(@Param('nodeId') nodeId: string) {
        try {
            logger.info(`[NodeSync] Fetching latest for sensor: ${nodeId}`);
            const telemetry = await this.dataProcessor.getLatestByMeter(nodeId);
            if (!telemetry) return setNotFound({ message: 'No telemetry data found for this meter' });
            return setSuccess({
                message: 'Latest meter telemetry retrieved successfully',
                data: telemetry
            });
        } catch (error) {
            logger.error(`[NodeSync] Latest fetch failed: ${error.message}`);
            return setServerError({ message: 'Failed to retrieve latest meter telemetry', error: error.message });
        }
    }

    @Get('telemetry/meter/:nodeId/history')
    async getMeterTelemetryHistory(@Param('nodeId') nodeId: string, @Query('limit') limit?: number) {
        try {
            const safeLimit = Math.min(Math.max(1, limit || 100), 1000);
            logger.info(`[NodeSync] Fetching history for sensor: ${nodeId}`);
            const history = await this.dataProcessor.getHistoryByMeter(nodeId, safeLimit);
            return setSuccess({
                message: 'Node history retrieved',
                data: {
                    total: history.length,
                    items: history
                }
            });
        } catch (error) {
            logger.error(`[NodeSync] History fetch failed: ${error.message}`);
            return setServerError({ message: 'Error retrieving node history', error: error.message });
        }
    }
}

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterTelemetry } from './entities/meter-telemetry.entity';
import { MeterStatus } from './entities/meter-status.entity';
import { CreateMeterTelemetryDto } from './dto/create-meter-telemetry.dto';
import { logger } from '../../utils/logger';

@Injectable()
export class NodeDataProcessor {
    constructor(
        @InjectRepository(MeterTelemetry)
        private readonly nodeRepo: Repository<MeterTelemetry>,
        @InjectRepository(MeterStatus)
        private readonly nodeStatusRepo: Repository<MeterStatus>,
    ) { }

    async createMeterTelemetry(dto: CreateMeterTelemetryDto): Promise<MeterTelemetry> {
        logger.info(`[NodeSync] Processing input for sensor: ${dto.nodeId}`);

        const reading = this.nodeRepo.create(dto);
        const saved = await this.nodeRepo.save(reading);

        await this.nodeStatusRepo.save({
            nodeId: dto.nodeId,
            kwhConsumedAc: dto.energyConsumed,
            voltage: dto.voltage,
            current: dto.current,
            power: dto.power,
            status: dto.status,
            lastUpdated: new Date()
        });

        logger.info(`[NodeSync] Node stores updated for ID: ${saved.id}`);
        return saved;
    }

    async getLatestByMeter(nodeId: string): Promise<MeterTelemetry | null> {
        return await this.nodeRepo.findOne({
            where: { nodeId },
            order: { timestamp: 'DESC' },
        });
    }

    async getHistoryByMeter(nodeId: string, limit: number): Promise<MeterTelemetry[]> {
        return await this.nodeRepo.find({
            where: { nodeId },
            order: { timestamp: 'DESC' },
            take: limit,
        });
    }
}

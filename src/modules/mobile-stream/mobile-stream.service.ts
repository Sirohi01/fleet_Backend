import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VehicleTelemetry } from './entities/vehicle-telemetry.entity';
import { VehicleStatus } from './entities/vehicle-status.entity';
import { CreateVehicleTelemetryDto } from './dto/create-vehicle-telemetry.dto';
import { logger } from '../../utils/logger';

@Injectable()
export class MobileDataProcessor {
    constructor(
        @InjectRepository(VehicleTelemetry)
        private readonly dataRepo: Repository<VehicleTelemetry>,
        @InjectRepository(VehicleStatus)
        private readonly statusRepo: Repository<VehicleStatus>,
    ) { }

    async createVehicleTelemetry(dto: CreateVehicleTelemetryDto): Promise<VehicleTelemetry> {
        logger.info(`[FleetSync] Processing input for asset: ${dto.unitId}`);

        const reading = this.dataRepo.create(dto);
        const saved = await this.dataRepo.save(reading);

        await this.statusRepo.save({
            unitId: dto.unitId,
            soc: dto.soc,
            kwhDeliveredDc: dto.kwhDeliveredDc || 0,
            batteryTemp: dto.temperature,
            voltage: dto.voltage,
            current: dto.current,
            location: JSON.stringify(dto.location),
            lastUpdated: new Date()
        });

        logger.info(`[FleetSync] Stores updated for ID: ${saved.id}`);
        return saved;
    }

    async getLatestByVehicle(unitId: string): Promise<VehicleTelemetry | null> {
        return await this.dataRepo.findOne({
            where: { unitId },
            order: { timestamp: 'DESC' },
        });
    }

    async getHistoryByVehicle(unitId: string, limit: number): Promise<VehicleTelemetry[]> {
        return await this.dataRepo.find({
            where: { unitId },
            order: { timestamp: 'DESC' },
            take: limit,
        });
    }
}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InsightHandler } from './engine-reports.controller';
import { InsightManager } from './engine-reports.service';
import { VehicleTelemetry } from '../mobile-stream/entities/vehicle-telemetry.entity';
import { MeterTelemetry } from '../fixed-node/entities/meter-telemetry.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([VehicleTelemetry, MeterTelemetry]),
    ],
    controllers: [InsightHandler],
    providers: [InsightManager],
})
export class InsightModule { }

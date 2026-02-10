import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MobileStreamHandler } from './mobile-stream.controller';
import { MobileDataProcessor } from './mobile-stream.service';
import { VehicleTelemetry } from './entities/vehicle-telemetry.entity';
import { VehicleStatus } from './entities/vehicle-status.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([VehicleTelemetry, VehicleStatus]),
    ],
    controllers: [MobileStreamHandler],
    providers: [MobileDataProcessor],
    exports: [MobileDataProcessor]
})
export class MobileStreamModule { }

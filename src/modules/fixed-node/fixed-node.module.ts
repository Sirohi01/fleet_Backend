import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FixedNodeHandler } from './fixed-node.controller';
import { NodeDataProcessor } from './fixed-node.service';
import { MeterTelemetry } from './entities/meter-telemetry.entity';
import { MeterStatus } from './entities/meter-status.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([MeterTelemetry, MeterStatus]),
    ],
    controllers: [FixedNodeHandler],
    providers: [NodeDataProcessor],
    exports: [NodeDataProcessor]
})
export class FixedNodeModule { }

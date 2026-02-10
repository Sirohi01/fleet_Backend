import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { databaseConfig } from './config/database.config';
import { logger } from './utils/logger';
import { DataSource } from 'typeorm';
import { MobileStreamModule } from './modules/mobile-stream/mobile-stream.module';
import { FixedNodeModule } from './modules/fixed-node/fixed-node.module';
import { InsightModule } from './modules/engine-reports/engine-reports.module';

@Module({
  imports: [
    // Config module for environment variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // TypeORM for PostgreSQL
    TypeOrmModule.forRoot(databaseConfig()),

    // Feature modules
    MobileStreamModule,
    FixedNodeModule,
    InsightModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements OnModuleInit {
  constructor(private dataSource: DataSource) { }

  async onModuleInit() {
    if (this.dataSource.isInitialized) {
      logger.info(`✅ Database connected successfully to ${this.dataSource.options.database}`, {
        host: this.dataSource.options['host'],
        port: this.dataSource.options['port'],
        database: this.dataSource.options.database,
      });
    } else {
      logger.error('❌ Database connection failed');
    }
  }
}

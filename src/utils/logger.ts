import * as winston from 'winston';
import { config } from '../config/config';

const simpleFormat = winston.format.printf(({ level, message, timestamp }) => {
    return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
});

export const logger = winston.createLogger({
    level: config.LOG_LEVEL,
    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.colorize(),
        simpleFormat,
    ),
    transports: [
        new winston.transports.Console(),
    ],
});

export const logInfo = (message: string) => logger.info(message);
export const logError = (message: string, error?: any) => logger.error(`${message}${error ? ' | ' + error.message : ''}`);
export const logWarn = (message: string) => logger.warn(message);
export const logDebug = (message: string) => logger.debug(message);


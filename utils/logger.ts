import winston from 'winston';
import path from 'path';
import fs from 'fs';

const logsDir = path.join('test-artifacts', 'logs');

// Ensure log directory exists
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });

// Creates a test logger: colored console output and plain file logs with sanitized filename
export function createLogger(testName: string) {
    const safeTestName = testName.replace(/[^a-zA-Z0-9-_]/g, '_');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const logFile = path.join(logsDir, `${safeTestName}-${timestamp}.log`);

    return winston.createLogger({
        level: 'info',
        format: winston.format.combine(
            winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' })
        ),
        transports: [
            new winston.transports.Console({
                format: winston.format.combine(
                    winston.format.colorize(),
                    winston.format.printf(({ timestamp, level, message }) => `${timestamp} [${level}] ${message}`)
                )
            }),
            new winston.transports.File({
                filename: logFile,
                format: winston.format.printf(({ timestamp, level, message }) => `${timestamp} [${level.toUpperCase()}] ${message}`)
            })
        ]
    });
}
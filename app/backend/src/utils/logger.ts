/**
 * Logger utility com diferentes níveis de severidade
 */

export enum LogLevel {
  ERROR = '❌',
  WARN = '⚠️ ',
  INFO = 'ℹ️ ',
  SUCCESS = '✅',
  DEBUG = '🐛',
  REQUEST = '📨',
  DATABASE = '🗄️ ',
  PERFORMANCE = '⏱️ '
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: Record<string, any>;
}

class Logger {
  private isDev = process.env.NODE_ENV === 'development';

  private formatTime(): string {
    return new Date().toLocaleTimeString('pt-BR');
  }

  private formatLog(entry: LogEntry): string {
    const time = `[${entry.timestamp}]`;
    const message = `${entry.level} ${entry.message}`;
    return `${time} ${message}`;
  }

  private logWithContext(entry: LogEntry): void {
    const formatted = this.formatLog(entry);
    
    if (entry.context && Object.keys(entry.context).length > 0) {
      if (entry.level === LogLevel.ERROR || entry.level === LogLevel.WARN) {
        console.error(formatted, entry.context);
      } else {
        console.log(formatted, entry.context);
      }
    } else {
      if (entry.level === LogLevel.ERROR || entry.level === LogLevel.WARN) {
        console.error(formatted);
      } else {
        console.log(formatted);
      }
    }
  }

  error(message: string, context?: Record<string, any>): void {
    this.logWithContext({
      timestamp: this.formatTime(),
      level: LogLevel.ERROR,
      message,
      context
    });
  }

  warn(message: string, context?: Record<string, any>): void {
    this.logWithContext({
      timestamp: this.formatTime(),
      level: LogLevel.WARN,
      message,
      context
    });
  }

  info(message: string, context?: Record<string, any>): void {
    this.logWithContext({
      timestamp: this.formatTime(),
      level: LogLevel.INFO,
      message,
      context
    });
  }

  success(message: string, context?: Record<string, any>): void {
    this.logWithContext({
      timestamp: this.formatTime(),
      level: LogLevel.SUCCESS,
      message,
      context
    });
  }

  debug(message: string, context?: Record<string, any>): void {
    if (this.isDev) {
      this.logWithContext({
        timestamp: this.formatTime(),
        level: LogLevel.DEBUG,
        message,
        context
      });
    }
  }

  request(method: string, path: string, statusCode?: number, duration?: number): void {
    let message = `${method.padEnd(6)} ${path}`;
    if (statusCode) {
      const statusColor = statusCode >= 400 ? '❌' : '✅';
      message += ` ${statusColor} ${statusCode}`;
    }
    if (duration) {
      message += ` (${duration}ms)`;
    }
    
    console.log(`📨 ${message}`);
  }

  database(operation: string, table: string, context?: Record<string, any>): void {
    this.logWithContext({
      timestamp: this.formatTime(),
      level: LogLevel.DATABASE,
      message: `${operation} ${table}`,
      context
    });
  }

  performance(operation: string, duration: number, context?: Record<string, any>): void {
    this.logWithContext({
      timestamp: this.formatTime(),
      level: LogLevel.PERFORMANCE,
      message: `${operation} completado em ${duration}ms`,
      context
    });
  }
}

export const logger = new Logger();

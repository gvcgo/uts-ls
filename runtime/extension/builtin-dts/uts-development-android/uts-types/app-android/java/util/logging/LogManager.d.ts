import PropertyChangeListener from '../../../java/beans/PropertyChangeListener';
import Enumeration from '../../../java/util/Enumeration';
import LoggingMXBean from '../../../java/util/logging/LoggingMXBean';
import Class from '../../../java/lang/Class';
import Logger from '../../../java/util/logging/Logger';
import InputStream from '../../../java/io/InputStream';
export default class LogManager {
    public static class: Class<LogManager>;
    public static LOGGING_MXBEAN_NAME: string;
    protected constructor();
    public addLogger(param0: Logger): boolean;
    public addPropertyChangeListener(param0: PropertyChangeListener): void;
    public checkAccess(): void;
    public getLoggerNames(): Enumeration<any>;
    public removePropertyChangeListener(param0: PropertyChangeListener): void;
    public readConfiguration(): void;
    public getLogger(param0: string): Logger;
    public reset(): void;
    public getProperty(param0: string): string;
    public readConfiguration(param0: InputStream): void;
    public static getLoggingMXBean(): LoggingMXBean;
    public static getLogManager(): LogManager;
}

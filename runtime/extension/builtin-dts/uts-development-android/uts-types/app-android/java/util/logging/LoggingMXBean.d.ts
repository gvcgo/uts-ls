import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default interface LoggingMXBean {
    getLoggerLevel(param0: string): string;
    getLoggerNames(): List<any>;
    getParentLoggerName(param0: string): string;
    setLoggerLevel(param0: string, param1: string): void;
}

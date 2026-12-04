import Class from '../../../java/lang/Class';
import LogRecord from '../../../java/util/logging/LogRecord';
export default interface Filter {
    isLoggable(param0: LogRecord): boolean;
}

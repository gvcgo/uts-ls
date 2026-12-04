import Class from '../../../java/lang/Class';
import Handler from '../../../java/util/logging/Handler';
import LogRecord from '../../../java/util/logging/LogRecord';
export default class Formatter {
    public static class: Class<Formatter>;
    protected constructor();
    public getTail(param0: Handler): string;
    public formatMessage(param0: LogRecord): string;
    public getHead(param0: Handler): string;
    public format(param0: LogRecord): string;
}

import Class from '../../../java/lang/Class';
import Handler from '../../../java/util/logging/Handler';
import LogRecord from '../../../java/util/logging/LogRecord';
import Formatter from '../../../java/util/logging/Formatter';
export default class XMLFormatter extends Formatter {
    public static class: Class<XMLFormatter>;
    public constructor();
    public getTail(param0: Handler): string;
    public getHead(param0: Handler): string;
    public format(param0: LogRecord): string;
}

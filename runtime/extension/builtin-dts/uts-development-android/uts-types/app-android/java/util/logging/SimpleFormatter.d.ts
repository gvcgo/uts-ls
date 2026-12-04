import Class from '../../../java/lang/Class';
import LogRecord from '../../../java/util/logging/LogRecord';
import Formatter from '../../../java/util/logging/Formatter';
export default class SimpleFormatter extends Formatter {
    public static class: Class<SimpleFormatter>;
    public constructor();
    public format(param0: LogRecord): string;
}

import Class from '../../../java/lang/Class';
import StreamHandler from '../../../java/util/logging/StreamHandler';
import LogRecord from '../../../java/util/logging/LogRecord';
export default class ConsoleHandler extends StreamHandler {
    public static class: Class<ConsoleHandler>;
    public constructor();
    public publish(param0: LogRecord): void;
    public close(): void;
}

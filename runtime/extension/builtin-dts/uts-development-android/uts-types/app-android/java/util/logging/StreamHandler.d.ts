import OutputStream from '../../../java/io/OutputStream';
import Class from '../../../java/lang/Class';
import LogRecord from '../../../java/util/logging/LogRecord';
import Handler from '../../../java/util/logging/Handler';
import Formatter from '../../../java/util/logging/Formatter';
export default class StreamHandler extends Handler {
    public static class: Class<StreamHandler>;
    public constructor();
    public constructor(param0: OutputStream, param1: Formatter);
    protected setOutputStream(param0: OutputStream): void;
    public flush(): void;
    public setEncoding(param0: string): void;
    public publish(param0: LogRecord): void;
    public isLoggable(param0: LogRecord): boolean;
    public close(): void;
}

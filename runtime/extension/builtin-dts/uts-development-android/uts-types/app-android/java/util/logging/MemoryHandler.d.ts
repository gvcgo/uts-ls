import Class from '../../../java/lang/Class';
import LogRecord from '../../../java/util/logging/LogRecord';
import Handler from '../../../java/util/logging/Handler';
import Level from '../../../java/util/logging/Level';
export default class MemoryHandler extends Handler {
    public static class: Class<MemoryHandler>;
    public constructor();
    public constructor(param0: Handler, param1: number, param2: Level);
    public flush(): void;
    public getPushLevel(): Level;
    public setPushLevel(param0: Level): void;
    public publish(param0: LogRecord): void;
    public push(): void;
    public close(): void;
    public isLoggable(param0: LogRecord): boolean;
}

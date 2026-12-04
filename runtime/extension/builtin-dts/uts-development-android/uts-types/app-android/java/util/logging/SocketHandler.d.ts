import Class from '../../../java/lang/Class';
import StreamHandler from '../../../java/util/logging/StreamHandler';
import LogRecord from '../../../java/util/logging/LogRecord';
export default class SocketHandler extends StreamHandler {
    public static class: Class<SocketHandler>;
    public constructor();
    public constructor(param0: string, param1: number);
    public publish(param0: LogRecord): void;
    public close(): void;
}

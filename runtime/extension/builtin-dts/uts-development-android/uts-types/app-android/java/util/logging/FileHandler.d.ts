import Class from '../../../java/lang/Class';
import StreamHandler from '../../../java/util/logging/StreamHandler';
import LogRecord from '../../../java/util/logging/LogRecord';
export default class FileHandler extends StreamHandler {
    public static class: Class<FileHandler>;
    public constructor(param0: string, param1: number, param2: number, param3: boolean);
    public constructor();
    public constructor(param0: string);
    public constructor(param0: string, param1: number, param2: number);
    public constructor(param0: string, param1: boolean);
    public publish(param0: LogRecord): void;
    public close(): void;
}

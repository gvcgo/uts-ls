import Writer from '../../../java/io/Writer';
import StringBuilder from '../../../java/lang/StringBuilder';
import Class from '../../../java/lang/Class';
export default class LogWriter extends Writer {
    public static class: Class<LogWriter>;
    public constructor(param0: string);
    public write(param0: string): void;
    public flush(): void;
    public write(param0: string[]): void;
    public write(param0: string, param1: number, param2: number): void;
    public close(): void;
    public write(param0: number): void;
    public write(param0: string[], param1: number, param2: number): void;
}

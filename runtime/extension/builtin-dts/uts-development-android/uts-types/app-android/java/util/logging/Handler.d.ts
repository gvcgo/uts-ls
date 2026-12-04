import Filter from '../../../java/util/logging/Filter';
import ErrorManager from '../../../java/util/logging/ErrorManager';
import Class from '../../../java/lang/Class';
import LogRecord from '../../../java/util/logging/LogRecord';
import Formatter from '../../../java/util/logging/Formatter';
import Exception from '../../../java/lang/Exception';
import Level from '../../../java/util/logging/Level';
export default class Handler {
    public static class: Class<Handler>;
    protected constructor();
    public flush(): void;
    protected reportError(param0: string, param1: Exception, param2: number): void;
    public getErrorManager(): ErrorManager;
    public publish(param0: LogRecord): void;
    public setFilter(param0: Filter): void;
    public getFilter(): Filter;
    public close(): void;
    public setLevel(param0: Level): void;
    public isLoggable(param0: LogRecord): boolean;
    public setFormatter(param0: Formatter): void;
    public getFormatter(): Formatter;
    public getEncoding(): string;
    public setEncoding(param0: string): void;
    public setErrorManager(param0: ErrorManager): void;
    public getLevel(): Level;
}

import List from '../../../java/util/List';
import DefaultConstructorMarker from '../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
import Exception from '../../../java/lang/Exception';
export default class ExceptionsCollector {
    public static class: Class<ExceptionsCollector>;
    public constructor(param0: number);
    public constructor(param0: number, param1: number, param2: DefaultConstructorMarker);
    public constructor();
    public exitEntry(param0: Path): void;
    public getTotalExceptions(): number;
    public collect(param0: Exception): void;
    public setPath(param0: Path | undefined): void;
    public getPath(): Path | undefined;
    public getCollectedExceptions(): List<any>;
    public enterEntry(param0: Path): void;
}

import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default class FileObserver {
    public static class: Class<FileObserver>;
    public static MODIFY: number;
    public static DELETE: number;
    public static MOVED_FROM: number;
    public static CLOSE_NOWRITE: number;
    public static MOVED_TO: number;
    public static OPEN: number;
    public static ATTRIB: number;
    public static MOVE_SELF: number;
    public static ACCESS: number;
    public static CLOSE_WRITE: number;
    public static DELETE_SELF: number;
    public static ALL_EVENTS: number;
    public static CREATE: number;
    public constructor(param0: File);
    public constructor(param0: File, param1: number);
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public constructor(param0: List<any>, param1: number);
    public constructor(param0: List<any>);
    public onEvent(param0: number, param1: string): void;
    public startWatching(): void;
    public stopWatching(): void;
    protected finalize(): void;
}

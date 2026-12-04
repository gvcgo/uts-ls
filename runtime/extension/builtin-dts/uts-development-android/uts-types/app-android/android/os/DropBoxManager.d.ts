import Entry from '../../android/os/DropBoxManager/Entry';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default class DropBoxManager {
    public static class: Class<DropBoxManager>;
    public static EXTRA_DROPPED_COUNT: string;
    public static IS_EMPTY: number;
    public static EXTRA_TIME: string;
    public static ACTION_DROPBOX_ENTRY_ADDED: string;
    public static IS_GZIPPED: number;
    public static EXTRA_TAG: string;
    public static IS_TEXT: number;
    static Entry: typeof Entry;
    protected constructor();
    public addData(param0: string, param1: number[], param2: number): void;
    public isTagEnabled(param0: string): boolean;
    public getNextEntry(param0: string, param1: number): Entry;
    public addFile(param0: string, param1: File, param2: number): void;
    public addText(param0: string, param1: string): void;
}

import FilesKt__FileReadWriteKt from '../../kotlin/io/FilesKt__FileReadWriteKt';
import { FileWalkDirection } from '../../kotlin/io/FileWalkDirection';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
import FileTreeWalk from '../../kotlin/io/FileTreeWalk';
export default class FilesKt__FileTreeWalkKt extends FilesKt__FileReadWriteKt {
    public static class: Class<FilesKt__FileTreeWalkKt>;
    public constructor();
    public static walkBottomUp(param0: File): FileTreeWalk;
    public static walk(param0: File, param1: FileWalkDirection): FileTreeWalk;
    public static walkTopDown(param0: File): FileTreeWalk;
}

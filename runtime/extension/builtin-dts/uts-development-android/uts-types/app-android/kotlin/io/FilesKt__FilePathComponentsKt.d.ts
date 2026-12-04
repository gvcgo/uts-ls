import Class from '../../java/lang/Class';
import File from '../../java/io/File';
import FilePathComponents from '../../kotlin/io/FilePathComponents';
export default class FilesKt__FilePathComponentsKt {
    public static class: Class<FilesKt__FilePathComponentsKt>;
    public constructor();
    public static subPath(param0: File, param1: number, param2: number): File;
    public static getRootName(param0: File): string;
    public static getRoot(param0: File): File;
    public static toComponents(param0: File): FilePathComponents;
    public static isRooted(param0: File): boolean;
}

import FilesKt__FileTreeWalkKt from '../../kotlin/io/FilesKt__FileTreeWalkKt';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
import File from '../../java/io/File';
export default class FilesKt__UtilsKt extends FilesKt__FileTreeWalkKt {
    public static class: Class<FilesKt__UtilsKt>;
    public constructor();
    public static createTempFile(param0: string, param1: string, param2: File | undefined): File;
    public static relativeToOrSelf(param0: File, param1: File): File;
    public static copyRecursively(param0: File, param1: File, param2: boolean, param3: Function2<any>): boolean;
    public static resolve(param0: File, param1: File): File;
    public static getExtension(param0: File): string;
    public static createTempDir(param0: string, param1: string, param2: File | undefined): File;
    public static getInvariantSeparatorsPath(param0: File): string;
    public static relativeToOrNull(param0: File, param1: File): File | undefined;
    public static startsWith(param0: File, param1: string): boolean;
    public static deleteRecursively(param0: File): boolean;
    public static resolveSibling(param0: File, param1: File): File;
    public static getNameWithoutExtension(param0: File): string;
    public static endsWith(param0: File, param1: File): boolean;
    public static normalize(param0: File): File;
    public static resolveSibling(param0: File, param1: string): File;
    public static relativeTo(param0: File, param1: File): File;
    public static toRelativeString(param0: File, param1: File): string;
    public static copyTo(param0: File, param1: File, param2: boolean, param3: number): File;
    public static startsWith(param0: File, param1: File): boolean;
    public static endsWith(param0: File, param1: string): boolean;
    public static resolve(param0: File, param1: string): File;
}

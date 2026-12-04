import SplitFileInputStream from '../../../../net/lingala/zip4j/io/inputstream/SplitFileInputStream';
import ZipInputStream from '../../../../net/lingala/zip4j/io/inputstream/ZipInputStream';
import Class from '../../../../java/lang/Class';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
import File from '../../../../java/io/File';
export default class UnzipUtil {
    public static class: Class<UnzipUtil>;
    public constructor();
    public static createZipInputStream(param0: ZipModel, param1: FileHeader, param2: string[]): ZipInputStream;
    public static createSplitInputStream(param0: ZipModel): SplitFileInputStream;
    public static applyFileAttributes(param0: FileHeader, param1: File): void;
}

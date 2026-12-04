import RandomAccessFile from '../../../../../java/io/RandomAccessFile';
import SplitFileInputStream from '../../../../../net/lingala/zip4j/io/inputstream/SplitFileInputStream';
import Class from '../../../../../java/lang/Class';
import File from '../../../../../java/io/File';
import FileHeader from '../../../../../net/lingala/zip4j/model/FileHeader';
export default class ZipStandardSplitFileInputStream extends SplitFileInputStream {
    public static class: Class<ZipStandardSplitFileInputStream>;
    protected randomAccessFile: RandomAccessFile;
    protected zipFile: File;
    public constructor(param0: File, param1: boolean, param2: number);
    public read(param0: number[]): number;
    public read(): number;
    public close(): void;
    protected getNextSplitFile(param0: number): File;
    protected openRandomAccessFileForIndex(param0: number): void;
    public read(param0: number[], param1: number, param2: number): number;
    public prepareExtractionForFileHeader(param0: FileHeader): void;
}

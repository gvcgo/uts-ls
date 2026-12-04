import RandomAccessFile from '../../../../../java/io/RandomAccessFile';
import SplitFileInputStream from '../../../../../net/lingala/zip4j/io/inputstream/SplitFileInputStream';
import Class from '../../../../../java/lang/Class';
import File from '../../../../../java/io/File';
import FileHeader from '../../../../../net/lingala/zip4j/model/FileHeader';
export default class NumberedSplitFileInputStream extends SplitFileInputStream {
    public static class: Class<NumberedSplitFileInputStream>;
    public constructor(param0: File);
    public read(param0: number[]): number;
    public read(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public prepareExtractionForFileHeader(param0: FileHeader): void;
    public close(): void;
}

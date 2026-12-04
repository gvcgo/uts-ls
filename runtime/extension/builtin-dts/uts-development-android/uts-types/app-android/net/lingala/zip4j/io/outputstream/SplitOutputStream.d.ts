import OutputStream from '../../../../../java/io/OutputStream';
import RandomAccessFile from '../../../../../java/io/RandomAccessFile';
import OutputStreamWithSplitZipSupport from '../../../../../net/lingala/zip4j/io/outputstream/OutputStreamWithSplitZipSupport';
import Class from '../../../../../java/lang/Class';
import RawIO from '../../../../../net/lingala/zip4j/util/RawIO';
import File from '../../../../../java/io/File';
export default class SplitOutputStream extends OutputStream implements OutputStreamWithSplitZipSupport {
    public static class: Class<SplitOutputStream>;
    public constructor(param0: File);
    public constructor(param0: File, param1: number);
    public skipBytes(param0: number): number;
    public seek(param0: number): void;
    public getFilePointer(): number;
    public close(): void;
    public write(param0: number): void;
    public getCurrentSplitFileCounter(): number;
    public write(param0: number[]): void;
    public getSplitLength(): number;
    public checkBufferSizeAndStartNextSplitFile(param0: number): boolean;
    public isSplitZipFile(): boolean;
    public write(param0: number[], param1: number, param2: number): void;
}

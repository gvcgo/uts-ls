import OutputStream from '../../../../../java/io/OutputStream';
import OutputStreamWithSplitZipSupport from '../../../../../net/lingala/zip4j/io/outputstream/OutputStreamWithSplitZipSupport';
import Class from '../../../../../java/lang/Class';
export default class CountingOutputStream extends OutputStream implements OutputStreamWithSplitZipSupport {
    public static class: Class<CountingOutputStream>;
    public constructor(param0: OutputStream);
    public getOffsetForNextEntry(): number;
    public getFilePointer(): number;
    public close(): void;
    public getNumberOfBytesWritten(): number;
    public write(param0: number): void;
    public getCurrentSplitFileCounter(): number;
    public write(param0: number[]): void;
    public getSplitLength(): number;
    public isSplitZipFile(): boolean;
    public write(param0: number[], param1: number, param2: number): void;
    public checkBuffSizeAndStartNextSplitFile(param0: number): boolean;
}

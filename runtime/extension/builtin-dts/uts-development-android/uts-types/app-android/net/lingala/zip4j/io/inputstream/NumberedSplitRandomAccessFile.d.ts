import RandomAccessFile from '../../../../../java/io/RandomAccessFile';
import Class from '../../../../../java/lang/Class';
import File from '../../../../../java/io/File';
export default class NumberedSplitRandomAccessFile extends RandomAccessFile {
    public static class: Class<NumberedSplitRandomAccessFile>;
    public constructor(param0: File, param1: string);
    public constructor(param0: File, param1: string, param2: File[]);
    public constructor(param0: string, param1: string);
    public read(param0: number[]): number;
    public read(): number;
    public seek(param0: number): void;
    public getFilePointer(): number;
    public close(): void;
    public seekInCurrentPart(param0: number): void;
    public write(param0: number): void;
    public openLastSplitFileForReading(): void;
    public write(param0: number[]): void;
    public read(param0: number[], param1: number, param2: number): number;
    public write(param0: number[], param1: number, param2: number): void;
    public length(): number;
}

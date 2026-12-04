import FileDescriptor from '../../java/io/FileDescriptor';
import Class from '../../java/lang/Class';
import FileChannel from '../../java/nio/channels/FileChannel';
import File from '../../java/io/File';
import InputStream from '../../java/io/InputStream';
export default class FileInputStream extends InputStream {
    public static class: Class<FileInputStream>;
    public constructor(param0: FileDescriptor);
    public constructor(param0: File);
    public constructor(param0: string);
    public getChannel(): FileChannel;
    protected finalize(): void;
    public read(param0: number[]): number;
    public read(): number;
    public available(): number;
    public skip(param0: number): number;
    public read(param0: number[], param1: number, param2: number): number;
    public close(): void;
    public getFD(): FileDescriptor;
}

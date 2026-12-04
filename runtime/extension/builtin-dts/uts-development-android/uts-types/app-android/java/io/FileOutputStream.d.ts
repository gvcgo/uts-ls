import OutputStream from '../../java/io/OutputStream';
import FileDescriptor from '../../java/io/FileDescriptor';
import Class from '../../java/lang/Class';
import FileChannel from '../../java/nio/channels/FileChannel';
import File from '../../java/io/File';
export default class FileOutputStream extends OutputStream {
    public static class: Class<FileOutputStream>;
    public constructor(param0: File, param1: boolean);
    public constructor(param0: FileDescriptor);
    public constructor(param0: File);
    public constructor(param0: string);
    public constructor(param0: string, param1: boolean);
    public getChannel(): FileChannel;
    public write(param0: number[]): void;
    protected finalize(): void;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
    public getFD(): FileDescriptor;
}

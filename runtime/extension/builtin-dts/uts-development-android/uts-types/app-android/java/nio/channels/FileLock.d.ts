import AsynchronousFileChannel from '../../../java/nio/channels/AsynchronousFileChannel';
import Class from '../../../java/lang/Class';
import FileChannel from '../../../java/nio/channels/FileChannel';
import AutoCloseable from '../../../java/lang/AutoCloseable';
import Channel from '../../../java/nio/channels/Channel';
export default class FileLock implements AutoCloseable {
    public static class: Class<FileLock>;
    protected constructor(param0: AsynchronousFileChannel, param1: number, param2: number, param3: boolean);
    protected constructor(param0: FileChannel, param1: number, param2: number, param3: boolean);
    public isValid(): boolean;
    public position(): number;
    public toString(): string;
    public channel(): FileChannel;
    public size(): number;
    public acquiredBy(): Channel;
    public isShared(): boolean;
    public release(): void;
    public close(): void;
    public overlaps(param0: number, param1: number): boolean;
}

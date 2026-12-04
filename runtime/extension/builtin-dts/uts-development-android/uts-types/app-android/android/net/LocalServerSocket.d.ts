import LocalSocketAddress from '../../android/net/LocalSocketAddress';
import FileDescriptor from '../../java/io/FileDescriptor';
import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
import LocalSocket from '../../android/net/LocalSocket';
export default class LocalServerSocket implements Closeable {
    public static class: Class<LocalServerSocket>;
    public constructor(param0: FileDescriptor);
    public constructor(param0: string);
    public getFileDescriptor(): FileDescriptor;
    public getLocalSocketAddress(): LocalSocketAddress;
    public close(): void;
    public accept(): LocalSocket;
}

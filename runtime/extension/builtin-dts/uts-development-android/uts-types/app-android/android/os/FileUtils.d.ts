import OutputStream from '../../java/io/OutputStream';
import Executor from '../../java/util/concurrent/Executor';
import FileDescriptor from '../../java/io/FileDescriptor';
import CancellationSignal from '../../android/os/CancellationSignal';
import Class from '../../java/lang/Class';
import ProgressListener from '../../android/os/FileUtils/ProgressListener';
import AutoCloseable from '../../java/lang/AutoCloseable';
import InputStream from '../../java/io/InputStream';
export default class FileUtils {
    public static class: Class<FileUtils>;
    static ProgressListener: typeof ProgressListener;
    public static copy(param0: InputStream, param1: OutputStream, param2: CancellationSignal, param3: Executor, param4: ProgressListener): number;
    public static copy(param0: FileDescriptor, param1: FileDescriptor, param2: CancellationSignal, param3: Executor, param4: ProgressListener): number;
    public static copy(param0: InputStream, param1: OutputStream): number;
    public static closeQuietly(param0: AutoCloseable): void;
    public static closeQuietly(param0: FileDescriptor): void;
    public static copy(param0: FileDescriptor, param1: FileDescriptor): number;
}

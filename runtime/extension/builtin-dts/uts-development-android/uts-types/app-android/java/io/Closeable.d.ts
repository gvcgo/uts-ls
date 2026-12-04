import Class from '../../java/lang/Class';
import AutoCloseable from '../../java/lang/AutoCloseable';
export default interface Closeable extends AutoCloseable {
    close(): void;
}

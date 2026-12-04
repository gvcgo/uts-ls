import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
export default interface Channel extends Closeable {
    isOpen(): boolean;
    close(): void;
}

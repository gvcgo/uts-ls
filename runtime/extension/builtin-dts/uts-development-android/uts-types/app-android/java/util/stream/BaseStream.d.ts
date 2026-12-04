import Iterator from '../../../java/util/Iterator';
import Class from '../../../java/lang/Class';
import Spliterator from '../../../java/util/Spliterator';
import Runnable from '../../../java/lang/Runnable';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default interface BaseStream<T, S> extends AutoCloseable {
    iterator(): Iterator<any>;
    parallel(): BaseStream<any, any>;
    unordered(): BaseStream<any, any>;
    sequential(): BaseStream<any, any>;
    spliterator(): Spliterator<any>;
    close(): void;
    isParallel(): boolean;
    onClose(param0: Runnable): BaseStream<any, any>;
}

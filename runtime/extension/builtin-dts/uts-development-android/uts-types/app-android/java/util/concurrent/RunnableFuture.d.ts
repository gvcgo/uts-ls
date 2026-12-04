import Future from '../../../java/util/concurrent/Future';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default interface RunnableFuture<V> extends Runnable, Future {
    run(): void;
}

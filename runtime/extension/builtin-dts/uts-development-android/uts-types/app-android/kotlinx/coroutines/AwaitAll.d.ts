import Continuation from '../../kotlin/coroutines/Continuation';
import AtomicIntegerFieldUpdater from '../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import Deferred from '../../kotlinx/coroutines/Deferred';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AwaitAll<T> {
    public static class: Class<AwaitAll<any>>;
    public notCompletedCount: number;
    public static notCompletedCount$FU: AtomicIntegerFieldUpdater<any>;
    public constructor(param0: Deferred<any>[]);
    public await(param0: Continuation<any>): Object | undefined;
}

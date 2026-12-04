import AtomicIntegerFieldUpdater from '../../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import Continuation from '../../../kotlin/coroutines/Continuation';
import AtomicReferenceFieldUpdater from '../../../java/util/concurrent/atomic/AtomicReferenceFieldUpdater';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import AtomicLongFieldUpdater from '../../../java/util/concurrent/atomic/AtomicLongFieldUpdater';
import CancellableContinuation from '../../../kotlinx/coroutines/CancellableContinuation';
import Semaphore from '../../../kotlinx/coroutines/sync/Semaphore';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class SemaphoreImpl implements Semaphore {
    public static class: Class<SemaphoreImpl>;
    public _availablePermits: number;
    public static _availablePermits$FU: AtomicIntegerFieldUpdater<any>;
    public constructor(param0: number, param1: number);
    public tryAcquire(): boolean;
    public release(): void;
    public acquire(param0: Continuation<any>): Object | undefined;
    public getAvailablePermits(): number;
}

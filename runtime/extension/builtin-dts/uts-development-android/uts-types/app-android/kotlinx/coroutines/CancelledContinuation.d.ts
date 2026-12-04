import Throwable from '../../java/lang/Throwable';
import Continuation from '../../kotlin/coroutines/Continuation';
import AtomicIntegerFieldUpdater from '../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import CompletedExceptionally from '../../kotlinx/coroutines/CompletedExceptionally';
import Class from '../../java/lang/Class';
export default class CancelledContinuation extends CompletedExceptionally {
    public static class: Class<CancelledContinuation>;
    public constructor(param0: Continuation<any>, param1: Throwable | undefined, param2: boolean);
    public makeResumed(): boolean;
}

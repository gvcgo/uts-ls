import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import Future from '../../java/util/concurrent/Future';
import CancellableContinuation from '../../kotlinx/coroutines/CancellableContinuation';
import Job from '../../kotlinx/coroutines/Job';
import Class from '../../java/lang/Class';
export default class JobKt__FutureKt {
    public static class: Class<JobKt__FutureKt>;
    public static cancelFutureOnCompletion(param0: Job, param1: Future<any>): DisposableHandle;
    public static cancelFutureOnCancellation(param0: CancellableContinuation<any>, param1: Future<any>): void;
}

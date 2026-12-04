import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import Continuation from '../../kotlin/coroutines/Continuation';
import CancellableContinuation from '../../kotlinx/coroutines/CancellableContinuation';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import DefaultImpls from '../../kotlinx/coroutines/Delay/DefaultImpls';
import Runnable from '../../java/lang/Runnable';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default interface Delay {
    static DefaultImpls: typeof DefaultImpls;
    delay(param0: number, param1: Continuation<any>): Object | undefined;
    scheduleResumeAfterDelay(param0: number, param1: CancellableContinuation<any>): void;
    invokeOnTimeout(param0: number, param1: Runnable, param2: CoroutineContext): DisposableHandle;
}

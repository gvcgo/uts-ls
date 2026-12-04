import Throwable from '../../../java/lang/Throwable';
import Void from '../../../java/lang/Void';
import Continuation from '../../../kotlin/coroutines/Continuation';
import MainCoroutineDispatcher from '../../../kotlinx/coroutines/MainCoroutineDispatcher';
import Delay from '../../../kotlinx/coroutines/Delay';
import CoroutineDispatcher from '../../../kotlinx/coroutines/CoroutineDispatcher';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../../java/lang/Runnable';
import DisposableHandle from '../../../kotlinx/coroutines/DisposableHandle';
import CancellableContinuation from '../../../kotlinx/coroutines/CancellableContinuation';
import DefaultConstructorMarker from '../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class MissingMainCoroutineDispatcher extends MainCoroutineDispatcher implements Delay {
    public static class: Class<MissingMainCoroutineDispatcher>;
    public constructor(param0: Throwable, param1: string, param2: number, param3: DefaultConstructorMarker);
    public constructor(param0: Throwable | undefined, param1: string);
    public delay(param0: number, param1: Continuation<any>): Object | undefined;
    public toString(): string;
    public dispatch(param0: CoroutineContext, param1: Runnable): void;
    public getImmediate(): MainCoroutineDispatcher;
    public invokeOnTimeout(param0: number, param1: Runnable, param2: CoroutineContext): DisposableHandle;
    public dispatch(param0: CoroutineContext, param1: Runnable): Void;
    public isDispatchNeeded(param0: CoroutineContext): boolean;
    public scheduleResumeAfterDelay(param0: number, param1: CancellableContinuation<any>): void;
    public limitedParallelism(param0: number): CoroutineDispatcher;
    public scheduleResumeAfterDelay(param0: number, param1: CancellableContinuation<any>): Void;
}

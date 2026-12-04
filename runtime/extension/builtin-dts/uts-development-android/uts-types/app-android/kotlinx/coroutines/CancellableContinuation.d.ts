import Throwable from '../../java/lang/Throwable';
import Continuation from '../../kotlin/coroutines/Continuation';
import Object from '../../java/lang/Object';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
import DefaultImpls from '../../kotlinx/coroutines/CancellableContinuation/DefaultImpls';
export default interface CancellableContinuation<T> extends Continuation {
    static DefaultImpls: typeof DefaultImpls;
    isCompleted(): boolean;
    isCancelled(): boolean;
    resume(param0: Object, param1: Function1<any> | undefined): void;
    tryResume(param0: Object, param1: Object | undefined): Object | undefined;
    cancel(param0: Throwable | undefined): boolean;
    tryResume(param0: Object, param1: Object | undefined, param2: Function1<any> | undefined): Object | undefined;
    isActive(): boolean;
    resumeUndispatchedWithException(param0: CoroutineDispatcher, param1: Throwable): void;
    resumeUndispatched(param0: CoroutineDispatcher, param1: Object): void;
    completeResume(param0: Object): void;
    invokeOnCancellation(param0: Function1<any>): void;
    initCancellability(): void;
    tryResumeWithException(param0: Throwable): Object | undefined;
}

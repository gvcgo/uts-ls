import Throwable from '../../java/lang/Throwable';
import Continuation from '../../kotlin/coroutines/Continuation';
import Job from '../../kotlinx/coroutines/Job';
import JobSupport from '../../kotlinx/coroutines/JobSupport';
import Function2 from '../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import CoroutineScope from '../../kotlinx/coroutines/CoroutineScope';
import { CoroutineStart } from '../../kotlinx/coroutines/CoroutineStart';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AbstractCoroutine<T> extends JobSupport implements Job, Continuation, CoroutineScope {
    public static class: Class<AbstractCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: boolean, param2: boolean);
    public isActive(): boolean;
    public start<R>(param0: CoroutineStart, param1: Object, param2: Function2<any>): void;
    protected cancellationExceptionMessage(): string;
    public getCoroutineContext(): CoroutineContext;
    protected afterResume(param0: Object | undefined): void;
    protected onCompletionInternal(param0: Object | undefined): void;
    public getContext(): CoroutineContext;
    public resumeWith(param0: Object): void;
    protected onCompleted(param0: Object): void;
    protected onCancelled(param0: Throwable, param1: boolean): void;
}

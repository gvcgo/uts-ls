import Throwable from '../../java/lang/Throwable';
import CompletableDeferred from '../../kotlinx/coroutines/CompletableDeferred';
import Continuation from '../../kotlin/coroutines/Continuation';
import SelectInstance from '../../kotlinx/coroutines/selects/SelectInstance';
import Job from '../../kotlinx/coroutines/Job';
import JobSupport from '../../kotlinx/coroutines/JobSupport';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
import SelectClause1 from '../../kotlinx/coroutines/selects/SelectClause1';
export default class CompletableDeferredImpl<T> extends JobSupport implements CompletableDeferred, SelectClause1 {
    public static class: Class<CompletableDeferredImpl<any>>;
    public constructor(param0: Job | undefined);
    public registerSelectClause1<R>(param0: SelectInstance<any>, param1: Function2<any>): void;
    public await(param0: Continuation<any>): Object | undefined;
    public complete(param0: Object): boolean;
    public getCompleted(): Object;
    public completeExceptionally(param0: Throwable): boolean;
    public getOnAwait(): SelectClause1<any>;
}

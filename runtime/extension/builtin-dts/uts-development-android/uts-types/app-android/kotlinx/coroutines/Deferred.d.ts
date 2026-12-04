import Throwable from '../../java/lang/Throwable';
import Continuation from '../../kotlin/coroutines/Continuation';
import Job from '../../kotlinx/coroutines/Job';
import DefaultImpls from '../../kotlinx/coroutines/Deferred/DefaultImpls';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import SelectClause1 from '../../kotlinx/coroutines/selects/SelectClause1';
export default interface Deferred<T> extends Job {
    static DefaultImpls: typeof DefaultImpls;
    await(param0: Continuation<any>): Object | undefined;
    getCompleted(): Object;
    getCompletionExceptionOrNull(): Throwable | undefined;
    getOnAwait(): SelectClause1<any>;
}

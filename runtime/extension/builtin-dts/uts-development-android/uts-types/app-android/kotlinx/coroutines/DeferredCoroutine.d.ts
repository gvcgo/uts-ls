import Continuation from '../../kotlin/coroutines/Continuation';
import AbstractCoroutine from '../../kotlinx/coroutines/AbstractCoroutine';
import SelectInstance from '../../kotlinx/coroutines/selects/SelectInstance';
import Deferred from '../../kotlinx/coroutines/Deferred';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import SelectClause1 from '../../kotlinx/coroutines/selects/SelectClause1';
export default class DeferredCoroutine<T> extends AbstractCoroutine implements Deferred, SelectClause1 {
    public static class: Class<DeferredCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: boolean);
    public registerSelectClause1<R>(param0: SelectInstance<any>, param1: Function2<any>): void;
    public await(param0: Continuation<any>): Object | undefined;
    public getCompleted(): Object;
    public getOnAwait(): SelectClause1<any>;
}

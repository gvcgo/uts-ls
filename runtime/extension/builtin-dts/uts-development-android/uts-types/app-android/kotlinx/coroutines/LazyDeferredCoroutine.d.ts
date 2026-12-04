import Continuation from '../../kotlin/coroutines/Continuation';
import Class from '../../java/lang/Class';
import DeferredCoroutine from '../../kotlinx/coroutines/DeferredCoroutine';
import Function2 from '../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class LazyDeferredCoroutine<T> extends DeferredCoroutine {
    public static class: Class<LazyDeferredCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: Function2<any>);
    protected onStart(): void;
}

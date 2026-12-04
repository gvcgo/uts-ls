import Continuation from '../../kotlin/coroutines/Continuation';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
import StandaloneCoroutine from '../../kotlinx/coroutines/StandaloneCoroutine';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class LazyStandaloneCoroutine extends StandaloneCoroutine {
    public static class: Class<LazyStandaloneCoroutine>;
    public constructor(param0: CoroutineContext, param1: Function2<any>);
    protected onStart(): void;
}

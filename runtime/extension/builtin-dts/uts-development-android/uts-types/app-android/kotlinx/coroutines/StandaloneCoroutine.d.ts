import Throwable from '../../java/lang/Throwable';
import AbstractCoroutine from '../../kotlinx/coroutines/AbstractCoroutine';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class StandaloneCoroutine extends AbstractCoroutine {
    public static class: Class<StandaloneCoroutine>;
    public constructor(param0: CoroutineContext, param1: boolean);
    protected handleJobException(param0: Throwable): boolean;
}

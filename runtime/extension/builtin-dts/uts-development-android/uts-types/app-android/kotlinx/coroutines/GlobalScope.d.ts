import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import CoroutineScope from '../../kotlinx/coroutines/CoroutineScope';
export default class GlobalScope implements CoroutineScope {
    public static class: Class<GlobalScope>;
    public static INSTANCE: GlobalScope;
    public static getCoroutineContext(): CoroutineContext;
}

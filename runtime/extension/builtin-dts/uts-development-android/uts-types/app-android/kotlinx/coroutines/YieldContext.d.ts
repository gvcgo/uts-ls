import AbstractCoroutineContextElement from '../../kotlin/coroutines/AbstractCoroutineContextElement';
import Class from '../../java/lang/Class';
import Key from '../../kotlinx/coroutines/YieldContext/Key';
export default class YieldContext extends AbstractCoroutineContextElement {
    public static class: Class<YieldContext>;
    public dispatcherWasUnconfined: boolean;
    public static Key: Key;
    static Key: typeof Key;
    public constructor();
}

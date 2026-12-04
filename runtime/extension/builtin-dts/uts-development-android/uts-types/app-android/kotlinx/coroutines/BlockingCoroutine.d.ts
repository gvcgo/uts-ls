import AbstractCoroutine from '../../kotlinx/coroutines/AbstractCoroutine';
import Thread from '../../java/lang/Thread';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import EventLoop from '../../kotlinx/coroutines/EventLoop';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class BlockingCoroutine<T> extends AbstractCoroutine {
    public static class: Class<BlockingCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: Thread, param2: EventLoop | undefined);
    protected isScopedCoroutine(): boolean;
    protected afterCompletion(param0: Object | undefined): void;
    public joinBlocking(): Object;
}

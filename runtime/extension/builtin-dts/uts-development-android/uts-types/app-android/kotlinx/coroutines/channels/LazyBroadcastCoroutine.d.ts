import BroadcastChannel from '../../../kotlinx/coroutines/channels/BroadcastChannel';
import Continuation from '../../../kotlin/coroutines/Continuation';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import BroadcastCoroutine from '../../../kotlinx/coroutines/channels/BroadcastCoroutine';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class LazyBroadcastCoroutine<E> extends BroadcastCoroutine {
    public static class: Class<LazyBroadcastCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: BroadcastChannel<any>, param2: Function2<any>);
    public openSubscription(): ReceiveChannel<any>;
    protected onStart(): void;
}

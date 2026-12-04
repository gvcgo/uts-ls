import Throwable from '../../../java/lang/Throwable';
import Channel from '../../../kotlinx/coroutines/channels/Channel';
import ActorScope from '../../../kotlinx/coroutines/channels/ActorScope';
import ChannelCoroutine from '../../../kotlinx/coroutines/channels/ChannelCoroutine';
import Class from '../../../java/lang/Class';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class ActorCoroutine<E> extends ChannelCoroutine implements ActorScope {
    public static class: Class<ActorCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: Channel<any>, param2: boolean);
    protected handleJobException(param0: Throwable): boolean;
    protected onCancelling(param0: Throwable | undefined): void;
}

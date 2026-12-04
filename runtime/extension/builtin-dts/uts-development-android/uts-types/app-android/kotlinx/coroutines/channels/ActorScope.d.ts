import Channel from '../../../kotlinx/coroutines/channels/Channel';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import DefaultImpls from '../../../kotlinx/coroutines/channels/ActorScope/DefaultImpls';
import Class from '../../../java/lang/Class';
import CoroutineScope from '../../../kotlinx/coroutines/CoroutineScope';
export default interface ActorScope<E> extends CoroutineScope, ReceiveChannel {
    static DefaultImpls: typeof DefaultImpls;
    getChannel(): Channel<any>;
}

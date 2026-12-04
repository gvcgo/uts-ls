import Throwable from '../../../java/lang/Throwable';
import Channel from '../../../kotlinx/coroutines/channels/Channel';
import Unit from '../../../kotlin/Unit';
import ChannelCoroutine from '../../../kotlinx/coroutines/channels/ChannelCoroutine';
import SendChannel from '../../../kotlinx/coroutines/channels/SendChannel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ProducerScope from '../../../kotlinx/coroutines/channels/ProducerScope';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class ProducerCoroutine<E> extends ChannelCoroutine implements ProducerScope {
    public static class: Class<ProducerCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: Channel<any>);
    public isActive(): boolean;
    public getChannel(): SendChannel<any>;
    protected onCompleted(param0: Unit): void;
    protected onCancelled(param0: Throwable, param1: boolean): void;
    public onCompleted(param0: Object): void;
}

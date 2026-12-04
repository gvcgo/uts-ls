import DefaultImpls from '../../../kotlinx/coroutines/channels/ProducerScope/DefaultImpls';
import SendChannel from '../../../kotlinx/coroutines/channels/SendChannel';
import Class from '../../../java/lang/Class';
import CoroutineScope from '../../../kotlinx/coroutines/CoroutineScope';
export default interface ProducerScope<E> extends CoroutineScope, SendChannel {
    static DefaultImpls: typeof DefaultImpls;
    getChannel(): SendChannel<any>;
}

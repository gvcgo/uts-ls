import DefaultImpls from '../../../kotlinx/coroutines/channels/Channel/DefaultImpls';
import SendChannel from '../../../kotlinx/coroutines/channels/SendChannel';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import Class from '../../../java/lang/Class';
import Factory from '../../../kotlinx/coroutines/channels/Channel/Factory';
export default interface Channel<E> extends SendChannel, ReceiveChannel {
    static Factory: Factory;
    static CONFLATED: number;
    static UNLIMITED: number;
    static DEFAULT_BUFFER_PROPERTY_NAME: string;
    static BUFFERED: number;
    static RENDEZVOUS: number;
    static OPTIONAL_CHANNEL: number;
    static DefaultImpls: typeof DefaultImpls;
    static Factory: typeof Factory;
}

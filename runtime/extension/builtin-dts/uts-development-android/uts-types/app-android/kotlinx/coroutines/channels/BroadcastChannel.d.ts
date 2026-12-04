import Throwable from '../../../java/lang/Throwable';
import CancellationException from '../../../java/util/concurrent/CancellationException';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import SendChannel from '../../../kotlinx/coroutines/channels/SendChannel';
import Class from '../../../java/lang/Class';
import DefaultImpls from '../../../kotlinx/coroutines/channels/BroadcastChannel/DefaultImpls';
export default interface BroadcastChannel<E> extends SendChannel {
    static DefaultImpls: typeof DefaultImpls;
    openSubscription(): ReceiveChannel<any>;
    cancel(param0: CancellationException | undefined): void;
    cancel(param0: Throwable): boolean;
}

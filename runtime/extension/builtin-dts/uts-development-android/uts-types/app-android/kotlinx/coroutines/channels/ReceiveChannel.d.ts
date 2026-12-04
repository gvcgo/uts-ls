import Throwable from '../../../java/lang/Throwable';
import Continuation from '../../../kotlin/coroutines/Continuation';
import CancellationException from '../../../java/util/concurrent/CancellationException';
import DefaultImpls from '../../../kotlinx/coroutines/channels/ReceiveChannel/DefaultImpls';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import SelectClause1 from '../../../kotlinx/coroutines/selects/SelectClause1';
import ChannelIterator from '../../../kotlinx/coroutines/channels/ChannelIterator';
export default interface ReceiveChannel<E> {
    static DefaultImpls: typeof DefaultImpls;
    receiveCatching-JP2dKIU(param0: Continuation<any>): Object | undefined;
    isEmpty(): boolean;
    getOnReceiveCatching(): SelectClause1<any>;
    iterator(): ChannelIterator<any>;
    getOnReceiveOrNull(): SelectClause1<any>;
    cancel(param0: Throwable): boolean;
    tryReceive-PtdJZtk(): Object;
    receive(param0: Continuation<any>): Object | undefined;
    getOnReceive(): SelectClause1<any>;
    cancel(param0: CancellationException | undefined): void;
    isClosedForReceive(): boolean;
    cancel(): void;
    poll(): Object | undefined;
    receiveOrNull(param0: Continuation<any>): Object | undefined;
}

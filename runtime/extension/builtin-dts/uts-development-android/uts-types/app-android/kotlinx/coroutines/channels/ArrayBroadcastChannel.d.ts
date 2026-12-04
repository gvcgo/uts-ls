import Throwable from '../../../java/lang/Throwable';
import ReentrantLock from '../../../java/util/concurrent/locks/ReentrantLock';
import CancellationException from '../../../java/util/concurrent/CancellationException';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import BroadcastChannel from '../../../kotlinx/coroutines/channels/BroadcastChannel';
import List from '../../../java/util/List';
import AbstractSendChannel from '../../../kotlinx/coroutines/channels/AbstractSendChannel';
import SelectInstance from '../../../kotlinx/coroutines/selects/SelectInstance';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Subscriber from '../../../kotlinx/coroutines/channels/ArrayBroadcastChannel/Subscriber';
export default class ArrayBroadcastChannel<E> extends AbstractSendChannel implements BroadcastChannel {
    public static class: Class<ArrayBroadcastChannel<any>>;
    public constructor(param0: number);
    public openSubscription(): ReceiveChannel<any>;
    public getCapacity(): number;
    protected isBufferAlwaysFull(): boolean;
    protected isBufferFull(): boolean;
    public close(param0: Throwable | undefined): boolean;
    public cancel(param0: Throwable): boolean;
    protected offerSelectInternal(param0: Object, param1: SelectInstance<any>): Object;
    public cancel(param0: CancellationException | undefined): void;
    protected getBufferDebugString(): string;
    protected offerInternal(param0: Object): Object;
}

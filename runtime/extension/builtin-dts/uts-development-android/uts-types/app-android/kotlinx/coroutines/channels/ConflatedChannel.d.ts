import SelectInstance from '../../../kotlinx/coroutines/selects/SelectInstance';
import ReentrantLock from '../../../java/util/concurrent/locks/ReentrantLock';
import UndeliveredElementException from '../../../kotlinx/coroutines/internal/UndeliveredElementException';
import Object from '../../../java/lang/Object';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
import Receive from '../../../kotlinx/coroutines/channels/Receive';
import AbstractChannel from '../../../kotlinx/coroutines/channels/AbstractChannel';
export default class ConflatedChannel<E> extends AbstractChannel {
    public static class: Class<ConflatedChannel<any>>;
    public constructor(param0: Function1<any> | undefined);
    protected getBufferDebugString(): string;
    protected isBufferEmpty(): boolean;
    protected isBufferAlwaysFull(): boolean;
    public isEmpty(): boolean;
    protected isBufferFull(): boolean;
    protected offerInternal(param0: Object): Object;
    protected onCancelIdempotent(param0: boolean): void;
    protected pollInternal(): Object | undefined;
    protected offerSelectInternal(param0: Object, param1: SelectInstance<any>): Object;
    protected pollSelectInternal(param0: SelectInstance<any>): Object | undefined;
    protected enqueueReceiveInternal(param0: Receive<any>): boolean;
    protected isBufferAlwaysEmpty(): boolean;
}

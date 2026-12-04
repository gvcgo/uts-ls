import SelectInstance from '../../../kotlinx/coroutines/selects/SelectInstance';
import Closed from '../../../kotlinx/coroutines/channels/Closed';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AbstractChannel from '../../../kotlinx/coroutines/channels/AbstractChannel';
export default class LinkedListChannel<E> extends AbstractChannel {
    public static class: Class<LinkedListChannel<any>>;
    public constructor(param0: Function1<any> | undefined);
    protected offerSelectInternal(param0: Object, param1: SelectInstance<any>): Object;
    protected isBufferEmpty(): boolean;
    protected isBufferAlwaysFull(): boolean;
    protected isBufferFull(): boolean;
    protected onCancelIdempotentList-w-w6eGU(param0: Object, param1: Closed<any>): void;
    protected offerInternal(param0: Object): Object;
    protected isBufferAlwaysEmpty(): boolean;
}

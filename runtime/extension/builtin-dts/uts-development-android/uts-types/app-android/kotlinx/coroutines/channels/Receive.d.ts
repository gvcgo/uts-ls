import Symbol from '../../../kotlinx/coroutines/internal/Symbol';
import Closed from '../../../kotlinx/coroutines/channels/Closed';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ReceiveOrClosed from '../../../kotlinx/coroutines/channels/ReceiveOrClosed';
import LockFreeLinkedListNode from '../../../kotlinx/coroutines/internal/LockFreeLinkedListNode';
export default class Receive<E> extends LockFreeLinkedListNode implements ReceiveOrClosed {
    public static class: Class<Receive<any>>;
    public constructor();
    public getOfferResult(): Symbol;
    public resumeReceiveClosed(param0: Closed<any>): void;
    public resumeOnCancellationFun(param0: Object): Function1<any> | undefined;
    public getOfferResult(): Object;
}

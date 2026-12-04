import Symbol from '../../../kotlinx/coroutines/internal/Symbol';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import PrepareOp from '../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
export default interface ReceiveOrClosed<E> {
    completeResumeReceive(param0: Object): void;
    getOfferResult(): Object;
    tryResumeReceive(param0: Object, param1: PrepareOp | undefined): Symbol | undefined;
}

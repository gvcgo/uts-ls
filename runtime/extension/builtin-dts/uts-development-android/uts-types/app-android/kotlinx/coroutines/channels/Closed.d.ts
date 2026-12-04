import Throwable from '../../../java/lang/Throwable';
import Symbol from '../../../kotlinx/coroutines/internal/Symbol';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ReceiveOrClosed from '../../../kotlinx/coroutines/channels/ReceiveOrClosed';
import Send from '../../../kotlinx/coroutines/channels/Send';
import PrepareOp from '../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
export default class Closed<E> extends Send implements ReceiveOrClosed {
    public static class: Class<Closed<any>>;
    public closeCause: Throwable;
    public constructor(param0: Throwable | undefined);
    public getPollResult(): Closed<any>;
    public toString(): string;
    public getReceiveException(): Throwable;
    public getSendException(): Throwable;
    public tryResumeSend(param0: PrepareOp | undefined): Symbol;
    public getPollResult(): Object;
    public tryResumeReceive(param0: Object, param1: PrepareOp | undefined): Symbol;
    public resumeSendClosed(param0: Closed<any>): void;
    public completeResumeReceive(param0: Object): void;
    public completeResumeSend(): void;
    public getOfferResult(): Object;
    public getOfferResult(): Closed<any>;
}

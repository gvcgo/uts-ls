import Symbol from '../../../kotlinx/coroutines/internal/Symbol';
import CancellableContinuation from '../../../kotlinx/coroutines/CancellableContinuation';
import Closed from '../../../kotlinx/coroutines/channels/Closed';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Send from '../../../kotlinx/coroutines/channels/Send';
import PrepareOp from '../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
export default class SendElement<E> extends Send {
    public static class: Class<SendElement<any>>;
    public cont: CancellableContinuation<any>;
    public constructor(param0: Object, param1: CancellableContinuation<any>);
    public resumeSendClosed(param0: Closed<any>): void;
    public toString(): string;
    public completeResumeSend(): void;
    public getPollResult(): Object;
    public tryResumeSend(param0: PrepareOp | undefined): Symbol | undefined;
}

import Symbol from '../../../../kotlinx/coroutines/internal/Symbol';
import Closed from '../../../../kotlinx/coroutines/channels/Closed';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Send from '../../../../kotlinx/coroutines/channels/Send';
import PrepareOp from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
export default class SendBuffered<E> extends Send {
    public static class: Class<SendBuffered<any>>;
    public element: Object;
    public constructor(param0: Object);
    public resumeSendClosed(param0: Closed<any>): void;
    public toString(): string;
    public completeResumeSend(): void;
    public getPollResult(): Object | undefined;
    public tryResumeSend(param0: PrepareOp | undefined): Symbol | undefined;
}

import Symbol from '../../../kotlinx/coroutines/internal/Symbol';
import Closed from '../../../kotlinx/coroutines/channels/Closed';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import PrepareOp from '../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
import LockFreeLinkedListNode from '../../../kotlinx/coroutines/internal/LockFreeLinkedListNode';
export default class Send extends LockFreeLinkedListNode {
    public static class: Class<Send>;
    public constructor();
    public resumeSendClosed(param0: Closed<any>): void;
    public undeliveredElement(): void;
    public completeResumeSend(): void;
    public getPollResult(): Object | undefined;
    public tryResumeSend(param0: PrepareOp | undefined): Symbol | undefined;
}

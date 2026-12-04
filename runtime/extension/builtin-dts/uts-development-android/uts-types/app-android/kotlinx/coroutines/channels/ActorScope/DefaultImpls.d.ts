import ActorScope from '../../../../kotlinx/coroutines/channels/ActorScope';
import Continuation from '../../../../kotlin/coroutines/Continuation';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import SelectClause1 from '../../../../kotlinx/coroutines/selects/SelectClause1';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static receiveOrNull<E>(param0: ActorScope<any>, param1: Continuation<any>): Object | undefined;
    public static cancel(param0: ActorScope<any>): void;
    public static getOnReceiveOrNull<E>(param0: ActorScope<any>): SelectClause1<any>;
    public static poll<E>(param0: ActorScope<any>): Object | undefined;
}

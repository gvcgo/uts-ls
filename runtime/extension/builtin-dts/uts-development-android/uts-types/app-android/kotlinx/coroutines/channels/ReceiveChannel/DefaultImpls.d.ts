import Continuation from '../../../../kotlin/coroutines/Continuation';
import ReceiveChannel from '../../../../kotlinx/coroutines/channels/ReceiveChannel';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import SelectClause1 from '../../../../kotlinx/coroutines/selects/SelectClause1';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static cancel(param0: ReceiveChannel<any>): void;
    public static poll<E>(param0: ReceiveChannel<any>): Object | undefined;
    public static getOnReceiveOrNull<E>(param0: ReceiveChannel<any>): SelectClause1<any>;
    public static receiveOrNull<E>(param0: ReceiveChannel<any>, param1: Continuation<any>): Object | undefined;
}

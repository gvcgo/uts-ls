import Channel from '../../../../kotlinx/coroutines/channels/Channel';
import Continuation from '../../../../kotlin/coroutines/Continuation';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import SelectClause1 from '../../../../kotlinx/coroutines/selects/SelectClause1';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static cancel(param0: Channel<any>): void;
    public static receiveOrNull<E>(param0: Channel<any>, param1: Continuation<any>): Object | undefined;
    public static getOnReceiveOrNull<E>(param0: Channel<any>): SelectClause1<any>;
    public static offer<E>(param0: Channel<any>, param1: Object): boolean;
    public static poll<E>(param0: Channel<any>): Object | undefined;
}

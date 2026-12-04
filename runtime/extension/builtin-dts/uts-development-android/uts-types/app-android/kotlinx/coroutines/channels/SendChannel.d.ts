import Throwable from '../../../java/lang/Throwable';
import Continuation from '../../../kotlin/coroutines/Continuation';
import DefaultImpls from '../../../kotlinx/coroutines/channels/SendChannel/DefaultImpls';
import SelectClause2 from '../../../kotlinx/coroutines/selects/SelectClause2';
import Object from '../../../java/lang/Object';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
export default interface SendChannel<E> {
    static DefaultImpls: typeof DefaultImpls;
    trySend-JP2dKIU(param0: Object): Object;
    isClosedForSend(): boolean;
    offer(param0: Object): boolean;
    invokeOnClose(param0: Function1<any>): void;
    close(param0: Throwable | undefined): boolean;
    send(param0: Object, param1: Continuation<any>): Object | undefined;
    getOnSend(): SelectClause2<any, any>;
}

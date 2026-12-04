import Continuation from '../../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import SendChannel from '../../../../kotlinx/coroutines/channels/SendChannel';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class SendingCollector<T> implements FlowCollector {
    public static class: Class<SendingCollector<any>>;
    public constructor(param0: SendChannel<any>);
    public emit(param0: Object, param1: Continuation<any>): Object | undefined;
}

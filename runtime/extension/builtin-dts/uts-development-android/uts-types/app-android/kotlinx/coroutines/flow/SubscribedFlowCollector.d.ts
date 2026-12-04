import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class SubscribedFlowCollector<T> implements FlowCollector {
    public static class: Class<SubscribedFlowCollector<any>>;
    public constructor(param0: FlowCollector<any>, param1: Function2<any>);
    public onSubscription(param0: Continuation<any>): Object | undefined;
    public emit(param0: Object, param1: Continuation<any>): Object | undefined;
}

import SharedFlow from '../../../kotlinx/coroutines/flow/SharedFlow';
import List from '../../../java/util/List';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class SubscribedSharedFlow<T> implements SharedFlow {
    public static class: Class<SubscribedSharedFlow<any>>;
    public constructor(param0: SharedFlow<any>, param1: Function2<any>);
    public getReplayCache(): List<any>;
    public collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}

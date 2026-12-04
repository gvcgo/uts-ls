import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CancellableFlow from '../../../kotlinx/coroutines/flow/CancellableFlow';
export default class AbstractFlow<T> implements Flow, CancellableFlow {
    public static class: Class<AbstractFlow<any>>;
    public constructor();
    public collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
    public collectSafely(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}

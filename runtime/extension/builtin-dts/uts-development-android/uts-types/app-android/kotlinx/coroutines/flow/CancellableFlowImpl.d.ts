import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CancellableFlow from '../../../kotlinx/coroutines/flow/CancellableFlow';
export default class CancellableFlowImpl<T> implements CancellableFlow {
    public static class: Class<CancellableFlowImpl<any>>;
    public constructor(param0: Flow<any>);
    public collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}

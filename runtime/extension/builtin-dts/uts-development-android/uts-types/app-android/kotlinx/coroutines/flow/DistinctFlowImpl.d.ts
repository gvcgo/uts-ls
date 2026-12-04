import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class DistinctFlowImpl<T> implements Flow {
    public static class: Class<DistinctFlowImpl<any>>;
    public areEquivalent: Function2<any>;
    public keySelector: Function1<any>;
    public constructor(param0: Flow<any>, param1: Function1<any>, param2: Function2<any>);
    public collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}

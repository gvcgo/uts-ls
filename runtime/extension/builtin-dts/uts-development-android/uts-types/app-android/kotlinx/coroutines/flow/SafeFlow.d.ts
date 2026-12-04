import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import AbstractFlow from '../../../kotlinx/coroutines/flow/AbstractFlow';
export default class SafeFlow<T> extends AbstractFlow {
    public static class: Class<SafeFlow<any>>;
    public constructor(param0: Function2<any>);
    public collectSafely(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}

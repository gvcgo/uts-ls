import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Function3 from '../../../kotlin/jvm/functions/Function3';
import Function4 from '../../../kotlin/jvm/functions/Function4';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class FlowKt__ErrorsKt {
    public static class: Class<FlowKt__ErrorsKt>;
    public static retry<T>(param0: Flow<any>, param1: number, param2: Function2<any>): Flow<any>;
    public static catch<T>(param0: Flow<any>, param1: Function3<any>): Flow<any>;
    public static retryWhen<T>(param0: Flow<any>, param1: Function4<any>): Flow<any>;
    public static catchImpl<T>(param0: Flow<any>, param1: FlowCollector<any>, param2: Continuation<any>): Object | undefined;
}

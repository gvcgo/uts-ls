import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class FlowKt__DistinctKt {
    public static class: Class<FlowKt__DistinctKt>;
    public static distinctUntilChanged<T>(param0: Flow<any>): Flow<any>;
    public static distinctUntilChanged<T>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static distinctUntilChangedBy<T, K>(param0: Flow<any>, param1: Function1<any>): Flow<any>;
}

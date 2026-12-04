import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import Function3 from '../../../kotlin/jvm/functions/Function3';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class FlowKt__ReduceKt {
    public static class: Class<FlowKt__ReduceKt>;
    public static reduce<S, T>(param0: Flow<any>, param1: Function3<any>, param2: Continuation<any>): Object | undefined;
    public static firstOrNull<T>(param0: Flow<any>, param1: Function2<any>, param2: Continuation<any>): Object | undefined;
    public static first<T>(param0: Flow<any>, param1: Function2<any>, param2: Continuation<any>): Object | undefined;
    public static lastOrNull<T>(param0: Flow<any>, param1: Continuation<any>): Object | undefined;
    public static last<T>(param0: Flow<any>, param1: Continuation<any>): Object | undefined;
    public static fold<T, R>(param0: Flow<any>, param1: Object, param2: Function3<any>, param3: Continuation<any>): Object | undefined;
    public static single<T>(param0: Flow<any>, param1: Continuation<any>): Object | undefined;
    public static first<T>(param0: Flow<any>, param1: Continuation<any>): Object | undefined;
    public static firstOrNull<T>(param0: Flow<any>, param1: Continuation<any>): Object | undefined;
    public static singleOrNull<T>(param0: Flow<any>, param1: Continuation<any>): Object | undefined;
}

import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import Function3 from '../../../kotlin/jvm/functions/Function3';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class FlowKt__LimitKt {
    public static class: Class<FlowKt__LimitKt>;
    public static dropWhile<T>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static transformWhile<T, R>(param0: Flow<any>, param1: Function3<any>): Flow<any>;
    public static take<T>(param0: Flow<any>, param1: number): Flow<any>;
    public static drop<T>(param0: Flow<any>, param1: number): Flow<any>;
    public static collectWhile<T>(param0: Flow<any>, param1: Function2<any>, param2: Continuation<any>): Object | undefined;
    public static takeWhile<T>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
}

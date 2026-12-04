import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Function3 from '../../../kotlin/jvm/functions/Function3';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class FlowKt__TransformKt {
    public static class: Class<FlowKt__TransformKt>;
    public static filterNot<T>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static filterIsInstance<R>(param0: Flow<any>): Flow<any>;
    public static withIndex<T>(param0: Flow<any>): Flow<any>;
    public static mapNotNull<T, R>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static scan<T, R>(param0: Flow<any>, param1: Object, param2: Function3<any>): Flow<any>;
    public static runningReduce<T>(param0: Flow<any>, param1: Function3<any>): Flow<any>;
    public static filterNotNull<T>(param0: Flow<any>): Flow<any>;
    public static onEach<T>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static filter<T>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static map<T, R>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static runningFold<T, R>(param0: Flow<any>, param1: Object, param2: Function3<any>): Flow<any>;
}

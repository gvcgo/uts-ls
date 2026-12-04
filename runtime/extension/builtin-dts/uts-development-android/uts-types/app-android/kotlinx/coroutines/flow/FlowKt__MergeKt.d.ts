import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Function3 from '../../../kotlin/jvm/functions/Function3';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import Iterable from '../../../java/lang/Iterable';
export default class FlowKt__MergeKt {
    public static class: Class<FlowKt__MergeKt>;
    public static merge<T>(param0: Flow<any>[]): Flow<any>;
    public static flatMapLatest<T, R>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static flattenMerge<T>(param0: Flow<any>, param1: number): Flow<any>;
    public static transformLatest<T, R>(param0: Flow<any>, param1: Function3<any>): Flow<any>;
    public static mapLatest<T, R>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static flattenConcat<T>(param0: Flow<any>): Flow<any>;
    public static flatMapMerge<T, R>(param0: Flow<any>, param1: number, param2: Function2<any>): Flow<any>;
    public static merge<T>(param0: Iterable<any>): Flow<any>;
    public static getDEFAULT_CONCURRENCY(): number;
    public static flatMapConcat<T, R>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
}

import Flow from '../../../kotlinx/coroutines/flow/Flow';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Function3 from '../../../kotlin/jvm/functions/Function3';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class FlowKt__EmittersKt {
    public static class: Class<FlowKt__EmittersKt>;
    public static ensureActive(param0: FlowCollector<any>): void;
    public static onCompletion<T>(param0: Flow<any>, param1: Function3<any>): Flow<any>;
    public static onStart<T>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static onEmpty<T>(param0: Flow<any>, param1: Function2<any>): Flow<any>;
    public static transform<T, R>(param0: Flow<any>, param1: Function3<any>): Flow<any>;
    public static unsafeTransform<T, R>(param0: Flow<any>, param1: Function3<any>): Flow<any>;
}

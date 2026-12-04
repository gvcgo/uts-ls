import Flow from '../../../kotlinx/coroutines/flow/Flow';
import { BufferOverflow } from '../../../kotlinx/coroutines/channels/BufferOverflow';
import Class from '../../../java/lang/Class';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class FlowKt__ContextKt {
    public static class: Class<FlowKt__ContextKt>;
    public static buffer(param0: Flow<any>, param1: number): Flow<any>;
    public static cancellable<T>(param0: Flow<any>): Flow<any>;
    public static buffer<T>(param0: Flow<any>, param1: number, param2: BufferOverflow): Flow<any>;
    public static flowOn<T>(param0: Flow<any>, param1: CoroutineContext): Flow<any>;
    public static conflate<T>(param0: Flow<any>): Flow<any>;
}

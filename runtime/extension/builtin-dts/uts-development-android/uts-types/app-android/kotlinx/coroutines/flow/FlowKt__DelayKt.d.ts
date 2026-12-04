import Flow from '../../../kotlinx/coroutines/flow/Flow';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
import CoroutineScope from '../../../kotlinx/coroutines/CoroutineScope';
export default class FlowKt__DelayKt {
    public static class: Class<FlowKt__DelayKt>;
    public static fixedPeriodTicker(param0: CoroutineScope, param1: number, param2: number): ReceiveChannel<any>;
    public static sample-HG0u8IE<T>(param0: Flow<any>, param1: number): Flow<any>;
    public static debounce-HG0u8IE<T>(param0: Flow<any>, param1: number): Flow<any>;
    public static sample<T>(param0: Flow<any>, param1: number): Flow<any>;
    public static debounce<T>(param0: Flow<any>, param1: number): Flow<any>;
    public static debounce<T>(param0: Flow<any>, param1: Function1<any>): Flow<any>;
    public static debounceDuration<T>(param0: Flow<any>, param1: Function1<any>): Flow<any>;
}

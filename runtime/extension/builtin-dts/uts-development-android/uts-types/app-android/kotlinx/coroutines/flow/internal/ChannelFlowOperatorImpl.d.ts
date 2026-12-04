import Flow from '../../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import ChannelFlow from '../../../../kotlinx/coroutines/flow/internal/ChannelFlow';
import ChannelFlowOperator from '../../../../kotlinx/coroutines/flow/internal/ChannelFlowOperator';
import { BufferOverflow } from '../../../../kotlinx/coroutines/channels/BufferOverflow';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class ChannelFlowOperatorImpl<T> extends ChannelFlowOperator {
    public static class: Class<ChannelFlowOperatorImpl<any>>;
    public constructor(param0: Flow<any>, param1: CoroutineContext, param2: number, param3: BufferOverflow);
    public constructor(param0: Flow<any>, param1: CoroutineContext, param2: number, param3: BufferOverflow, param4: number, param5: DefaultConstructorMarker);
    protected flowCollect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
    protected create(param0: CoroutineContext, param1: number, param2: BufferOverflow): ChannelFlow<any>;
    public dropChannelOperators(): Flow<any>;
}

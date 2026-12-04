import Continuation from '../../../../kotlin/coroutines/Continuation';
import ChannelFlow from '../../../../kotlinx/coroutines/flow/internal/ChannelFlow';
import ChannelFlowOperator from '../../../../kotlinx/coroutines/flow/internal/ChannelFlowOperator';
import Function3 from '../../../../kotlin/jvm/functions/Function3';
import { BufferOverflow } from '../../../../kotlinx/coroutines/channels/BufferOverflow';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
import Flow from '../../../../kotlinx/coroutines/flow/Flow';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class ChannelFlowTransformLatest<T, R> extends ChannelFlowOperator {
    public static class: Class<ChannelFlowTransformLatest<any, any>>;
    public constructor(param0: Function3<any>, param1: Flow<any>, param2: CoroutineContext, param3: number, param4: BufferOverflow);
    public constructor(param0: Function3<any>, param1: Flow<any>, param2: CoroutineContext, param3: number, param4: BufferOverflow, param5: number, param6: DefaultConstructorMarker);
    protected flowCollect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
    protected create(param0: CoroutineContext, param1: number, param2: BufferOverflow): ChannelFlow<any>;
}

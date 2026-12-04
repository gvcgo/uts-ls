import Flow from '../../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import ChannelFlow from '../../../../kotlinx/coroutines/flow/internal/ChannelFlow';
import { BufferOverflow } from '../../../../kotlinx/coroutines/channels/BufferOverflow';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import ProducerScope from '../../../../kotlinx/coroutines/channels/ProducerScope';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class ChannelFlowOperator<S, T> extends ChannelFlow {
    public static class: Class<ChannelFlowOperator<any, any>>;
    protected flow: Flow<any>;
    public constructor(param0: Flow<any>, param1: CoroutineContext, param2: number, param3: BufferOverflow);
    public toString(): string;
    protected flowCollect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
    protected collectTo(param0: ProducerScope<any>, param1: Continuation<any>): Object | undefined;
    public collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}

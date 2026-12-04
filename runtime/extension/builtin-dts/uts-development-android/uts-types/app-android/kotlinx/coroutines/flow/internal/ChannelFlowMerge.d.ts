import Continuation from '../../../../kotlin/coroutines/Continuation';
import ReceiveChannel from '../../../../kotlinx/coroutines/channels/ReceiveChannel';
import ChannelFlow from '../../../../kotlinx/coroutines/flow/internal/ChannelFlow';
import { BufferOverflow } from '../../../../kotlinx/coroutines/channels/BufferOverflow';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
import CoroutineScope from '../../../../kotlinx/coroutines/CoroutineScope';
import Flow from '../../../../kotlinx/coroutines/flow/Flow';
import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import ProducerScope from '../../../../kotlinx/coroutines/channels/ProducerScope';
export default class ChannelFlowMerge<T> extends ChannelFlow {
    public static class: Class<ChannelFlowMerge<any>>;
    public constructor(param0: Flow<any>, param1: number, param2: CoroutineContext, param3: number, param4: BufferOverflow);
    public constructor(param0: Flow<any>, param1: number, param2: CoroutineContext, param3: number, param4: BufferOverflow, param5: number, param6: DefaultConstructorMarker);
    public produceImpl(param0: CoroutineScope): ReceiveChannel<any>;
    protected create(param0: CoroutineContext, param1: number, param2: BufferOverflow): ChannelFlow<any>;
    protected collectTo(param0: ProducerScope<any>, param1: Continuation<any>): Object | undefined;
    protected additionalToStringProps(): string;
}

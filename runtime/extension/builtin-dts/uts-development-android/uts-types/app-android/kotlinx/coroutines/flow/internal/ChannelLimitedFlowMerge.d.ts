import Continuation from '../../../../kotlin/coroutines/Continuation';
import ReceiveChannel from '../../../../kotlinx/coroutines/channels/ReceiveChannel';
import ChannelFlow from '../../../../kotlinx/coroutines/flow/internal/ChannelFlow';
import { BufferOverflow } from '../../../../kotlinx/coroutines/channels/BufferOverflow';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
import Iterable from '../../../../java/lang/Iterable';
import CoroutineScope from '../../../../kotlinx/coroutines/CoroutineScope';
import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import ProducerScope from '../../../../kotlinx/coroutines/channels/ProducerScope';
export default class ChannelLimitedFlowMerge<T> extends ChannelFlow {
    public static class: Class<ChannelLimitedFlowMerge<any>>;
    public constructor(param0: Iterable<any>, param1: CoroutineContext, param2: number, param3: BufferOverflow);
    public constructor(param0: Iterable<any>, param1: CoroutineContext, param2: number, param3: BufferOverflow, param4: number, param5: DefaultConstructorMarker);
    public produceImpl(param0: CoroutineScope): ReceiveChannel<any>;
    protected create(param0: CoroutineContext, param1: number, param2: BufferOverflow): ChannelFlow<any>;
    protected collectTo(param0: ProducerScope<any>, param1: Continuation<any>): Object | undefined;
}

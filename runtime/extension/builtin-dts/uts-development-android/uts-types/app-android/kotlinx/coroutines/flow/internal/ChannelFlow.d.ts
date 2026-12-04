import Continuation from '../../../../kotlin/coroutines/Continuation';
import ReceiveChannel from '../../../../kotlinx/coroutines/channels/ReceiveChannel';
import { BufferOverflow } from '../../../../kotlinx/coroutines/channels/BufferOverflow';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
import FusibleFlow from '../../../../kotlinx/coroutines/flow/internal/FusibleFlow';
import CoroutineScope from '../../../../kotlinx/coroutines/CoroutineScope';
import Flow from '../../../../kotlinx/coroutines/flow/Flow';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import ProducerScope from '../../../../kotlinx/coroutines/channels/ProducerScope';
export default class ChannelFlow<T> implements FusibleFlow {
    public static class: Class<ChannelFlow<any>>;
    public context: CoroutineContext;
    public capacity: number;
    public onBufferOverflow: BufferOverflow;
    public constructor(param0: CoroutineContext, param1: number, param2: BufferOverflow);
    public toString(): string;
    protected collectTo(param0: ProducerScope<any>, param1: Continuation<any>): Object | undefined;
    public collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
    public produceImpl(param0: CoroutineScope): ReceiveChannel<any>;
    public fuse(param0: CoroutineContext, param1: number, param2: BufferOverflow): Flow<any>;
    protected create(param0: CoroutineContext, param1: number, param2: BufferOverflow): ChannelFlow<any>;
    protected additionalToStringProps(): string;
    public dropChannelOperators(): Flow<any> | undefined;
}

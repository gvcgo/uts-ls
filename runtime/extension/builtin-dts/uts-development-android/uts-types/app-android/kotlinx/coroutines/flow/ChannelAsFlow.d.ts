import Continuation from '../../../kotlin/coroutines/Continuation';
import AtomicIntegerFieldUpdater from '../../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import ChannelFlow from '../../../kotlinx/coroutines/flow/internal/ChannelFlow';
import { BufferOverflow } from '../../../kotlinx/coroutines/channels/BufferOverflow';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import CoroutineScope from '../../../kotlinx/coroutines/CoroutineScope';
import Flow from '../../../kotlinx/coroutines/flow/Flow';
import DefaultConstructorMarker from '../../../kotlin/jvm/internal/DefaultConstructorMarker';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ProducerScope from '../../../kotlinx/coroutines/channels/ProducerScope';
export default class ChannelAsFlow<T> extends ChannelFlow {
    public static class: Class<ChannelAsFlow<any>>;
    public constructor(param0: ReceiveChannel<any>, param1: boolean, param2: CoroutineContext, param3: number, param4: BufferOverflow, param5: number, param6: DefaultConstructorMarker);
    public constructor(param0: ReceiveChannel<any>, param1: boolean, param2: CoroutineContext, param3: number, param4: BufferOverflow);
    protected collectTo(param0: ProducerScope<any>, param1: Continuation<any>): Object | undefined;
    public collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
    public produceImpl(param0: CoroutineScope): ReceiveChannel<any>;
    protected create(param0: CoroutineContext, param1: number, param2: BufferOverflow): ChannelFlow<any>;
    protected additionalToStringProps(): string;
    public dropChannelOperators(): Flow<any>;
}

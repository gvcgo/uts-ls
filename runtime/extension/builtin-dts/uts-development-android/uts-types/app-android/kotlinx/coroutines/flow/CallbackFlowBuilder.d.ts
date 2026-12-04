import Continuation from '../../../kotlin/coroutines/Continuation';
import DefaultConstructorMarker from '../../../kotlin/jvm/internal/DefaultConstructorMarker';
import ChannelFlow from '../../../kotlinx/coroutines/flow/internal/ChannelFlow';
import { BufferOverflow } from '../../../kotlinx/coroutines/channels/BufferOverflow';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import ProducerScope from '../../../kotlinx/coroutines/channels/ProducerScope';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import ChannelFlowBuilder from '../../../kotlinx/coroutines/flow/ChannelFlowBuilder';
export default class CallbackFlowBuilder<T> extends ChannelFlowBuilder {
    public static class: Class<CallbackFlowBuilder<any>>;
    public constructor(param0: Function2<any>, param1: CoroutineContext, param2: number, param3: BufferOverflow);
    public constructor(param0: Function2<any>, param1: CoroutineContext, param2: number, param3: BufferOverflow, param4: number, param5: DefaultConstructorMarker);
    protected create(param0: CoroutineContext, param1: number, param2: BufferOverflow): ChannelFlow<any>;
    protected collectTo(param0: ProducerScope<any>, param1: Continuation<any>): Object | undefined;
}

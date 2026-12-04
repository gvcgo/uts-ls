import Flow from '../../../kotlinx/coroutines/flow/Flow';
import BroadcastChannel from '../../../kotlinx/coroutines/channels/BroadcastChannel';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CoroutineScope from '../../../kotlinx/coroutines/CoroutineScope';
export default class FlowKt__ChannelsKt {
    public static class: Class<FlowKt__ChannelsKt>;
    public static emitAll<T>(param0: FlowCollector<any>, param1: ReceiveChannel<any>, param2: Continuation<any>): Object | undefined;
    public static consumeAsFlow<T>(param0: ReceiveChannel<any>): Flow<any>;
    public static receiveAsFlow<T>(param0: ReceiveChannel<any>): Flow<any>;
    public static asFlow<T>(param0: BroadcastChannel<any>): Flow<any>;
    public static produceIn<T>(param0: Flow<any>, param1: CoroutineScope): ReceiveChannel<any>;
}

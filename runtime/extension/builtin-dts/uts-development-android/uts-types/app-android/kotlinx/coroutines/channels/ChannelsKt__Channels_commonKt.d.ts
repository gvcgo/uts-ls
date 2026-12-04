import Throwable from '../../../java/lang/Throwable';
import BroadcastChannel from '../../../kotlinx/coroutines/channels/BroadcastChannel';
import Continuation from '../../../kotlin/coroutines/Continuation';
import ReceiveChannel from '../../../kotlinx/coroutines/channels/ReceiveChannel';
import Object from '../../../java/lang/Object';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
import SelectClause1 from '../../../kotlinx/coroutines/selects/SelectClause1';
export default class ChannelsKt__Channels_commonKt {
    public static class: Class<ChannelsKt__Channels_commonKt>;
    public static consume<E, R>(param0: ReceiveChannel<any>, param1: Function1<any>): Object;
    public static receiveOrNull<E>(param0: ReceiveChannel<any>, param1: Continuation<any>): Object | undefined;
    public static onReceiveOrNull<E>(param0: ReceiveChannel<any>): SelectClause1<any>;
    public static consumeEach<E>(param0: ReceiveChannel<any>, param1: Function1<any>, param2: Continuation<any>): Object | undefined;
    public static cancelConsumed(param0: ReceiveChannel<any>, param1: Throwable | undefined): void;
    public static consumeEach<E>(param0: BroadcastChannel<any>, param1: Function1<any>, param2: Continuation<any>): Object | undefined;
    public static consume<E, R>(param0: BroadcastChannel<any>, param1: Function1<any>): Object;
    public static toList<E>(param0: ReceiveChannel<any>, param1: Continuation<any>): Object | undefined;
}

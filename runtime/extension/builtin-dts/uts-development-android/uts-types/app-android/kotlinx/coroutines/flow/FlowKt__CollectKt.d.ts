import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Job from '../../../kotlinx/coroutines/Job';
import Function3 from '../../../kotlin/jvm/functions/Function3';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import CoroutineScope from '../../../kotlinx/coroutines/CoroutineScope';
export default class FlowKt__CollectKt {
    public static class: Class<FlowKt__CollectKt>;
    public static collectIndexed<T>(param0: Flow<any>, param1: Function3<any>, param2: Continuation<any>): Object | undefined;
    public static collectLatest<T>(param0: Flow<any>, param1: Function2<any>, param2: Continuation<any>): Object | undefined;
    public static launchIn<T>(param0: Flow<any>, param1: CoroutineScope): Job;
    public static emitAll<T>(param0: FlowCollector<any>, param1: Flow<any>, param2: Continuation<any>): Object | undefined;
    public static collect<T>(param0: Flow<any>, param1: Function2<any>, param2: Continuation<any>): Object;
    public static collect(param0: Flow<any>, param1: Continuation<any>): Object | undefined;
}

import Continuation from '../../../kotlin/coroutines/Continuation';
import Job from '../../../kotlinx/coroutines/Job';
import { BufferOverflow } from '../../../kotlinx/coroutines/channels/BufferOverflow';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import FusibleFlow from '../../../kotlinx/coroutines/flow/internal/FusibleFlow';
import Flow from '../../../kotlinx/coroutines/flow/Flow';
import List from '../../../java/util/List';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CancellableFlow from '../../../kotlinx/coroutines/flow/CancellableFlow';
import StateFlow from '../../../kotlinx/coroutines/flow/StateFlow';
export default class ReadonlyStateFlow<T> implements StateFlow, CancellableFlow, FusibleFlow {
    public static class: Class<ReadonlyStateFlow<any>>;
    public constructor(param0: StateFlow<any>, param1: Job | undefined);
    public getReplayCache(): List<any>;
    public getValue(): Object;
    public fuse(param0: CoroutineContext, param1: number, param2: BufferOverflow): Flow<any>;
    public collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}

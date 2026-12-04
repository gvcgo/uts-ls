import SharedFlow from '../../../kotlinx/coroutines/flow/SharedFlow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import StateFlow from '../../../kotlinx/coroutines/flow/StateFlow';
export default interface MutableSharedFlow<T> extends SharedFlow, FlowCollector {
    getSubscriptionCount(): StateFlow<any>;
    emit(param0: Object, param1: Continuation<any>): Object | undefined;
    tryEmit(param0: Object): boolean;
    resetReplayCache(): void;
}

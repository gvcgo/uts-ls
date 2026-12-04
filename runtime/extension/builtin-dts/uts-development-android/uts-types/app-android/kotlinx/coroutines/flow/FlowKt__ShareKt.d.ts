import Continuation from '../../../kotlin/coroutines/Continuation';
import SharingStarted from '../../../kotlinx/coroutines/flow/SharingStarted';
import MutableSharedFlow from '../../../kotlinx/coroutines/flow/MutableSharedFlow';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import CoroutineScope from '../../../kotlinx/coroutines/CoroutineScope';
import Flow from '../../../kotlinx/coroutines/flow/Flow';
import SharedFlow from '../../../kotlinx/coroutines/flow/SharedFlow';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import MutableStateFlow from '../../../kotlinx/coroutines/flow/MutableStateFlow';
import StateFlow from '../../../kotlinx/coroutines/flow/StateFlow';
export default class FlowKt__ShareKt {
    public static class: Class<FlowKt__ShareKt>;
    public static stateIn<T>(param0: Flow<any>, param1: CoroutineScope, param2: Continuation<any>): Object | undefined;
    public static shareIn<T>(param0: Flow<any>, param1: CoroutineScope, param2: SharingStarted, param3: number): SharedFlow<any>;
    public static asStateFlow<T>(param0: MutableStateFlow<any>): StateFlow<any>;
    public static onSubscription<T>(param0: SharedFlow<any>, param1: Function2<any>): SharedFlow<any>;
    public static stateIn<T>(param0: Flow<any>, param1: CoroutineScope, param2: SharingStarted, param3: Object): StateFlow<any>;
    public static asSharedFlow<T>(param0: MutableSharedFlow<any>): SharedFlow<any>;
}

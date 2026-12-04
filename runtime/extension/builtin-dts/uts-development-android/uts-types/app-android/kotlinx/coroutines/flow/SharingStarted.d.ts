import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Class from '../../../java/lang/Class';
import Companion from '../../../kotlinx/coroutines/flow/SharingStarted/Companion';
import StateFlow from '../../../kotlinx/coroutines/flow/StateFlow';
export default interface SharingStarted {
    static Companion: Companion;
    static Companion: typeof Companion;
    command(param0: StateFlow<any>): Flow<any>;
}

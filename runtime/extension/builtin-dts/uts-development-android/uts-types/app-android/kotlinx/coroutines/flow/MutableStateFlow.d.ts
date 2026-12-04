import MutableSharedFlow from '../../../kotlinx/coroutines/flow/MutableSharedFlow';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import StateFlow from '../../../kotlinx/coroutines/flow/StateFlow';
export default interface MutableStateFlow<T> extends StateFlow, MutableSharedFlow {
    getValue(): Object;
    compareAndSet(param0: Object, param1: Object): boolean;
    setValue(param0: Object): void;
}

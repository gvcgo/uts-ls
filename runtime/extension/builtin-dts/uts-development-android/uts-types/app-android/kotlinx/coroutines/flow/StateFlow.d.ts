import SharedFlow from '../../../kotlinx/coroutines/flow/SharedFlow';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface StateFlow<T> extends SharedFlow {
    getValue(): Object;
}

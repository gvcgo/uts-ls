import Continuation from '../../../kotlin/coroutines/Continuation';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface FlowCollector<T> {
    emit(param0: Object, param1: Continuation<any>): Object | undefined;
}

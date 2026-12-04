import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Flow<T> {
    collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}
